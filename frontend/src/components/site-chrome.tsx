import { Link, useLocation } from "@tanstack/react-router";
import { ArrowUpRight, House, LayoutGrid, Mail, MapPin, Phone, Users } from "lucide-react";
import { WHATSAPP_URL, WhatsAppIcon } from "@/components/whatsapp";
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
  const contacts = [
    { icon: Mail, label: "hello@mind3.ai", href: "mailto:hello@mind3.ai" },
    { icon: Phone, label: "+91 73868 65856", href: "tel:+917386865856" },
    { icon: MapPin, label: "Hyderabad, India", href: undefined },
  ];

  return (
    <footer className="footer-bg relative isolate overflow-hidden text-ink-foreground">
      {/* soft brand glows + dotted texture */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="animate-drift absolute -left-32 -top-24 h-96 w-96 rounded-full bg-primary/25 blur-3xl" />
        <div className="animate-drift absolute -right-24 top-1/3 h-80 w-80 rounded-full bg-secondary/15 blur-3xl" style={{ animationDelay: "-9s" }} />
        <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5">
        {/* Call to action */}
        <div className="flex flex-col gap-6 border-b border-white/10 py-12 md:flex-row md:items-center md:justify-between md:py-14">
          <div>
            <p className="eyebrow text-secondary">Let's work together</p>
            <p className="mt-3 max-w-xl text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">
              Have a project in mind? <span className="accent-serif text-gradient pr-1">Let's talk.</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:scale-105"
            >
              <WhatsAppIcon className="h-5 w-5" /> WhatsApp us
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-bold backdrop-blur transition hover:border-white/50 hover:bg-white/10"
            >
              Contact form <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.7fr_1fr]">
          <div>
            <div className="inline-flex rounded-2xl bg-white px-4 py-3">
              <img src="/mind3-logo.png" alt="Mind3.ai Solutions" width={1447} height={330} className="h-9 w-auto" />
            </div>
            <p className="accent-serif mt-5 text-2xl text-white/75">Smart solutions for a digital world.</p>
            <p className="mt-3 max-w-xs text-sm text-white/55">
              Websites, apps, SaaS, AI and data solutions, built and looked after by one team in Hyderabad.
            </p>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Services</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link to="/services/$slug" params={{ slug: s.slug }} className="text-white/70 transition hover:text-secondary">
                    {s.t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Explore</p>
            <ul className="mt-5 space-y-2.5 text-sm">
              {nav.map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-white/70 transition hover:text-secondary">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/40">Contact</p>
            <ul className="mt-5 space-y-3 text-sm">
              {contacts.map(({ icon: Icon, label, href }) => {
                const inner = (
                  <>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/15 bg-white/5">
                      <Icon className="h-4 w-4 text-secondary" />
                    </span>
                    {label}
                  </>
                );
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="flex items-center gap-3 text-white/75 transition hover:text-white">
                        {inner}
                      </a>
                    ) : (
                      <span className="flex items-center gap-3 text-white/75">{inner}</span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Big transparent "Mind3" word */}
      <div aria-hidden className="footer-word select-none text-center font-extrabold leading-[0.78] tracking-tighter">
        Mind3
      </div>

      {/* Bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Mind3.ai Solutions. All rights reserved.</p>
          <p>Made with care in Hyderabad, India</p>
        </div>
      </div>
    </footer>
  );
}
