import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CircleCheck, Hammer, PenTool, Rocket, Search, Sparkle, type LucideIcon } from "lucide-react";

import { CtaBand } from "@/components/site-chrome";
import { SITE_URL, seo } from "@/lib/seo";
import { ServiceScene } from "@/components/service-scene";
import { Parallax, Reveal, ScrollFill } from "@/components/motion";
import { getService, services } from "@/data/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return service;
  },
  head: ({ loaderData: s }) =>
    s
      ? seo({
          title: `${s.t} Services in Hyderabad`,
          description: `${s.tagline} ${s.f.join(", ")}.`.slice(0, 165),
          path: `/services/${s.slug}`,
        })
      : {},
  component: ServicePage,
});

// Same tile palette as the home and products pages.
const tiles = ["bg-tile-blue", "bg-tile-green", "bg-tile-yellow", "bg-tile-pink"];
// Picture-panel tints for "What we deliver" (panel background, icon colour).
const tints = [
  { bg: "bg-tile-blue/45", fg: "text-primary" },
  { bg: "bg-tile-green/45", fg: "text-[oklch(0.45_0.15_150)]" },
  { bg: "bg-tile-yellow/55", fg: "text-[oklch(0.5_0.13_70)]" },
  { bg: "bg-tile-pink/50", fg: "text-[oklch(0.5_0.17_350)]" },
];
// Icons for the four stages of "How we do it".
const stepIcons = [Search, PenTool, Hammer, Rocket];

function ServicePage() {
  const s = Route.useLoaderData();
  const others = services.filter((o) => o.slug !== s.slug);
  const pageUrl = `${SITE_URL}/services/${s.slug}`;
  // Structured data for search engines: the service, who provides it, and the breadcrumb trail.
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.t,
      serviceType: s.t,
      description: `${s.tagline} ${s.about[0] ?? ""}`.trim(),
      url: pageUrl,
      areaServed: { "@type": "Country", name: "India" },
      provider: { "@id": `${SITE_URL}/#business` },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: `${s.t} services`,
        itemListElement: s.includes.map((it) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: it.t, description: it.d } })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/products` },
        { "@type": "ListItem", position: 3, name: s.t, item: pageUrl },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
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

        {/* The service's moving illustration, with its key features below */}
        <Parallax strength={-30} className="relative mx-auto w-full max-w-md">
        <div className="relative animate-pop-in" style={{ animationDelay: "150ms" }}>
          <div className="animate-drift absolute inset-6 -z-10 rounded-full bg-tile-violet/30 blur-3xl" />
          <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl">
            <div className={`relative h-64 ${s.c}`}>
              <ServiceScene slug={s.slug} />
            </div>
            <ul className="grid gap-2 p-5 text-sm font-semibold">
              {s.f.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <CircleCheck className="h-4 w-4 shrink-0 text-primary" />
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

      {/* What's included: cards with an animated picture panel (big icon, ripples, floating chips) */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:py-20">
        <Reveal>
          <p className="eyebrow">What's included</p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight md:text-6xl">
            What we <span className="accent-serif text-gradient pr-2">deliver.</span>
          </h2>
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 [&>*]:min-w-0">
          {s.includes.map((it, i) => (
            <Reveal key={it.t} from="zoom" delay={i * 120} className="h-full">
              <div className="deliver-card group h-full" style={{ animationDelay: `${i * -1.3}s` }}>
                <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-3 transition duration-300 group-hover:-translate-y-1.5 group-hover:shadow-2xl">
                  <DeliverArt icon={it.i} tint={tints[i % tints.length]!} variant={i} />
                  <div className="px-3 pb-3 pt-5">
                    <p className="text-xs font-bold text-primary">{String(i + 1).padStart(2, "0")}</p>
                    <h3 className="mt-1 text-lg font-extrabold">{it.t}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground">{it.d}</p>
                  </div>
                </div>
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

/** Animated picture for a "What we deliver" card: big icon tile, ripples and floating mini-UI chips. */
function DeliverArt({ icon: Icon, tint, variant }: { icon: LucideIcon; tint: { bg: string; fg: string }; variant: number }) {
  // Chip positions change per card so the four panels don't look identical.
  const layouts = [
    ["left-4 top-4", "bottom-4 right-4"],
    ["right-4 top-4", "bottom-4 left-4"],
    ["left-4 bottom-5", "right-5 top-5"],
    ["right-4 bottom-4", "left-5 top-4"],
  ] as const;
  const [a, b] = layouts[variant % layouts.length]!;
  return (
    <div aria-hidden className={`deliver-art relative grid h-40 place-items-center overflow-hidden rounded-2xl ${tint.bg}`}>
      {/* soft dotted texture */}
      <div className="absolute inset-0 opacity-40 [background-image:radial-gradient(oklch(0.16_0.045_265/0.12)_1px,transparent_1px)] [background-size:14px_14px]" />
      {/* ripples */}
      <span className="deliver-ripple absolute h-20 w-20 rounded-3xl border-2 border-white/80" />
      <span className="deliver-ripple absolute h-20 w-20 rounded-3xl border-2 border-white/80" style={{ animationDelay: "1.4s" }} />
      {/* icon tile */}
      <span className={`relative grid h-20 w-20 place-items-center rounded-3xl bg-white shadow-xl transition duration-500 group-hover:-rotate-6 group-hover:scale-105 ${tint.fg}`}>
        <Icon className="h-9 w-9" strokeWidth={1.75} />
      </span>
      {/* floating mini-UI chips */}
      <span className={`deliver-chip absolute flex items-center gap-1.5 rounded-full bg-white/95 px-2.5 py-1.5 shadow-md ${a}`}>
        <CircleCheck className={`h-3.5 w-3.5 ${tint.fg}`} />
        <span className="h-1.5 w-10 rounded-full bg-ink/15" />
      </span>
      <span className={`deliver-chip absolute flex items-center gap-1.5 rounded-xl bg-white/95 px-2.5 py-2 shadow-md ${b}`} style={{ animationDelay: "-2.2s" }}>
        <Sparkle className={`h-3.5 w-3.5 fill-current ${tint.fg}`} />
        <span className="space-y-1">
          <span className="block h-1.5 w-12 rounded-full bg-ink/15" />
          <span className="block h-1.5 w-8 rounded-full bg-ink/10" />
        </span>
      </span>
    </div>
  );
}
