import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion";
import { services } from "@/data/services";

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
] as const;

// Nav menu: the links sit in one rounded "pill" box; the current page is a filled pill.
const pill = "items-center gap-1 rounded-full border border-border bg-card/80 p-1 shadow-sm";
const pillLink =
  "whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-semibold text-muted-foreground transition-colors duration-300 hover:bg-muted hover:text-foreground lg:px-5 lg:py-2";
const pillActive = "!bg-ink !text-ink-foreground shadow";

export function Header() {
  // Service detail pages (/services/...) belong under "Products" in the menu.
  const onServicePage = useLocation({ select: (l) => l.pathname.startsWith("/services/") });
  const extra = (to: string) => (onServicePage && to === "/products" ? pillActive : "");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur">
      {/* Phone: logo left, button right. Tablet/desktop: 3 columns, so the menu sits exactly in the middle. */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-5 sm:py-3 md:grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)]">
        <Link to="/" className="flex min-w-0 shrink items-center justify-self-start" aria-label="Mind3.ai Solutions — Home">
          {/* Scales with the screen: phone → tablet → desktop, never wider than ~55% of a small screen */}
          <img
            src="/mind3-logo.png"
            alt="Mind3.ai Solutions"
            width={1447}
            height={330}
            className="h-8 w-auto max-w-[55vw] object-contain sm:h-10 md:max-w-none lg:h-12"
          />
        </Link>
        <nav className={cn(pill, "hidden md:flex")}>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className={cn(pillLink, extra(n.to))} activeProps={{ className: pillActive }}>
              {n.label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="inline-flex shrink-0 items-center justify-self-end gap-1 whitespace-nowrap rounded-full bg-ink px-4 py-2 text-xs font-semibold text-ink-foreground transition hover:bg-primary sm:px-5 sm:py-2.5 sm:text-sm">
          Let's talk <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
        </Link>
      </div>
      <div className="flex justify-center px-3 pb-3 md:hidden">
        <nav className={cn(pill, "flex max-w-full")}>
          {nav.map((n) => (
            <Link key={n.to} to={n.to} activeOptions={{ exact: true }} className={cn(pillLink, "px-2.5 text-[13px] min-[360px]:px-3 sm:px-4 sm:text-sm", extra(n.to))} activeProps={{ className: pillActive }}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export function CtaBand() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-5 md:py-20">
      <Reveal from="zoom">
      <div className="relative overflow-hidden transition duration-700 hover:scale-[1.01] rounded-[2rem] bg-gradient-brand p-7 sm:rounded-[2.5rem] sm:p-10 md:p-16">
        <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-tile-yellow/60 blur-2xl animate-drift" />
        <h2 className="relative max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-primary-foreground sm:text-4xl md:text-6xl">
          Have a big idea? <span className="accent-serif">Let's build it together.</span>
        </h2>
        <p className="relative mt-4 max-w-xl text-base text-primary-foreground/85 sm:text-lg">Tell us about your goals — we'll map out the right tech, data and design to get you there.</p>
        <Link to="/contact" className="relative mt-8 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ink px-6 py-3.5 font-semibold sm:px-7 text-ink-foreground transition hover:scale-105">
          Get a free consultation <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
      </Reveal>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-4xl font-extrabold tracking-tight">Mind3<span className="text-secondary">.ai</span></p>
          <p className="accent-serif mt-2 text-2xl text-ink-foreground/70">Smart solutions for a digital world.</p>
        </div>
        <div>
          <p className="eyebrow text-secondary">Services</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/70">
            {services.map((s) => (
              <li key={s.slug}>
                <Link to="/services/$slug" params={{ slug: s.slug }} className="hover:text-secondary">{s.t}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow text-secondary">Explore</p>
          <ul className="mt-4 space-y-2 text-sm text-ink-foreground/70">
            {nav.map((n) => <li key={n.to}><Link to={n.to} className="hover:text-secondary">{n.label}</Link></li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-foreground/10 py-6 text-center text-xs text-ink-foreground/50">© 2026 Mind3.ai Solutions. All rights reserved.</div>
    </footer>
  );
}
