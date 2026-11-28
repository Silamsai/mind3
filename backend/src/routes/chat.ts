import { Router } from "express";
import { z } from "zod";

import { config } from "../config";
import { systemPrompt } from "../lib/company";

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

// Simple per-IP limit so the public endpoint can't be used to burn through the API quota.
// In-memory, so it is per server instance: enough to stop casual abuse.
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 15;
const hits = new Map<string, { count: number; start: number }>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now - entry.start > WINDOW_MS) {
    if (hits.size > 5000) hits.clear();
    hits.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

const fallback = "Sorry, I can't answer right now. Please try again in a moment, or reach us at hello@mind3.ai.";

type GroqResponse = {
  choices?: Array<{ message?: { content?: string } }>;
  error?: { message?: string };
};

export const chatRouter = Router();

// POST /api/chat  { messages: [{ role, content }] }  ->  { ok: true, reply } | { ok: false, error }
chatRouter.post("/", async (req, res) => {
  if (!config.groqApiKey) {
    res.status(503).json({ ok: false, error: fallback });
    return;
  }

  const forwarded = req.headers["x-forwarded-for"];
  const ip = (Array.isArray(forwarded) ? forwarded[0] : forwarded)?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";
  if (rateLimited(ip)) {
    res.status(429).json({ ok: false, error: "You're sending messages quickly. Please wait a minute and try again." });
    return;
  }

  const parsed = chatSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ ok: false, error: "Please type a shorter message and try again." });
    return;
  }

  // Only the latest turns are needed for context.
  const history = parsed.data.messages.slice(-12);

  try {
    const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: { authorization: `Bearer ${config.groqApiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        model: config.groqModel,
        messages: [{ role: "system", content: systemPrompt }, ...history],
        temperature: 0.4,
        max_completion_tokens: 1024,
        reasoning_effort: "low",
      }),
      signal: AbortSignal.timeout(25_000),
    });
    const body = (await r.json().catch(() => null)) as GroqResponse | null;
    const reply = body?.choices?.[0]?.message?.content?.trim();
    if (!r.ok || !reply) {
      console.error("chat: Groq error", r.status, body?.error?.message);
      res.status(502).json({ ok: false, error: fallback });
      return;
    }
    res.json({ ok: true, reply });
  } catch (err) {
    console.error("chat: request failed", err);
    res.status(502).json({ ok: false, error: fallback });
  }
});
