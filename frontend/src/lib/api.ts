// The backend is served on the same domain under /api (Vercel routes it to the backend
// service; in local dev, Vite proxies /api to http://localhost:4000).

export type ContactInput = {
  name: string;
  email: string;
  service?: string;
  message: string;
};

export type ContactResult = { ok: true } | { ok: false; error: string };

export async function submitContact(data: ContactInput): Promise<ContactResult> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(data),
  });
  const body = (await res.json().catch(() => null)) as ContactResult | null;
  if (!body) return { ok: false, error: "Could not send your message. Please try again." };
  return body;
}
