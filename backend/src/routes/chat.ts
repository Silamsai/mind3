import { Router } from "express";
import { z } from "zod";

import { config } from "../config";
import { systemPrompt } from "../lib/company";
import { saveContact } from "./contact";

const chatSchema = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(1000),
      }),
    )
    .min(1)
    .max(30),
});

/* ------------------------------------------------------------------
   Limits (in memory, per server instance): enough to stop casual abuse.
   ------------------------------------------------------------------ */
const hits = new Map<string, { count: number; start: number }>();
function limited(key: string, max: number, windowMs: number): boolean {
  const now = Date.now();
  const e = hits.get(key);
  if (!e || now - e.start > windowMs) {
    if (hits.size > 5000) hits.clear();
    hits.set(key, { count: 1, start: now });
    return false;
  }
  e.count += 1;
  return e.count > max;
}

// The same email can't be submitted twice within 10 minutes (stops accidental repeats).
const recentEmails = new Map<string, number>();
function recentlySubmitted(email: string): boolean {
  const key = email.trim().toLowerCase();
  const at = recentEmails.get(key);
  return at !== undefined && Date.now() - at < 10 * 60_000;
}

/* ------------------------------------------------------------------
   Tool: lets "3" send the enquiry for the visitor, after they confirm.
   ------------------------------------------------------------------ */
const tools = [
  {
    type: "function",
    function: {
      name: "submit_enquiry",
      description:
        "Send the visitor's enquiry to the Mind3.ai team (same as the website contact form). " +
        "Only call this after the visitor has given their name, a valid email and what they need, " +
        "you have shown them a short summary, and they have clearly confirmed (e.g. 'yes', 'send it').",
      parameters: {
        type: "object",
        properties: {
          name: { type: "string", description: "Visitor's name, exactly as they gave it" },
          email: { type: "string", description: "Visitor's email address" },
          phone: { type: "string", description: "Phone or WhatsApp number, only if the visitor gave one" },
          service: {
            type: "string",
            description: "The Mind3.ai service that fits best (e.g. 'SEO Optimization', 'App Design & Development')",
          },
          message: { type: "string", description: "Short summary of what they need, in their words" },
        },
        required: ["name", "email", "message"],
      },
    },
  },
];

type ToolCall = { id: string; type: "function"; function: { name: string; arguments: string } };
type GroqMessage = { role: string; content?: string | null; tool_calls?: ToolCall[]; tool_call_id?: string };
type GroqResponse = { choices?: Array<{ message?: GroqMessage }>; error?: { message?: string } };

async function callGroq(
  messages: GroqMessage[],
  allowTools: boolean,
  retried = false,
): Promise<{ ok: true; message: GroqMessage } | { ok: false }> {
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { authorization: `Bearer ${config.groqApiKey}`, "content-type": "application/json" },
    body: JSON.stringify({
      model: config.groqModel,
      messages,
      tools,
      // On the last round tools are switched off, so the model must answer in words.
      tool_choice: allowTools ? "auto" : "none",
      temperature: 0.4,
      max_completion_tokens: 1024,
      reasoning_effort: "low",
    }),
    signal: AbortSignal.timeout(25_000),
  });
  const body = (await r.json().catch(() => null)) as GroqResponse | null;
  // Groq's per-minute limit (free plan: 8,000 tokens/min): wait the few seconds it asks for, then retry once.
  if (r.status === 429 && !retried) {
    const wait = Number(/try again in ([\d.]+)s/.exec(body?.error?.message ?? "")?.[1] ?? "3");
    if (wait <= 8) {
      await new Promise((done) => setTimeout(done, Math.ceil(wait * 1000) + 250));
      return callGroq(messages, allowTools, true);
    }
  }
  const message = body?.choices?.[0]?.message;
  if (!r.ok || !message) {
    console.error("chat: Groq error", r.status, body?.error?.message);
    return { ok: false };
  }
  return { ok: true, message };
}

async function runEnquiryTool(call: ToolCall, ip: string): Promise<{ result: string; submitted: boolean }> {
  let args: Record<string, unknown> = {};
  try {
    args = JSON.parse(call.function.arguments || "{}") as Record<string, unknown>;
  } catch {
    return { result: "error: could not read the details, ask the visitor to repeat them", submitted: false };
  }
  const email = String(args["email"] ?? "");
  if (recentlySubmitted(email)) {
    return { result: "already_sent: this enquiry was already sent a few minutes ago; do not send again", submitted: false };
  }
  if (limited(`enquiry:${ip}`, 3, 60 * 60_000)) {
    return { result: "error: too many enquiries from this visitor; suggest WhatsApp +91 73868 65856 instead", submitted: false };
  }
  const phone = String(args["phone"] ?? "").trim();
  const message = [String(args["message"] ?? "").trim(), phone ? `Phone/WhatsApp: ${phone}` : "", "(Sent via chatbot 3)"]
    .filter(Boolean)
    .join("\n");
  const saved = await saveContact({
    name: String(args["name"] ?? ""),
    email,
    service: String(args["service"] ?? "").slice(0, 60) || undefined,
    message: message.slice(0, 2000),
  });
  if (!saved.ok) return { result: `error: ${saved.error}`, submitted: false };
  recentEmails.set(email.trim().toLowerCase(), Date.now());
  return { result: "success: enquiry saved; the team will reply within one business day", submitted: true };
}

const fallback = "Sorry, I can't answer right now. Please try again in a moment, or reach us at hello@mind3.ai.";

export const chatRouter = Router();

// POST /api/chat  { messages }  ->  { ok: true, reply, submitted? } | { ok: false, error }
chatRouter.post("/", async (req, res) => {
  if (!config.groqApiKey) {
    res.status(503).json({ ok: false, error: fallback });
    return;
  }
  const forwarded = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";
  if (limited(`chat:${ip}`, 15, 60_000)) {
    res.status(429).json({ ok: false, error: "You're sending messages quickly. Please wait a minute and try again." });
    return;
  }

  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ ok: false, error: "Please type a shorter message and try again." });
    return;
  }

  const messages: GroqMessage[] = [{ role: "system", content: systemPrompt }, ...parsed.data.messages.slice(-16)];
  let submitted = false;

  try {
    // Up to three rounds: the model may use the tool, then must write its reply (tools off on the last round).
    const ROUNDS = 3;
    for (let round = 0; round < ROUNDS; round++) {
      const r = await callGroq(messages, round < ROUNDS - 1);
      if (!r.ok) break;
      const calls = r.message.tool_calls ?? [];
      if (!calls.length) {
        const reply = r.message.content?.trim();
        if (reply) {
          res.json({ ok: true, reply, ...(submitted ? { submitted: true } : {}) });
          return;
        }
        break;
      }
      messages.push({ role: "assistant", content: r.message.content ?? "", tool_calls: calls });
      for (const call of calls) {
        const out =
          call.function.name === "submit_enquiry"
            ? await runEnquiryTool(call, ip)
            : { result: "error: unknown tool", submitted: false };
        submitted ||= out.submitted;
        messages.push({ role: "tool", tool_call_id: call.id, content: out.result });
      }
    }
    if (submitted) {
      // Saved, but no closing text came back: still tell the visitor.
      res.json({ ok: true, submitted: true, reply: "Done! Your enquiry has been sent. Our team will reply within one business day." });
      return;
    }
    res.status(502).json({ ok: false, error: fallback });
  } catch (err) {
    console.error("chat: request failed", err);
    res.status(502).json({ ok: false, error: fallback });
  }
});
