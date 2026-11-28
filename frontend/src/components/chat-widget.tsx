import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { CircleCheck, MessageCircle, SendHorizontal, X } from "lucide-react";

import { WHATSAPP_URL, WhatsAppButton, WhatsAppIcon } from "@/components/whatsapp";
import { sendChat, type ChatMessage } from "@/lib/api";
import { cn } from "@/lib/utils";

// A message on screen. `failed` marks a reply that could not be fetched (never sent back to the server).
type Msg = ChatMessage & { failed?: boolean; sent?: boolean };

const greeting: Msg = {
  role: "assistant",
  content: "Hi there! How can we help you today? Ask about our services, how we work or how to get started.",
};

const suggestions = ["What services do you offer?", "Get a free consultation", "Do you build SaaS products?"];

const STORAGE_KEY = "mind3-chat";

// Turn site paths (/contact, /services/...) and emails in a reply into links.
const linkPattern = /(\/services\/[a-z0-9-]+|\/products|\/contact|\/about|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

function renderText(text: string): ReactNode[] {
  const cls = "font-semibold text-primary underline underline-offset-2";
  return text.split(linkPattern).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.includes("@")) {
      return (
        <a key={i} href={`mailto:${part}`} className={cls}>
          {part}
        </a>
      );
    }
    if (part.startsWith("/services/")) {
      return (
        <Link key={i} to="/services/$slug" params={{ slug: part.slice("/services/".length) }} className={cls}>
          {part}
        </Link>
      );
    }
    return (
      <Link key={i} to={part as "/products" | "/contact" | "/about"} className={cls}>
        {part}
      </Link>
    );
  });
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Keep the conversation while the visitor moves between pages (this browser tab only).
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY) ?? "null") as Msg[] | null;
      if (Array.isArray(saved) && saved.length) setMessages(saved);
    } catch {
      /* ignore a corrupt value */
    }
  }, []);
  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  // Scroll to the newest message; focus the input when opened; Esc closes.
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy, open]);
  useEffect(() => {
    if (open) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  async function ask(text: string) {
    const content = text.trim().slice(0, 1000);
    if (!content || busy) return;
    const next: Msg[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    // Send the real conversation only: no canned greeting, no failed replies.
    const history: ChatMessage[] = next
      .filter((m) => !m.failed && m.content !== greeting.content)
      .map(({ role, content: c }) => ({ role, content: c }));
    const res = await sendChat(history);
    setMessages((m) => [...m, res.ok ? { role: "assistant", content: res.reply, ...(res.submitted ? { sent: true } : {}) } : { role: "assistant", content: res.error, failed: true }]);
    setBusy(false);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(input);
  }

  const showSuggestions = messages.length === 1 && !busy;

  return (
    <>
      {/* Chat panel: compact, and always fits between the nav bar and the buttons below it */}
      <div
        role="dialog"
        aria-label="Chat with Mind3.ai"
        aria-hidden={!open}
        className={cn(
          "fixed z-[70] flex flex-col overflow-hidden rounded-3xl border border-border bg-background shadow-2xl transition-all duration-300 ease-out",
          // Phones: sits above the chat button and the bottom tab bar, below the header.
          "bottom-[calc(8.5rem+env(safe-area-inset-bottom))] left-3 right-3 h-[min(26rem,calc(100dvh-12.75rem-env(safe-area-inset-bottom)))]",
          "sm:left-auto sm:w-[22rem] md:bottom-24 md:right-6 md:h-[min(28rem,calc(100dvh-12rem))]",
          open ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none translate-y-3 opacity-0",
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-border bg-card px-4 py-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ink text-sm font-extrabold text-ink-foreground">3</span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold leading-tight">Chat with 3</p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" /> Mind3.ai · replies in seconds
            </p>
          </div>
          <WhatsAppButton size="sm" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="grid h-9 w-9 place-items-center rounded-full text-muted-foreground transition hover:bg-muted hover:text-foreground"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div ref={listRef} className="flex-1 space-y-2.5 overflow-y-auto px-4 py-4" aria-live="polite">
          {messages.map((m, i) =>
            m.role === "assistant" ? (
              <div key={i} className="max-w-[85%]">
                <div className="whitespace-pre-wrap rounded-2xl rounded-tl-md bg-muted px-3.5 py-2.5 text-sm leading-relaxed">
                  {renderText(m.content)}
                </div>
                {m.sent && (
                  <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-secondary/25 px-3 py-1.5 text-xs font-bold text-foreground">
                    <CircleCheck className="h-3.5 w-3.5 text-[oklch(0.5_0.17_145)]" /> Enquiry sent to the Mind3.ai team
                  </p>
                )}
                {m.failed && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a
                      href={WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-bold text-white"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" /> WhatsApp us
                    </a>
                    <Link to="/contact" className="rounded-full border border-border px-3 py-1.5 text-xs font-bold">
                      Contact form
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              <div key={i} className="flex justify-end">
                <div className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-tr-md bg-ink px-3.5 py-2.5 text-sm leading-relaxed text-ink-foreground">
                  {m.content}
                </div>
              </div>
            ),
          )}

          {busy && (
            <div className="flex w-fit gap-1 rounded-2xl rounded-tl-md bg-muted px-4 py-3" aria-label="Typing">
              {[0, 1, 2].map((d) => (
                <span key={d} className="typing-dot h-1.5 w-1.5 rounded-full bg-muted-foreground" style={{ animationDelay: `${d * 150}ms` }} />
              ))}
            </div>
          )}

          {showSuggestions && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void ask(s)}
                  className="rounded-full border border-border px-3 py-1.5 text-left text-xs font-semibold text-foreground transition hover:border-primary hover:text-primary"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={onSubmit} className="flex items-end gap-2 border-t border-border p-2.5">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void ask(input);
              }
            }}
            rows={1}
            maxLength={1000}
            placeholder="Type your message…"
            aria-label="Your message"
            className="max-h-24 min-h-10 flex-1 resize-none rounded-2xl bg-muted px-3.5 py-2.5 text-base outline-none md:text-sm focus:ring-2 focus:ring-primary/30"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-ink text-ink-foreground transition hover:bg-primary disabled:opacity-30"
          >
            <SendHorizontal className="h-4 w-4" />
          </button>
        </form>
      </div>

      {/* Buttons: WhatsApp (hidden while the chat is open) above the chat button */}
      <div className="fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-3 z-[70] flex flex-col items-end gap-2.5 md:bottom-6 md:right-6">
        <WhatsAppButton
          className={cn("h-12 w-12 transition-all duration-300", open ? "pointer-events-none translate-y-3 scale-75 opacity-0" : "opacity-100")}
        />
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close chat" : "Chat with us"}
          aria-expanded={open}
          className="flex items-center gap-2 rounded-full bg-ink p-1.5 text-ink-foreground shadow-xl transition hover:scale-105 sm:pr-4"
        >
          <span className="grid h-10 w-10 place-items-center rounded-full bg-ink-foreground/10">
            {open ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
          </span>
          <span className="hidden text-sm font-bold sm:inline">{open ? "Close" : "Chat with us"}</span>
        </button>
      </div>
    </>
  );
}
