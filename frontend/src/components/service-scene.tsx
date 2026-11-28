import { Check, FileSpreadsheet, Mail, Phone, Search, TrendingUp, Workflow } from "lucide-react";
import { VoiceWave } from "@/components/motion";
import { cn } from "@/lib/utils";

/**
 * Small, looping illustration for each service: product-style mock-ups (browser, phones,
 * dashboards, server rack...) drawn with plain shapes, so they stay light and on-brand.
 * Decorative only; motion stops for visitors who prefer reduced motion.
 */
export function ServiceScene({ slug, className }: { slug: string; className?: string }) {
  const Scene = scenes[slug] ?? BrowserScene;
  return (
    <div aria-hidden className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}>
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]">
        <Scene />
      </div>
    </div>
  );
}

const line = "rounded-full bg-ink/10";
const card = "rounded-xl bg-white shadow-[0_10px_30px_-12px_rgba(15,23,42,0.35)]";

/* Web: a website scrolling inside a browser window, with a moving cursor */
function BrowserScene() {
  return (
    <div className={cn(card, "absolute -bottom-6 left-1/2 top-6 w-[80%] -translate-x-1/2 overflow-hidden")}>
      <div className="flex items-center gap-1.5 border-b border-ink/5 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-tile-orange" />
        <span className="h-2 w-2 rounded-full bg-tile-yellow" />
        <span className="h-2 w-2 rounded-full bg-tile-green" />
        <span className="ml-2 h-3 flex-1 rounded-full bg-ink/5" />
      </div>
      <div className="relative h-full overflow-hidden">
        <div className="scene-scroll space-y-2.5 p-3">
          <div className="flex items-center justify-between">
            <span className="h-2.5 w-12 rounded-full bg-ink/80" />
            <span className="flex gap-1.5">
              <span className={cn(line, "h-1.5 w-6")} />
              <span className={cn(line, "h-1.5 w-6")} />
              <span className={cn(line, "h-1.5 w-6")} />
            </span>
          </div>
          <div className="rounded-lg bg-gradient-brand p-3">
            <span className="block h-2.5 w-2/3 rounded-full bg-white/90" />
            <span className="mt-1.5 block h-2 w-1/2 rounded-full bg-white/60" />
            <span className="mt-3 block h-4 w-14 rounded-full bg-ink" />
          </div>
          <div className="grid grid-cols-3 gap-2">
            {["bg-tile-orange/60", "bg-tile-blue/70", "bg-tile-green/70"].map((c) => (
              <div key={c} className="space-y-1.5">
                <div className={cn("h-10 rounded-md", c)} />
                <span className={cn(line, "block h-1.5 w-full")} />
                <span className={cn(line, "block h-1.5 w-2/3")} />
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <div className="h-14 w-1/2 rounded-md bg-tile-pink/60" />
            <div className="flex-1 space-y-1.5 pt-1">
              <span className={cn(line, "block h-2 w-full")} />
              <span className={cn(line, "block h-2 w-5/6")} />
              <span className={cn(line, "block h-2 w-2/3")} />
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-8 rounded-md bg-ink/5" />
            ))}
          </div>
        </div>
        <svg viewBox="0 0 24 24" className="scene-cursor absolute left-[45%] top-[30%] h-5 w-5 drop-shadow">
          <path d="M5 3l14 8-6 1.5L10 19z" fill="#0f172a" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

/* App: two phones with scrolling app screens */
function PhonesScene() {
  const Screen = ({ accent }: { accent: string }) => (
    <div className="scene-scroll space-y-2 p-2">
      <div className={cn("h-12 rounded-lg", accent)} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex items-center gap-1.5">
          <span className="h-5 w-5 shrink-0 rounded-full bg-ink/10" />
          <span className="flex-1 space-y-1">
            <span className={cn(line, "block h-1.5 w-full")} />
            <span className={cn(line, "block h-1.5 w-2/3")} />
          </span>
        </div>
      ))}
    </div>
  );
  return (
    <>
      <div className="absolute -bottom-10 left-[22%] top-7 w-[6.5rem] -rotate-6 overflow-hidden rounded-[1.4rem] border-[5px] border-ink bg-white shadow-xl">
        <div className="mx-auto mt-1 h-1.5 w-8 rounded-full bg-ink" />
        <Screen accent="bg-gradient-brand" />
      </div>
      <div className="scene-float absolute -bottom-10 right-[20%] top-4 w-[6.5rem] rotate-6 overflow-hidden rounded-[1.4rem] border-[5px] border-ink bg-white shadow-2xl">
        <div className="mx-auto mt-1 h-1.5 w-8 rounded-full bg-ink" />
        <Screen accent="bg-tile-orange/70" />
      </div>
    </>
  );
}

/* SaaS: a product dashboard with plan badge and a chart that draws itself */
function SaasScene() {
  return (
    <div className={cn(card, "absolute -bottom-6 left-1/2 top-6 flex w-[82%] -translate-x-1/2 overflow-hidden")}>
      <div className="flex w-9 flex-col items-center gap-2 bg-ink py-3">
        <span className="h-3 w-3 rounded-md bg-gradient-brand" />
        {[0, 1, 2, 3].map((i) => (
          <span key={i} className="h-1.5 w-4 rounded-full bg-white/25" />
        ))}
      </div>
      <div className="flex-1 space-y-2.5 p-3">
        <div className="flex items-center justify-between">
          <span className="h-2.5 w-16 rounded-full bg-ink/80" />
          <span className="rounded-full bg-tile-teal px-2 py-0.5 text-[9px] font-bold text-ink">Pro plan</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          {["1,284", "₹4.2L", "96%"].map((v) => (
            <div key={v} className="rounded-md bg-ink/[0.04] p-1.5">
              <span className={cn(line, "block h-1 w-8")} />
              <span className="mt-1 block text-[10px] font-extrabold text-ink">{v}</span>
            </div>
          ))}
        </div>
        <svg viewBox="0 0 200 60" className="h-16 w-full">
          <path d="M0 50 L200 50" stroke="#0f172a" strokeOpacity="0.08" />
          <path className="scene-draw" d="M0 48 C30 44 40 30 70 32 S110 18 130 22 S170 6 200 8" fill="none" stroke="oklch(0.55 0.22 262)" strokeWidth="3" strokeLinecap="round" pathLength={100} />
        </svg>
      </div>
    </div>
  );
}

/* AI agents & automations: a workflow passing work from step to step */
function WorkflowScene() {
  const node = "grid h-12 w-12 place-items-center rounded-2xl bg-white text-ink shadow-lg";
  const Connector = ({ delay }: { delay: string }) => (
    <div className="relative mx-1 h-0.5 flex-1 rounded-full bg-ink/15">
      <span className="scene-travel absolute -top-[3px] h-2 w-2 rounded-full bg-primary" style={{ animationDelay: delay }} />
    </div>
  );
  return (
    <div className="absolute inset-x-6 top-1/2 -translate-y-1/2">
      <div className="flex items-center">
        <div className={node}>
          <Mail className="h-5 w-5" />
        </div>
        <Connector delay="0s" />
        <div className={cn(node, "scene-pop bg-ink text-white")}>
          <Workflow className="h-5 w-5" />
        </div>
        <Connector delay="1.2s" />
        <div className={node}>
          <FileSpreadsheet className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-3 flex justify-between px-1 text-[9px] font-bold uppercase tracking-wider text-ink/50">
        <span>New lead</span>
        <span>Auto-sort</span>
        <span>CRM</span>
      </div>
      <div className="scene-float mx-auto mt-3 flex w-fit items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[10px] font-bold text-ink shadow">
        <Check className="h-3 w-3 text-secondary-foreground" /> 128 tasks done today
      </div>
    </div>
  );
}

/* AI / ML: actual data line, then a forecast that keeps drawing ahead */
function ForecastScene() {
  return (
    <div className={cn(card, "absolute -bottom-4 left-1/2 top-6 w-[80%] -translate-x-1/2 p-3")}>
      <div className="flex items-center justify-between">
        <span className="h-2.5 w-20 rounded-full bg-ink/80" />
        <span className="flex items-center gap-2 text-[9px] font-bold text-ink/60">
          <span className="flex items-center gap-1">
            <span className="h-1 w-3 rounded-full bg-ink" /> Actual
          </span>
          <span className="flex items-center gap-1">
            <span className="h-1 w-3 rounded-full bg-primary" /> Forecast
          </span>
        </span>
      </div>
      <svg viewBox="0 0 200 80" className="mt-2 h-24 w-full">
        {[20, 40, 60].map((y) => (
          <path key={y} d={`M0 ${y} H200`} stroke="#0f172a" strokeOpacity="0.06" />
        ))}
        <path d="M0 62 L20 55 L40 58 L60 44 L80 48 L100 36" fill="none" stroke="#0f172a" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M100 36 L120 30 L140 33 L160 22 L180 18 L200 10 L200 30 L180 34 L160 38 L140 46 L120 42 L100 36Z" fill="oklch(0.55 0.22 262)" fillOpacity="0.1" />
        <path className="scene-draw" d="M100 36 L120 30 L140 33 L160 22 L180 18 L200 10" fill="none" stroke="oklch(0.55 0.22 262)" strokeWidth="2.5" strokeDasharray="4 3" pathLength={100} />
        <circle cx="100" cy="36" r="3.5" fill="#0f172a" />
        <circle className="scene-blink" cx="200" cy="10" r="3.5" fill="oklch(0.55 0.22 262)" />
      </svg>
    </div>
  );
}

/* Data analytics: a live dashboard with moving bars and a KPI */
function DashboardScene() {
  const bars = [45, 70, 55, 85, 60, 95, 75, 90];
  return (
    <div className={cn(card, "absolute -bottom-4 left-1/2 top-6 w-[80%] -translate-x-1/2 p-3")}>
      <div className="flex items-start justify-between">
        <div>
          <span className={cn(line, "block h-1.5 w-14")} />
          <span className="mt-1 block text-lg font-extrabold leading-none text-ink">₹12.8L</span>
        </div>
        <span className="rounded-full bg-tile-green px-2 py-0.5 text-[9px] font-bold text-ink">+24% this month</span>
      </div>
      <div className="mt-3 flex h-20 items-end gap-1.5">
        {bars.map((h, i) => (
          <span
            key={i}
            className="scene-bar flex-1 origin-bottom rounded-t-md bg-gradient-to-t from-primary to-tile-blue"
            style={{ height: `${h}%`, animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </div>
    </div>
  );
}

/* Server maintenance: a rack with blinking status lights and an uptime badge */
function ServerScene() {
  return (
    <>
      <div className="absolute -bottom-6 left-1/2 top-6 w-[52%] -translate-x-[60%] space-y-1.5 rounded-xl bg-ink p-2 shadow-xl">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-1.5 rounded-md bg-white/[0.07] px-2 py-2">
            <span className="scene-blink h-1.5 w-1.5 rounded-full bg-secondary" style={{ animationDelay: `${i * 0.35}s` }} />
            <span className="scene-blink h-1.5 w-1.5 rounded-full bg-tile-blue" style={{ animationDelay: `${i * 0.5 + 0.2}s` }} />
            <span className="ml-auto flex gap-0.5">
              {[0, 1, 2, 3, 4].map((v) => (
                <span key={v} className="h-2 w-0.5 rounded-full bg-white/20" />
              ))}
            </span>
          </div>
        ))}
      </div>
      <div className="scene-float absolute right-[8%] top-10 rounded-xl bg-white px-3 py-2 shadow-lg">
        <p className="text-[9px] font-bold uppercase tracking-wider text-ink/50">Uptime</p>
        <p className="text-base font-extrabold leading-tight text-ink">99.9%</p>
        <svg viewBox="0 0 60 16" className="mt-1 h-4 w-14">
          <path className="scene-draw" d="M0 8 H18 L22 2 L27 14 L31 8 H60" fill="none" stroke="oklch(0.62 0.2 150)" strokeWidth="2" strokeLinejoin="round" pathLength={100} />
        </svg>
      </div>
    </>
  );
}

/* AI voice agent: an incoming call being answered, with a live sound wave */
function CallScene() {
  return (
    <div className={cn(card, "absolute left-1/2 top-1/2 w-[78%] -translate-x-1/2 -translate-y-[55%] p-3")}>
      <div className="flex items-center gap-2.5">
        <span className="relative grid h-9 w-9 place-items-center rounded-full bg-secondary text-ink">
          <span className="animate-ring-pulse absolute inset-0 rounded-full bg-secondary" />
          <Phone className="relative h-4 w-4" />
        </span>
        <div className="flex-1">
          <span className="block text-[11px] font-bold text-ink">Incoming call</span>
          <span className="block text-[9px] text-ink/50">Answered in 1 ring · 00:42</span>
        </div>
      </div>
      <VoiceWave bars={26} className="mt-3 h-10 text-primary" />
      <div className="mt-2 flex items-center gap-1.5 rounded-lg bg-tile-green/50 px-2 py-1.5 text-[10px] font-bold text-ink">
        <Check className="h-3 w-3" /> Appointment booked for Tue, 10:00
      </div>
    </div>
  );
}

/* SEO: a search results page where our listing climbs from #3 to #1 */
function SearchScene() {
  const Row = ({ className, highlight }: { className: string; highlight?: boolean }) => (
    <div
      className={cn(
        "absolute inset-x-0 flex items-center gap-2 rounded-lg px-2 py-1.5",
        highlight ? "z-10 bg-white shadow-md ring-1 ring-primary/30" : "bg-transparent",
        className,
      )}
    >
      <span className={cn("h-4 w-4 shrink-0 rounded-full", highlight ? "bg-gradient-brand" : "bg-ink/10")} />
      <span className="min-w-0 flex-1 space-y-1">
        <span className={cn("block h-1.5 rounded-full", highlight ? "w-20 bg-primary" : "w-24 bg-ink/20")} />
        <span className="block h-1.5 w-full rounded-full bg-ink/10" />
      </span>
    </div>
  );
  return (
    <div className={cn(card, "absolute -bottom-6 left-1/2 top-6 w-[80%] -translate-x-1/2 p-3")}>
      <div className="flex items-center gap-2 rounded-full border border-ink/10 px-3 py-1.5">
        <Search className="h-3.5 w-3.5 text-ink/50" />
        <span className="truncate text-[10px] font-semibold text-ink/70">web design company hyderabad</span>
        <span className="animate-caret ml-[-4px] h-3 w-px bg-ink" />
      </div>
      <div className="relative mt-3 h-[6.6rem]">
        <Row className="seo-row-a top-0" />
        <Row className="seo-row-b top-0" />
        <Row className="seo-row-me top-0" highlight />
      </div>
      <div className="scene-float absolute -right-2 top-14 flex items-center gap-1 rounded-full bg-ink px-2.5 py-1 text-[10px] font-bold text-white shadow-lg">
        <TrendingUp className="h-3 w-3 text-secondary" /> #1 on Google
      </div>
    </div>
  );
}

/* UI/UX: a design-tool canvas with a selected screen, a button being placed and colour swatches */
function DesignScene() {
  return (
    <div className={cn(card, "absolute -bottom-6 left-1/2 top-6 flex w-[82%] -translate-x-1/2 overflow-hidden")}>
      <div className="flex w-8 flex-col items-center gap-2 border-r border-ink/5 py-3">
        {["bg-primary", "bg-ink/15", "bg-ink/15", "bg-ink/15"].map((c, i) => (
          <span key={i} className={cn("h-3 w-3 rounded", c)} />
        ))}
      </div>
      <div className="relative flex-1 [background-image:radial-gradient(oklch(0.16_0.045_265/0.08)_1px,transparent_1px)] [background-size:10px_10px]">
        {/* selected frame */}
        <div className="absolute left-[14%] top-7 h-[72%] w-[42%] rounded-md bg-white p-1.5 shadow-sm outline outline-2 outline-primary">
          <span className="block h-6 rounded bg-tile-violet/70" />
          <span className="mt-1.5 block h-1.5 w-3/4 rounded-full bg-ink/15" />
          <span className="mt-1 block h-1.5 w-1/2 rounded-full bg-ink/10" />
          <span className="design-drop mt-2 block h-4 w-2/3 rounded-full bg-ink" />
          {["-left-1 -top-1", "-right-1 -top-1", "-bottom-1 -left-1", "-bottom-1 -right-1"].map((pos) => (
            <span key={pos} className={cn("absolute h-2 w-2 rounded-sm border border-primary bg-white", pos)} />
          ))}
          <span className="absolute -top-4 left-0 rounded bg-primary px-1 text-[8px] font-bold text-white">Home · Mobile</span>
        </div>
        {/* swatches */}
        <div className="absolute right-3 top-3 space-y-1.5 rounded-lg bg-white p-1.5 shadow">
          {["bg-primary", "bg-secondary", "bg-tile-orange", "bg-ink"].map((c, i) => (
            <span key={c} className={cn("block h-3.5 w-3.5 rounded-full", c, i === 0 && "design-swatch ring-2 ring-primary/40 ring-offset-1")} />
          ))}
        </div>
        {/* designer cursor */}
        <div className="scene-cursor absolute left-[48%] top-[42%] flex items-start">
          <svg viewBox="0 0 24 24" className="h-4 w-4 drop-shadow">
            <path d="M5 3l14 8-6 1.5L10 19z" fill="oklch(0.62 0.2 340)" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
          <span className="-ml-0.5 mt-3 rounded bg-[oklch(0.62_0.2_340)] px-1 text-[8px] font-bold text-white">Designer</span>
        </div>
      </div>
    </div>
  );
}

const scenes: Record<string, () => React.ReactElement> = {
  "web-design-development": BrowserScene,
  "app-design-development": PhonesScene,
  "saas-development": SaasScene,
  "ai-agents-automations": WorkflowScene,
  "ai-ml-solutions": ForecastScene,
  "data-analytics": DashboardScene,
  "server-maintenance": ServerScene,
  "ai-voice-agent": CallScene,
  "seo-optimization": SearchScene,
  "ui-ux-design": DesignScene,
};
