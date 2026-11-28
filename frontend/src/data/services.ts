import { BarChart3, Code2, Cpu, Mic, Palette, Server, Smartphone, type LucideIcon } from "lucide-react";

export type Service = {
  /** Two-digit display number, e.g. "01". */
  n: string;
  t: string;
  /** Short line used on the home page card. */
  d: string;
  /** Category chip shown on the products page. */
  tag: string;
  /** Tile background (and foreground when the tile is dark). */
  c: string;
  i: LucideIcon;
  /** Feature bullets shown on the products page. */
  f: string[];
};

export const services: Service[] = [
  {
    n: "01",
    t: "Web Development",
    d: "Fast, secure websites and web apps built to scale with you.",
    tag: "Build",
    c: "bg-tile-orange text-accent-foreground",
    i: Code2,
    f: ["Business & e-commerce sites", "Custom web apps", "SEO-ready & fast"],
  },
  {
    n: "02",
    t: "Web Design",
    d: "Bold, modern interfaces that make your brand unforgettable.",
    tag: "Design",
    c: "bg-tile-pink",
    i: Palette,
    f: ["Brand-led UI", "Responsive layouts", "Landing pages"],
  },
  {
    n: "03",
    t: "App Design",
    d: "Intuitive mobile experiences, designed around real users.",
    tag: "Design",
    c: "bg-tile-green",
    i: Smartphone,
    f: ["UX research", "Clickable prototypes", "Design systems"],
  },
  {
    n: "04",
    t: "App Development",
    d: "Native and cross-platform apps for Android and iOS.",
    tag: "Build",
    c: "bg-tile-yellow",
    i: Cpu,
    f: ["Android & iOS", "Cross-platform apps", "Store publishing"],
  },
  {
    n: "05",
    t: "Data Analytics",
    d: "Dashboards and insights that turn data into decisions.",
    tag: "Insight",
    c: "bg-tile-blue",
    i: BarChart3,
    f: ["Live dashboards", "Reports & forecasting", "Data pipelines"],
  },
  {
    n: "06",
    t: "Server Maintenance",
    d: "Monitoring, updates and uptime — so you can sleep easy.",
    tag: "Run",
    c: "bg-tile-teal",
    i: Server,
    f: ["24/7 monitoring", "Backups & security", "Cloud setup & scaling"],
  },
  {
    n: "07",
    t: "AI Voice Agent",
    d: "An AI voice assistant that answers, qualifies and books — day and night.",
    tag: "AI",
    c: "bg-tile-violet",
    i: Mic,
    f: ["Answers calls 24/7", "Books appointments & leads", "Speaks multiple languages", "Hands off to your team"],
  },
];

/** The featured service that gets its own spotlight section. */
export const voiceAgent = services.find((s) => s.t === "AI Voice Agent");
