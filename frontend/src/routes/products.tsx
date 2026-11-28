import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { CtaBand } from "@/components/site-chrome";
import { services as items } from "@/data/services";
import { Reveal } from "@/components/motion";
import { VoiceAgentSection } from "@/components/voice-agent";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products & Services — Mind3.ai Solutions" },
      { name: "description", content: "Web development, app development, AI voice agents, data analytics, design and server maintenance." },
      { property: "og:title", content: "Products & Services — Mind3.ai Solutions" },
      { property: "og:description", content: "Everything you need to build, run and grow online." },
    ],
  }),
  component: Products,
});

function Products() {
  return (
    <>
      <section className="animate-page-in mx-auto max-w-7xl px-5 pb-12 pt-20">
        <p className="eyebrow">Products & services</p>
        <h1 className="mt-5 max-w-5xl text-5xl font-extrabold leading-[0.95] tracking-tight md:text-8xl">
          Everything you need to <span className="accent-serif text-accent">go digital.</span>
        </h1>
      </section>
      <section className="mx-auto grid max-w-7xl gap-6 px-5 pb-10 md:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => (
          <Reveal key={it.t} delay={(i % 3) * 110} className={it.slug === "ai-voice-agent" ? "md:col-span-2 lg:col-span-3" : ""}>
          <Link to="/services/$slug" params={{ slug: it.slug }} className={`group lift flex h-full flex-col rounded-[2rem] p-8 hover:shadow-2xl ${it.c}`}>
            <div className="flex justify-between text-xs font-bold uppercase tracking-widest">
              <span className="flex items-center gap-2">{it.n}<it.i className="h-4 w-4 transition duration-500 group-hover:rotate-12 group-hover:scale-125" /></span><span className="rounded-full bg-background/40 px-3 py-1">{it.tag}</span>
            </div>
            <h2 className="mt-12 text-3xl font-extrabold">{it.t}</h2>
            <ul className="mt-5 space-y-2 text-sm">
              {it.f.map((f) => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4" />{f}</li>)}
            </ul>
            <span className="mt-auto inline-flex items-center gap-1 pt-8 text-sm font-bold opacity-80 transition group-hover:opacity-100">How we do it <ArrowUpRight className="h-4 w-4" /></span>
          </Link>
          </Reveal>
        ))}
      </section>
      <VoiceAgentSection />
      <CtaBand />
    </>
  );
}
