import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";

import { ServiceScene } from "@/components/service-scene";
import type { Service } from "@/data/services";
import { cn } from "@/lib/utils";

/**
 * Service card: a moving illustration of the service on top, details below.
 * `features` shows the bullet list (products page); otherwise the short description (home page).
 */
export function ServiceCard({ service: s, features = false }: { service: Service; features?: boolean }) {
  return (
    <Link
      to="/services/$slug"
      params={{ slug: s.slug }}
      className="group flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-ink/20 hover:shadow-2xl"
    >
      <div className={cn("relative h-48 shrink-0 overflow-hidden", s.c)}>
        <ServiceScene slug={s.slug} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-muted-foreground">
          <s.i className="h-4 w-4 text-primary" /> {s.n} · {s.tag}
        </div>
        <h3 className="mt-3 text-xl font-extrabold leading-tight">{s.t}</h3>
        {features ? (
          <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
            {s.f.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-primary" /> {f}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted-foreground">{s.d}</p>
        )}
        <span className="mt-auto inline-flex items-center gap-1 pt-6 text-sm font-bold text-foreground transition group-hover:text-primary">
          {features ? "How we do it" : "Learn more"} <ArrowUpRight className="h-4 w-4" />
        </span>
      </div>
    </Link>
  );
}
