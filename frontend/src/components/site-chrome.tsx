import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, House, LayoutGrid, Mail, Users } from "lucide-react";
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
    <header className="sticky top-0 z-50 border-b border-border bg-background/85 pt-[env(safe-area-inset-top)] backdrop-blur">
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
    </header>
  );
}

// App-style tab bar for phones (the top menu is hidden below the md breakpoint).
const tabs = [
  { to: "/", label: "Home", icon: House },
  { to: "/about", label: "About", icon: Users },
  { to: "/products", label: "Services", icon: LayoutGrid },
  { to: "/contact", label: "Contact", icon: Mail },
] as const;

export function MobileTabBar() {
  const path = useLocation({ select: (l) => l.pathname });
  const isActive = (to: string) => (to === "/" ? path === "/" : path === to || (to === "/products" && path.startsWith("/services/")));

  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-[60] border-t border-border bg-background/90 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4">
        {tabs.map(({ to, label, icon: Icon }) => {
          const active = isActive(to);
          return (
            <Link
              key={to}
              to={to}
              aria-current={active ? "page" : undefined}
              className="flex flex-col items-center gap-0.5 pb-2 pt-2 text-[11px] font-semibold"
            >
              <span
                className={cn(
                  "grid h-8 w-14 place-items-center rounded-full transition-colors duration-300",
                  active ? "bg-ink text-ink-foreground" : "text-muted-foreground",
                )}
              >
                <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.4 : 2} />
              </span>
              <span className={active ? "text-foreground" : "text-muted-foreground"}>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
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
