// Client for the admin API (/api/admin/*). The password is checked on the server; we only keep
// the signed session token it returns, for this browser tab.

export const LEAD_STATUSES = ["new", "contacted", "in_progress", "won", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export const STATUS_LABEL: Record<LeadStatus, string> = {
  new: "New",
  contacted: "Contacted",
  in_progress: "In progress",
  won: "Won",
  lost: "Lost",
};

export type Lead = {
  id: string;
  name: string;
  email: string;
  service: string | null;
  message: string;
  created_at: string;
  status?: LeadStatus;
  notes?: string | null;
  updated_at?: string | null;
};

type Session = { token: string; expiresAt: number };
const KEY = "mind3-admin-session";

export function getSession(): Session | null {
  try {
    const s = JSON.parse(sessionStorage.getItem(KEY) ?? "null") as Session | null;
    return s && s.expiresAt > Date.now() ? s : null;
  } catch {
    return null;
  }
}

export function clearSession() {
  sessionStorage.removeItem(KEY);
}

export class AuthError extends Error {}

type Fail = { ok: false; error: string; setup?: "serviceKey" | "columns" };

async function call<T>(path: string, init: RequestInit = {}): Promise<T | Fail> {
  const session = getSession();
  let res: Response;
  try {
    res = await fetch(`/api/admin${path}`, {
      ...init,
      headers: {
        "content-type": "application/json",
        ...(session ? { authorization: `Bearer ${session.token}` } : {}),
        ...init.headers,
      },
    });
  } catch {
    return { ok: false, error: "Can't reach the server. Check your connection." };
  }
  if (res.status === 401 && path !== "/login") {
    clearSession();
    throw new AuthError("Session expired");
  }
  const body = (await res.json().catch(() => null)) as T | Fail | null;
  return body ?? { ok: false, error: "Unexpected server response." };
}

export async function login(password: string) {
  const r = await call<{ ok: true; token: string; expiresAt: number }>("/login", {
    method: "POST",
    body: JSON.stringify({ password }),
  });
  if (r.ok) sessionStorage.setItem(KEY, JSON.stringify({ token: r.token, expiresAt: r.expiresAt }));
  return r;
}

/** Changes the admin password (stored in the database). Keeps this session logged in. */
export async function changePassword(current: string, next: string) {
  const r = await call<{ ok: true; token: string; expiresAt: number }>("/password", {
    method: "POST",
    body: JSON.stringify({ current, next }),
  });
  if (r.ok) sessionStorage.setItem(KEY, JSON.stringify({ token: r.token, expiresAt: r.expiresAt }));
  return r;
}

export function fetchLeads() {
  return call<{ ok: true; leads: Lead[]; features: { status: boolean }; setupHint?: string }>("/leads");
}

export function updateLead(id: string, patch: { status?: LeadStatus; notes?: string | null }) {
  return call<{ ok: true; lead: Lead }>(`/leads/${encodeURIComponent(id)}`, {
    method: "PATCH",
    body: JSON.stringify(patch),
  });
}

export function deleteLead(id: string) {
  return call<{ ok: true }>(`/leads/${encodeURIComponent(id)}`, { method: "DELETE" });
}
