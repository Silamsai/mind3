import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import { CtaBand } from "@/components/site-chrome";
import { services as items } from "@/data/services";
import { ServiceCard } from "@/components/service-card";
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
      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-10 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
        {items.map((it, i) => (
          <Reveal key={it.slug} delay={(i % 4) * 100} className="h-full">
            <ServiceCard service={it} features />
          </Reveal>
        ))}
      </section>
      <VoiceAgentSection />
      <CtaBand />
    </>
  );
}
