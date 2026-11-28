import { Reveal } from "@/components/motion";
import { createFileRoute } from "@tanstack/react-router";
import { CtaBand } from "@/components/site-chrome";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Mind3.ai Solutions" },
      { name: "description", content: "Meet Mind3.ai: a team of developers, designers and data experts." },
      { property: "og:title", content: "About — Mind3.ai Solutions" },
      { property: "og:description", content: "A team of developers, designers and data experts." },
    ],
  }),
  component: About,
});

const values = [
  { t: "Business-first thinking", c: "bg-tile-blue" },
  { t: "Design & code under one roof", c: "bg-tile-green" },
  { t: "Transparent communication", c: "bg-tile-yellow" },
  { t: "Modern, reliable technology", c: "bg-tile-pink" },
  { t: "Data-driven decisions", c: "bg-tile-teal" },
  { t: "Long-term partnership", c: "bg-tile-orange text-accent-foreground" },
];

const stats = [["120+", "Projects delivered"], ["40+", "Happy clients"], ["99.9%", "Server uptime"], ["24/7", "Support"]];

function About() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-16 pt-20">
        <Reveal>
        <p className="eyebrow">About us</p>
        <h1 className="mt-5 max-w-5xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">
          One partner. <span className="accent-serif text-gradient pr-2">Endless possibilities.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-lg text-muted-foreground">
          Mind3.ai Solutions brings together developers, designers and data analysts who love solving real business problems. We don't just ship projects — we stay with you as your digital partner.
        </p>
        </Reveal>
      </section>
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-16 md:grid-cols-4">
          {stats.map(([v, l], i) => (
            <Reveal key={l} delay={i * 110} from="zoom"><p className="text-5xl font-extrabold text-secondary md:text-6xl">{v}</p><p className="mt-2 text-sm text-ink-foreground/65">{l}</p></Reveal>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-20">
        <Reveal><h2 className="text-4xl font-extrabold tracking-tight md:text-6xl">Why <span className="accent-serif text-primary">Mind3.ai?</span></h2></Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={(i % 2) * 120} from={i % 2 === 0 ? "left" : "right"} className={`flex items-center gap-4 rounded-2xl px-6 py-5 font-semibold ${v.c}`}>
              <span className="rounded-full bg-background/50 px-3 py-1 text-xs font-bold">0{i + 1}</span>{v.t}
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
