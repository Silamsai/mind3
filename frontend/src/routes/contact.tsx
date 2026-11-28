import { Reveal } from "@/components/motion";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { submitContact } from "@/lib/api";
import { services } from "@/data/services";
import { Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Mind3.ai Solutions" },
      { name: "description", content: "Talk to Mind3.ai about your website, app, data or server project." },
      { property: "og:title", content: "Contact — Mind3.ai Solutions" },
      { property: "og:description", content: "Start your project with Mind3.ai today." },
    ],
  }),
  component: Contact,
});

const field = "w-full rounded-2xl border border-ink-foreground/15 bg-ink-foreground/5 px-5 py-4 text-ink-foreground placeholder:text-ink-foreground/40 outline-none focus:border-secondary";

function Contact() {
  const [sent, setSent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setBusy(true); setErr("");
    try {
      const res = await submitContact({ name: String(f.get("name") ?? ""), email: String(f.get("email") ?? ""), service: String(f.get("service") ?? ""), message: String(f.get("message") ?? "") });
      if (res.ok) setSent(true); else setErr(res.error);
    } catch { setErr("Please check your details and try again."); }
    finally { setBusy(false); }
  }
  return (
    <section className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:grid-cols-2">
        <Reveal from="left">
          <p className="eyebrow text-secondary">Contact</p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl">
            Let's make it <span className="accent-serif text-gradient pr-2">happen.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-ink-foreground/70">Share your idea and we'll reply within one business day with next steps.</p>
          <div className="mt-10 space-y-4">
            {[
              { Icon: Mail, text: "hello@mind3.ai", href: "mailto:hello@mind3.ai" },
              { Icon: Phone, text: "+91 73868 65856", href: "tel:+917386865856" },
              { Icon: MapPin, text: "Hyderabad, India", href: undefined },
            ].map(({ Icon, text, href }) => {
              const content = (
                <>
                  <span className="icon-bob rounded-full bg-secondary p-2.5 text-secondary-foreground"><Icon className="h-4 w-4" /></span>
                  {text}
                </>
              );
              return href ? (
                <a key={text} href={href} className="flex w-fit items-center gap-3 transition hover:text-secondary">{content}</a>
              ) : (
                <p key={text} className="flex items-center gap-3">{content}</p>
              );
            })}
          </div>
        </Reveal>
        <Reveal from="right" delay={150}>
        <form onSubmit={onSubmit} className="space-y-4 rounded-[2rem] border border-ink-foreground/10 p-8">
          {sent ? (
            <div className="py-20 text-center"><p className="text-4xl font-extrabold">Thank you!</p><p className="accent-serif mt-2 text-2xl text-secondary">We'll be in touch soon.</p></div>
          ) : (
            <>
              <input name="name" required maxLength={100} placeholder="Your name" className={field} />
              <input name="email" required maxLength={255} type="email" placeholder="Email address" className={field} />
              <select name="service" className={field} defaultValue="">
                <option value="" disabled>What do you need?</option>
                {services.map((s) => s.t).map((o) => <option key={o} className="text-foreground">{o}</option>)}
              </select>
              <textarea name="message" required maxLength={2000} rows={5} placeholder="Tell us about your project" className={field} />
              {err && <p role="alert" className="text-sm text-accent">{err}</p>}
              <button disabled={busy} className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-brand px-7 py-4 font-bold text-primary-foreground transition hover:scale-[1.02]">{busy ? "Sending…" : "Send message"} <ArrowUpRight className="h-4 w-4" /></button>
            </>
          )}
        </form>
        </Reveal>
      </div>
    </section>
  );
}
