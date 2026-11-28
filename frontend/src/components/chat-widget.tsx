import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { MessageCircle, SendHorizontal, X } from "lucide-react";

import { ThreeAvatar } from "@/components/three-avatar";
import { WhatsAppButton } from "@/components/whatsapp";
import { sendChat, type ChatMessage } from "@/lib/api";
import { cn } from "@/lib/utils";

const greeting: ChatMessage = {
  role: "assistant",
  content: "Hi, I'm 3, the Mind3.ai assistant. Ask me anything about our services, how we work, or how to get started.",
};

const suggestions = [
  "What services do you offer?",
  "How do AI agents & automations work?",
  "How do we start a project?",
  "Do you build SaaS products?",
];

const STORAGE_KEY = "mind3-chat";

// Turn site paths (/contact, /services/...) and emails in a reply into links.
const linkPattern = /(\/services\/[a-z0-9-]+|\/products|\/contact|\/about|[\w.+-]+@[\w-]+(?:\.[\w-]+)+)/g;

function renderText(text: string): ReactNode[] {
  return text.split(linkPattern).map((part, i) => {
    if (i % 2 === 0) return part;
    if (part.includes("@")) {
      return (
        <a key={i} href={`mailto:${part}`} className="font-semibold underline underline-offset-2">
          {part}
        </a>
      );
    }
    const cls = "font-semibold underline underline-offset-2";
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
  const [messages, setMessages] = useState<ChatMessage[]>([greeting]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Keep the conversation while the visitor moves between pages (this browser tab only).
  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length) setMessages(parsed);
      } catch {
        /* ignore a corrupt value */
      }
    }
  }, []);
  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  // Scroll to the newest message; focus the input when opened.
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
    const next: ChatMessage[] = [...messages, { role: "user", content }];
    setMessages(next);
    setInput("");
    setBusy(true);
    // Send the conversation without the canned greeting.
    const res = await sendChat(next.filter((m) => m !== greeting && m.content !== greeting.content));
    setMessages((m) => [...m, { role: "assistant", content: res.ok ? res.reply : res.error }]);
    setBusy(false);
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void ask(input);
  }

  const showSuggestions = messages.length === 1 && !busy;

  return (
    <>
      {/* Chat panel */}
      <div
        role="dialog"
        aria-label="Chat with 3"
        aria-hidden={!open}
        className={cn(
          "fixed z-[70] flex flex-col overflow-hidden border border-border bg-background shadow-2xl transition-all duration-300 ease-out",
          "inset-x-3 bottom-24 top-24 rounded-3xl sm:inset-x-auto sm:right-6 sm:top-auto sm:h-[34rem] sm:w-[24rem]",
          open ? "visible translate-y-0 opacity-100" : "invisible pointer-events-none translate-y-4 opacity-0",
        )}
      >
        {/* Header */}
        <div className="flex items-center gap-3 bg-ink px-5 py-4 text-ink-foreground">
          <ThreeAvatar className="h-11 w-11" />
          <div className="min-w-0 flex-1">
            <p className="text-lg font-extrabold leading-tight">3</p>
            <p className="flex items-center gap-1.5 text-xs text-ink-foreground/65">
              <span className="relative flex h-2 w-2">
                <span className="animate-ring-pulse absolute inline-flex h-full w-full rounded-full bg-secondary" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
              </span>
              Mind3.ai assistant · online
            </p>
          </div>
          <WhatsAppButton size="sm" />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close chat"
            className="grid h-9 w-9 place-items-center rounded-full transition hover:bg-ink-foreground/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Messages */}
        <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-card px-4 py-5" aria-live="polite">
          {messages.map((m, i) =>
            m.role === "assistant" ? (
              <div key={i} className="animate-pop-in flex items-end gap-2">
                <ThreeAvatar className="h-7 w-7" blink={false} />
                <div className="max-w-[80%] whitespace-pre-wrap rounded-2xl rounded-bl-md border border-border bg-background px-4 py-2.5 text-sm leading-relaxed">
                  {renderText(m.content)}
                </div>
              </div>
            ) : (
              <div key={i} className="animate-pop-in flex justify-end">
                <div className="max-w-[80%] whitespace-pre-wrap rounded-2xl rounded-br-md bg-ink px-4 py-2.5 text-sm leading-relaxed text-ink-foreground">
                  {m.content}
                </div>
              </div>
            ),
          )}

          {busy && (
            <div className="flex items-end gap-2" aria-label="3 is typing">
              <ThreeAvatar className="h-7 w-7" blink={false} />
              <div className="flex gap-1 rounded-2xl rounded-bl-md border border-border bg-background px-4 py-3.5">
                {[0, 1, 2].map((d) => (
                  <span key={d} className="typing-dot h-2 w-2 rounded-full bg-primary/70" style={{ animationDelay: `${d * 150}ms` }} />
                ))}
              </div>
            </div>
          )}

          {showSuggestions && (
            <div className="flex flex-wrap gap-2 pl-9 pt-1">
              {suggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void ask(s)}
                  className="rounded-full border border-primary/30 bg-background px-3 py-1.5 text-left text-xs font-semibold text-primary transition hover:bg-primary hover:text-primary-foreground"
                >
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Input */}
        <form onSubmit={onSubmit} className="flex items-end gap-2 border-t border-border bg-background p-3">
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
            placeholder="Ask 3 a question…"
            aria-label="Your message"
            className="max-h-28 min-h-11 flex-1 resize-none rounded-2xl border border-border bg-card px-4 py-2.5 text-sm outline-none focus:border-primary"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            aria-label="Send"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gradient-brand text-primary-foreground transition hover:scale-105 disabled:opacity-40 disabled:hover:scale-100"
          >
            <SendHorizontal className="h-5 w-5" />
          </button>
        </form>
      </div>

      {/* Launchers: WhatsApp (hidden while the chat is open) above "Ask 3" */}
      <div className="fixed bottom-5 right-4 z-[70] flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <WhatsAppButton
        className={cn("transition-all duration-300", open ? "pointer-events-none translate-y-3 scale-75 opacity-0" : "opacity-100")}
      />
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? "Close chat with 3" : "Chat with 3"}
        aria-expanded={open}
        className="group flex items-center gap-2 rounded-full bg-ink py-1.5 pl-1.5 pr-1.5 text-ink-foreground shadow-2xl transition hover:scale-105 sm:pr-5"
      >
        <span className="relative">
          {!open && <span className="animate-ring-pulse absolute inset-0 rounded-full bg-secondary/60" />}
          {open ? (
            <span className="grid h-12 w-12 place-items-center rounded-full bg-ink-foreground/10">
              <X className="h-6 w-6" />
            </span>
          ) : (
            <span className="relative grid h-12 w-12 place-items-center rounded-full bg-gradient-brand text-primary-foreground">
              <MessageCircle className="h-6 w-6" />
            </span>
          )}
        </span>
        <span className="hidden text-sm font-bold sm:inline">{open ? "Close" : "Ask 3"}</span>
      </button>
      </div>
    </>
  );
}
