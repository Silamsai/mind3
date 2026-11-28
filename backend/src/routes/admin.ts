import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { Router, type NextFunction, type Request, type Response } from "express";
import { z } from "zod";

import { config } from "../config";
import { supabaseAdmin } from "../lib/supabase";

/* ------------------------------------------------------------------
   Password: stored as a bcrypt hash in the database (table admin_settings, see
   database/migrations/0002_admin_password.sql) and checked there. Until that SQL is run,
   ADMIN_PASSWORD from the environment is used as a fallback (handy for local development).

   Sessions: a signed, expiring token "<expiry>.<passwordVersion>.<signature>". The password
   version changes whenever the password changes, so old sessions stop working.
   ------------------------------------------------------------------ */
const SESSION_MS = 12 * 60 * 60 * 1000;

function signingKey() {
  return createHash("sha256")
    .update(`mind3-admin:${config.adminSecret || config.supabaseServiceKey || config.adminPassword}`)
    .digest();
}

function sign(exp: number, version: string) {
  return createHmac("sha256", signingKey()).update(`admin.${exp}.${version}`).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

type PasswordStore = { mode: "db" | "env" | "none"; version: string | null };

// Which password store is active, and the current password version.
async function passwordStore(): Promise<PasswordStore> {
  if (supabaseAdmin) {
    const { data, error } = await supabaseAdmin.rpc("admin_password_version");
    if (!error && data) return { mode: "db", version: data };
    // PGRST202 = the SQL functions don't exist yet; otherwise the table is empty (no password set).
    if (error && error.code !== "PGRST202") console.error("admin: password version failed", error);
  }
  if (config.adminPassword) return { mode: "env", version: "env" };
  return { mode: "none", version: null };
}

// Checks a password. Returns the password version if correct, otherwise null.
async function checkPassword(password: string, store: PasswordStore): Promise<string | null> {
  if (store.mode === "db" && supabaseAdmin) {
    const { data, error } = await supabaseAdmin.rpc("admin_verify_password", { p_password: password });
    if (error) console.error("admin: verify failed", error);
    return data ?? null;
  }
  if (store.mode === "env") return safeEqual(password, config.adminPassword) ? "env" : null;
  return null;
}

function issueToken(version: string) {
  const exp = Date.now() + SESSION_MS;
  return { token: `${exp}.${version}.${sign(exp, version)}`, expiresAt: exp };
}

function clientIp(req: Request) {
  const fwd = req.headers["x-forwarded-for"];
  return (Array.isArray(fwd) ? fwd[0] : fwd)?.split(",")[0]?.trim() || req.socket.remoteAddress || "unknown";
}

// Slow down password guessing: 8 attempts per 15 minutes per IP (per server instance).
const attempts = new Map<string, { count: number; start: number }>();
function tooManyAttempts(ip: string) {
  const now = Date.now();
  const e = attempts.get(ip);
  if (!e || now - e.start > 15 * 60_000) {
    if (attempts.size > 5000) attempts.clear();
    attempts.set(ip, { count: 1, start: now });
    return false;
  }
  e.count += 1;
  return e.count > 8;
}

async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization ?? "";
  const [expStr, version, sig] = (auth.startsWith("Bearer ") ? auth.slice(7) : "").split(".");
  const exp = Number(expStr);
  const valid = !!version && !!sig && Number.isFinite(exp) && exp > Date.now() && safeEqual(sig, sign(exp, version));
  if (!valid) {
    res.status(401).json({ ok: false, error: "Please log in again." });
    return;
  }
  // The password must not have changed since this session started.
  const store = await passwordStore();
  if (store.version !== version) {
    res.status(401).json({ ok: false, error: "Please log in again." });
    return;
  }
  next();
}

const noPassword =
  "The admin password isn't set yet. In Supabase SQL Editor run database/migrations/0002_admin_password.sql, then: select public.admin_set_password('your-password');";

/* ------------------------------------------------------------------
   Routes
   ------------------------------------------------------------------ */
export const LEAD_STATUSES = ["new", "contacted", "in_progress", "won", "lost"] as const;

const setupNeeded = {
  serviceKey:
    "Add the Supabase service_role key as SUPABASE_SERVICE_ROLE_KEY in backend/.env (and in Vercel), then restart.",
  columns: "Run backend/database/migrations/0001_admin_lead_fields.sql in the Supabase SQL Editor to enable status and notes.",
};

export const adminRouter = Router();

// POST /api/admin/login  { password }  ->  { ok, token, expiresAt }
adminRouter.post("/login", async (req, res) => {
  if (tooManyAttempts(clientIp(req))) {
    res.status(429).json({ ok: false, error: "Too many attempts. Please wait 15 minutes and try again." });
    return;
  }
  const store = await passwordStore();
  if (store.mode === "none") {
    res.status(503).json({ ok: false, error: noPassword });
    return;
  }
  const password = typeof req.body?.password === "string" ? req.body.password : "";
  const version = await checkPassword(password, store);
  if (!version) {
    res.status(401).json({ ok: false, error: "Wrong password." });
    return;
  }
  res.json({ ok: true, ...issueToken(version) });
});

adminRouter.use((req, res, next) => {
  requireAdmin(req, res, next).catch((err) => {
    console.error("admin: auth check failed", err);
    res.status(500).json({ ok: false, error: "Please try again." });
  });
});

// POST /api/admin/password  { current, next }  ->  { ok, token, expiresAt }  (signs out other sessions)
adminRouter.post("/password", async (req, res) => {
  const current = typeof req.body?.current === "string" ? req.body.current : "";
  const nextPassword = typeof req.body?.next === "string" ? req.body.next : "";
  const store = await passwordStore();
  if (store.mode !== "db" || !supabaseAdmin) {
    res.status(409).json({
      ok: false,
      error: "To change the password here, first run database/migrations/0002_admin_password.sql in Supabase.",
    });
    return;
  }
  if (nextPassword.length < 8) {
    res.status(400).json({ ok: false, error: "The new password must be at least 8 characters." });
    return;
  }
  if (!(await checkPassword(current, store))) {
    res.status(401).json({ ok: false, error: "Your current password is wrong." });
    return;
  }
  const { data, error } = await supabaseAdmin.rpc("admin_set_password", { p_new: nextPassword });
  if (error || !data) {
    console.error("admin: set password failed", error);
    res.status(500).json({ ok: false, error: "Could not change the password. Please try again." });
    return;
  }
  res.json({ ok: true, ...issueToken(data) });
});


// GET /api/admin/leads  ->  { ok, leads, features: { status } }
adminRouter.get("/leads", async (_req, res) => {
  if (!supabaseAdmin) {
    res.status(503).json({ ok: false, setup: "serviceKey", error: setupNeeded.serviceKey });
    return;
  }
  const [list, probe] = await Promise.all([
    supabaseAdmin.from("contact_submissions").select("*").order("created_at", { ascending: false }).limit(1000),
    supabaseAdmin.from("contact_submissions").select("status").limit(1),
  ]);
  if (list.error) {
    console.error("admin: list failed", list.error);
    const badKey = /invalid api key|jwt|permission/i.test(list.error.message);
    res.status(badKey ? 503 : 500).json({
      ok: false,
      setup: badKey ? "serviceKey" : undefined,
      error: badKey ? setupNeeded.serviceKey : "Could not load leads. Please try again.",
    });
    return;
  }
  res.json({ ok: true, leads: list.data, features: { status: !probe.error }, setupHint: probe.error ? setupNeeded.columns : undefined });
});

const updateSchema = z
  .object({
    status: z.enum(LEAD_STATUSES).optional(),
    notes: z.string().max(5000).nullable().optional(),
  })
  .refine((v) => v.status !== undefined || v.notes !== undefined, "Nothing to update");

// PATCH /api/admin/leads/:id  { status?, notes? }
adminRouter.patch("/leads/:id", async (req, res) => {
  if (!supabaseAdmin) {
    res.status(503).json({ ok: false, setup: "serviceKey", error: setupNeeded.serviceKey });
    return;
  }
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ ok: false, error: "Invalid update." });
    return;
  }
  const { data, error } = await supabaseAdmin
    .from("contact_submissions")
    .update({ ...parsed.data, updated_at: new Date().toISOString() })
    .eq("id", req.params.id)
    .select("*")
    .maybeSingle();
  if (error) {
    console.error("admin: update failed", error);
    const missingColumns = error.code === "42703" || error.code === "PGRST204";
    res.status(missingColumns ? 409 : 500).json({
      ok: false,
      setup: missingColumns ? "columns" : undefined,
      error: missingColumns ? setupNeeded.columns : "Could not save. Please try again.",
    });
    return;
  }
  if (!data) {
    res.status(404).json({ ok: false, error: "This lead no longer exists." });
    return;
  }
  res.json({ ok: true, lead: data });
});

// DELETE /api/admin/leads/:id
adminRouter.delete("/leads/:id", async (req, res) => {
  if (!supabaseAdmin) {
    res.status(503).json({ ok: false, setup: "serviceKey", error: setupNeeded.serviceKey });
    return;
  }
  const { error } = await supabaseAdmin.from("contact_submissions").delete().eq("id", req.params.id);
  if (error) {
    console.error("admin: delete failed", error);
    res.status(500).json({ ok: false, error: "Could not delete. Please try again." });
    return;
  }
  res.json({ ok: true });
});
