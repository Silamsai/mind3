// Base URL of the backend API. Empty in development: Vite proxies /api to the backend.
const API_URL = (import.meta.env.VITE_API_URL ?? "").replace(/\/+$/, "");

export type ContactInput = {
  name: string;
  email: string;
  service?: string;
  message: string;
};

export type ContactResult = { ok: true } | { ok: false; error: string };

export async function submitContact(data: ContactInput): Promise<ContactResult> {
  const res = await fetch(`${API_URL}/api/contact`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = (await res.json().catch(() => null)) as ContactResult | null;
  if (!body) return { ok: false, error: "Could not send your message. Please try again." };
  return body;
}
