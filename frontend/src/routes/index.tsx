import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Check, Server } from "lucide-react";
import { services } from "@/data/services";
import { Reveal, Marquee, CountUp, Parallax, VoiceWave } from "@/components/motion";
import { VoiceAgentSection } from "@/components/voice-agent";
import { CtaBand } from "@/components/site-chrome";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mind3.ai Solutions — Web, Apps, Data & Servers" },
      { name: "description", content: "Mind3.ai builds websites, apps, AI voice agents and data analytics, and keeps your servers running." },
      { property: "og:title", content: "Mind3.ai Solutions — Web, Apps, Data & Servers" },
      { property: "og:description", content: "Websites, apps, AI voice agents, data analytics and server care under one roof." },
    ],
  }),
  component: Home,
});

const steps = [
  { n: "01", t: "Understand", d: "We dig into your goals, users and challenges." },
  { n: "02", t: "Design", d: "Wireframes and visuals that bring the idea to life." },
  { n: "03", t: "Build", d: "Clean, tested code shipped in quick cycles." },
  { n: "04", t: "Grow", d: "Analytics, care and upgrades long after launch." },
];

function Home() {
  return (
    <>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-[1.3fr_1fr] md:pt-24">
        <div className="animate-page-in">
          <p className="eyebrow">Your idea · Our tech · Your growth</p>
          <h1 className="mt-5 text-5xl font-extrabold leading-[0.95] tracking-tight md:text-7xl lg:text-8xl">
            From bold idea <br />to <span className="accent-serif text-gradient pr-2">digital reality.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">We design and build websites, apps and data systems — then keep your servers humming so your business never stops.</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/contact" className="inline-flex items-center gap-2 rounded-full bg-ink px-7 py-3.5 font-semibold text-ink-foreground transition hover:bg-primary">Get a free consultation <ArrowUpRight className="h-4 w-4" /></Link>
            <Link to="/products" className="inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline">Explore our services <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
        <div className="relative mx-auto h-[26rem] w-full max-w-md animate-pop-in" style={{ animationDelay: "200ms" }}>
          <div className="animate-drift absolute inset-6 -z-10 rounded-full bg-tile-violet/50 blur-3xl" />
          <div className="absolute left-0 top-4 w-64 -rotate-6 rounded-3xl bg-ink p-5 font-mono text-xs leading-relaxed text-ink-foreground shadow-2xl animate-float">
            <div className="mb-3 flex gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-tile-orange" /><span className="h-2.5 w-2.5 rounded-full bg-tile-yellow" /><span className="h-2.5 w-2.5 rounded-full bg-secondary" /></div>
            <p><span className="text-tile-pink">const</span> idea = <span className="text-secondary">"yours"</span>;</p>
            <p><span className="text-tile-pink">await</span> mind3.<span className="text-tile-blue">build</span>(idea);</p>
            <p className="flex items-center gap-1 text-ink-foreground/50">// <Check className="h-3 w-3" /> shipped to production</p>
          </div>
          <div className="absolute right-0 top-28 w-60 rotate-3 rounded-3xl bg-card p-5 shadow-2xl animate-float" style={{ animationDelay: "1.5s" }}>
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Monthly growth</p>
            <p className="mt-1 text-3xl font-extrabold text-primary"><CountUp to={248} prefix="+" suffix="%" /></p>
            <div className="mt-4 flex h-24 items-end gap-2">
              {[30, 45, 38, 60, 72, 90].map((h, i) => (
                <div key={i} className="animate-grow-bar flex-1 rounded-t-lg bg-gradient-brand" style={{ height: `${h}%`, animationDelay: `${400 + i * 120}ms` }} />
              ))}
            </div>
          </div>
          <div className="absolute bottom-2 left-8 flex -rotate-2 items-center gap-3 rounded-2xl bg-secondary px-5 py-4 text-secondary-foreground shadow-xl">
            <Server className="h-6 w-6" />
            <div><p className="text-sm font-extrabold">Servers online</p><p className="text-xs opacity-75">99.9% uptime · 24/7</p></div>
          </div>
          <div className="absolute -right-2 top-0 flex rotate-6 items-center gap-2 rounded-full bg-tile-violet px-4 py-2 text-xs font-bold shadow-xl animate-float" style={{ animationDelay: "3s" }}>
            <VoiceWave bars={6} className="h-4" /> AI voice agent
          </div>
          <div className="absolute bottom-6 right-4 rotate-12 rounded-2xl bg-tile-orange px-4 py-3 text-xs font-bold uppercase leading-tight text-accent-foreground">
            Code with<br />purpose
          </div>
        </div>
      </section>

      <div className="bg-ink py-6 text-ink-foreground">
        <Marquee items={services.map((x) => x.t)} />
      </div>

      <section className="border-y border-border bg-card">
        <div className="mx-auto max-w-7xl px-5 py-20">
          <Reveal>
          <p className="eyebrow">What we do</p>
          <h2 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight md:text-6xl">
            Complete solutions to <span className="accent-serif text-accent">build, run & grow</span> your business.
          </h2>
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 [&>*]:min-w-0">
            {services.map((s, idx) => (
              <Reveal key={s.n} delay={(idx % 3) * 110} className={s.slug === "ai-voice-agent" ? "sm:col-span-2 lg:col-span-3" : ""}>
              <Link to="/services/$slug" params={{ slug: s.slug }} className={`group lift relative block h-full overflow-hidden rounded-3xl p-7 hover:shadow-2xl ${s.c}`}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-background/40 px-3 py-1 text-xs font-bold">{s.n}</span>
                  <s.i className="h-6 w-6 transition duration-500 group-hover:rotate-12 group-hover:scale-125" />
                </div>
                <h3 className="mt-10 text-2xl font-extrabold">{s.t}</h3>
                <p className="mt-2 text-sm opacity-80">{s.d}</p>
                {s.slug === "ai-voice-agent" && (
                  <>
                    <span className="absolute right-6 top-16 rounded-full bg-ink px-3 py-1 text-xs font-bold text-ink-foreground">New</span>
                    <VoiceWave bars={30} className="mt-6 h-14 justify-start opacity-70" />
                  </>
                )}
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-bold opacity-80 transition group-hover:opacity-100">Learn more <ArrowUpRight className="h-4 w-4" /></span>
              </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <VoiceAgentSection />

      <section className="relative overflow-hidden bg-card">
        <Parallax strength={50} className="pointer-events-none absolute -left-20 top-10">
          <div className="h-72 w-72 rounded-full bg-tile-yellow/50 blur-3xl" />
        </Parallax>
        <div className="relative mx-auto max-w-7xl px-5 py-24">
          <Reveal>
          <p className="eyebrow">Our process</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">
            From your idea to <span className="accent-serif text-gradient pr-2">real results.</span>
          </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-4">
            {steps.map((s, idx) => (
              <Reveal key={s.n} delay={idx * 120} from="up">
              <div className="lift h-full rounded-3xl border border-border bg-background p-7 hover:border-primary hover:shadow-xl">
                <p className="text-5xl font-extrabold text-primary">{s.n}</p>
                <h3 className="mt-6 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
              </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
