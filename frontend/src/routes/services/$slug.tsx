import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CircleCheck, Hammer, PenTool, Rocket, Search } from "lucide-react";

import { CtaBand } from "@/components/site-chrome";
import { Parallax, Reveal, ScrollFill } from "@/components/motion";
import { getService, services } from "@/data/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.t} — Mind3.ai Solutions` },
          { name: "description", content: loaderData.tagline },
          { property: "og:title", content: `${loaderData.t} — Mind3.ai Solutions` },
          { property: "og:description", content: loaderData.tagline },
        ]
      : [],
  }),
  component: ServicePage,
});

// Same tile palette as the home and products pages.
const tiles = ["bg-tile-blue", "bg-tile-green", "bg-tile-yellow", "bg-tile-pink"];
// Icons for the four stages of "How we do it".
const stepIcons = [Search, PenTool, Hammer, Rocket];

function ServicePage() {
  const s = Route.useLoaderData();
  const others = services.filter((o) => o.slug !== s.slug);

  return (
    <>
      {/* Hero: same layout language as the home page hero */}
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-10 md:grid-cols-[1.3fr_1fr] md:pb-20 md:pt-16">
        <div className="animate-page-in">
          <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> All services
          </Link>
          <p className="eyebrow mt-8">
            {s.n} · {s.tag}
          </p>
          <h1 className="mt-5 text-4xl font-extrabold leading-[0.95] tracking-tight sm:text-5xl md:text-7xl">{s.t}</h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">{s.tagline}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-7 py-3.5 font-semibold text-ink-foreground transition hover:bg-primary"
            >
              Start your project <ArrowUpRight className="h-4 w-4" />
            </Link>
            <a href="#how" className="inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline">
              How we do it <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Service tile with its feature chips, gently floating */}
        <Parallax strength={-36} className="relative mx-auto w-full max-w-sm">
        <div className="relative animate-pop-in" style={{ animationDelay: "150ms" }}>
          <div className="animate-drift absolute inset-4 -z-10 rounded-full bg-tile-violet/40 blur-3xl" />
          <div className={`animate-float rotate-2 rounded-[2rem] p-8 shadow-2xl ${s.c}`}>
            <div className="flex items-center justify-between">
              <span className="rounded-full bg-background/40 px-3 py-1 text-xs font-bold">{s.n}</span>
              <span className="rounded-full bg-background/40 px-3 py-1 text-xs font-bold uppercase tracking-widest">{s.tag}</span>
            </div>
            <span className="mt-8 grid h-16 w-16 place-items-center rounded-2xl bg-background/50">
              <s.i className="h-8 w-8" />
            </span>
            <p className="mt-6 text-2xl font-extrabold">{s.t}</p>
            <ul className="mt-4 space-y-2 text-sm font-medium">
              {s.f.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <CircleCheck className="h-4 w-4 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
        </Parallax>
      </section>

      {/* What it is */}
      <section className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.6fr] md:py-20">
          <Reveal from="left">
            <p className="eyebrow">What it is</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">
              In <span className="accent-serif text-accent">simple words.</span>
            </h2>
          </Reveal>
          <Reveal from="right" delay={120} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            {s.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* What's included: coloured tiles with their own icons */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <Reveal>
          <p className="eyebrow">What's included</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">
            What we <span className="accent-serif text-gradient pr-2">deliver.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          {s.includes.map((it, i) => (
            <Reveal key={it.t} from="zoom" delay={i * 110} className="h-full">
              <div className={`group lift h-full rounded-3xl p-7 hover:shadow-2xl ${tiles[i % tiles.length]}`}>
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-background/50">
                  <it.i className="h-6 w-6 transition duration-500 group-hover:rotate-6 group-hover:scale-110" />
                </span>
                <h3 className="mt-8 text-xl font-extrabold">{it.t}</h3>
                <p className="mt-2 text-sm opacity-80">{it.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How we do it: same card style as "Our process" on the home page */}
      <section id="how" className="relative scroll-mt-24 overflow-hidden bg-card">
        <Parallax strength={60} className="pointer-events-none absolute -left-20 top-10">
          <div className="h-72 w-72 rounded-full bg-tile-yellow/40 blur-3xl" />
        </Parallax>
        <div className="relative mx-auto max-w-7xl px-5 py-16 md:py-24">
          <Reveal>
            <p className="eyebrow">How we do it</p>
            <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">
              Step by step, <span className="accent-serif text-gradient pr-2">together.</span>
            </h2>
          </Reveal>
          <ScrollFill className="mt-12" />
          <ol className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-4 [&>*]:min-w-0">
            {s.process.map((step, i) => {
              const Icon = stepIcons[i] ?? Rocket;
              return (
                <Reveal as="li" key={step.t} delay={i * 120} className="h-full">
                  <div className="lift h-full rounded-3xl border border-border bg-background p-7 hover:border-primary hover:shadow-xl">
                    <div className="flex items-center justify-between">
                      <p className="text-5xl font-extrabold text-primary">{String(i + 1).padStart(2, "0")}</p>
                      <span className="grid h-11 w-11 place-items-center rounded-full bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold">{step.t}</h3>
                    <p className="mt-2 text-sm text-muted-foreground">{step.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </ol>
        </div>
      </section>

      {/* What you get: dark band, like the AI voice agent section */}
      <section className="bg-ink text-ink-foreground">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 md:grid-cols-[1fr_1.3fr] md:py-20">
          <Reveal from="left">
            <p className="eyebrow text-secondary">What you get</p>
            <h2 className="mt-4 text-4xl font-extrabold leading-[0.95] tracking-tight md:text-6xl">
              Real <span className="accent-serif text-gradient pr-2">results.</span>
            </h2>
          </Reveal>
          <ul className="grid gap-4 sm:grid-cols-2">
            {s.results.map((r, i) => (
              <Reveal as="li" key={r} from="right" delay={i * 90} className="flex items-start gap-3 rounded-2xl border border-ink-foreground/10 p-5 font-semibold">
                <CircleCheck className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                {r}
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Other services */}
      <section className="mx-auto max-w-7xl px-5 pt-16 md:pt-20">
        <Reveal>
          <p className="eyebrow">Explore more</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">Other services</h2>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-3">
          {others.map((o, i) => (
            <Reveal key={o.slug} delay={i * 40}>
              <Link
                to="/services/$slug"
                params={{ slug: o.slug }}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold text-muted-foreground transition hover:border-primary hover:text-foreground"
              >
                <o.i className="h-4 w-4 text-primary" /> {o.t}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}
