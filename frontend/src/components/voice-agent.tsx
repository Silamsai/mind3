import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Clock, Languages, PhoneCall, Sparkles } from "lucide-react";
import { voiceAgent } from "@/data/services";
import { Reveal, VoiceWave } from "@/components/motion";

const script = [
  { who: "caller", text: "Hi, do you have any slots this week?" },
  { who: "agent", text: "Yes — Tuesday 10:00 or Thursday 15:30. Which works for you?" },
  { who: "caller", text: "Tuesday 10:00, please." },
  { who: "agent", text: "Booked. I've texted you the details. Anything else?" },
];

const perks = [
  { i: Clock, t: "Never miss a call", d: "Answers 24/7, in under one ring, no hold music." },
  { i: PhoneCall, t: "Books while you sleep", d: "Takes appointments, orders and lead details straight into your inbox." },
  { i: Languages, t: "Speaks your customer's language", d: "Switches between English, Hindi, Telugu and more mid-conversation." },
  { i: Sparkles, t: "Sounds human", d: "Natural pauses, real memory, and a warm voice you can choose." },
];

/**
 * Spotlight section for the AI Voice Agent service: an animated call mock-up
 * that replays a short conversation, plus what the service includes.
 */
export function VoiceAgentSection() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setStep((s) => (s + 1) % (script.length + 1)), 2200);
    return () => window.clearInterval(id);
  }, []);

  const shown = script.slice(0, step);
  const speaking = step > 0 && step <= script.length;

  return (
    <section className="overflow-hidden bg-ink text-ink-foreground" id="ai-voice-agent">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 md:py-24 lg:grid-cols-2 [&>*]:min-w-0">
        <div>
          <Reveal>
            <p className="eyebrow text-secondary">New · AI Voice Agent</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-[0.95] tracking-tight md:text-6xl">
              A voice agent that <span className="accent-serif text-gradient pr-2">never sleeps.</span>
            </h2>
            <p className="mt-6 max-w-lg text-lg text-ink-foreground/70">
              {voiceAgent?.d} It picks up, understands the question, does the work and hands over to a human when it should.
            </p>
          </Reveal>

          <ul className="mt-10 grid gap-4 sm:grid-cols-2">
            {perks.map((p, i) => (
              <Reveal as="li" key={p.t} delay={i * 90} className="lift rounded-2xl border border-ink-foreground/10 p-5 hover:border-secondary">
                <p.i className="h-6 w-6 text-secondary" />
                <h3 className="mt-4 text-lg font-bold">{p.t}</h3>
                <p className="mt-1 text-sm text-ink-foreground/65">{p.d}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={200}>
            <Link
              to="/contact"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-gradient-brand px-7 py-3.5 font-bold text-primary-foreground transition hover:scale-105"
            >
              Hear it on your line <ArrowUpRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>

        <Reveal from="zoom" delay={120}>
          <div className="relative mx-auto w-full max-w-md">
            <div className="animate-drift absolute -inset-8 rounded-full bg-secondary/20 blur-3xl" />
            <div className="relative rounded-[2rem] border border-ink-foreground/12 bg-ink-foreground/5 p-4 backdrop-blur sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ink-foreground/60">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ring-pulse absolute inline-flex h-full w-full rounded-full bg-secondary" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-secondary" />
                  </span>
                  Live call · mind3.ai
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-secondary-foreground">AI Voice Agent</span>
              </div>

              <VoiceWave bars={22} className="mt-7 h-20 overflow-hidden text-secondary" />

              <div className="mt-6 min-h-56 space-y-3">
                {shown.map((line, i) => (
                  <div
                    key={i}
                    className={`animate-pop-in max-w-[85%] rounded-2xl px-4 py-3 text-sm ${
                      line.who === "caller"
                        ? "bg-ink-foreground/10 text-ink-foreground/85"
                        : "bg-secondary text-secondary-foreground"
                    } ${line.who === "caller" ? "" : "ml-auto"}`}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-widest opacity-60">
                      {line.who === "caller" ? "Caller" : "Mind3 agent"}
                    </p>
                    <p className="mt-1 font-medium">{line.text}</p>
                  </div>
                ))}
                {!speaking && step === 0 && (
                  <p className="pt-16 text-center text-sm text-ink-foreground/45">Waiting for the call to connect…</p>
                )}
                {speaking && <span className="animate-caret inline-block h-4 w-2 rounded-sm bg-secondary" />}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-ink-foreground/10 pt-4 text-xs text-ink-foreground/50">
                <span>00:{String(Math.min(59, step * 7)).padStart(2, "0")} elapsed</span>
                <span className="flex items-center gap-1.5">
                  <Check className="h-3.5 w-3.5 text-secondary" /> {step >= script.length ? "Appointment booked" : "Listening…"}
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
