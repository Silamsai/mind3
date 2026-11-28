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

export type ChatMessage = { role: "user" | "assistant"; content: string };
export type ChatResult = { ok: true; reply: string; submitted?: boolean } | { ok: false; error: string };

/** Ask chatbot "3". The backend adds the company knowledge and calls the AI model. */
export async function sendChat(messages: ChatMessage[]): Promise<ChatResult> {
  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ messages }),
    });
    const body = (await res.json().catch(() => null)) as ChatResult | null;
    return body ?? { ok: false, error: "Sorry, I couldn't connect just now. You can reach us on WhatsApp or through the contact form." };
  } catch {
    return { ok: false, error: "You seem to be offline. Please check your connection, or reach us on WhatsApp." };
  }
}
