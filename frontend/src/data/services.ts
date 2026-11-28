import {
  Activity,
  AppWindow,
  BarChart3,
  Blocks,
  Bot,
  BrainCircuit,
  Brush,
  Building2,
  CalendarCheck,
  Cloud,
  Code2,
  CreditCard,
  Database,
  DatabaseBackup,
  FileChartColumn,
  FileText,
  Headset,
  Languages,
  Layers,
  LayoutDashboard,
  MessagesSquare,
  Mic,
  MousePointerClick,
  PhoneCall,
  Receipt,
  Rocket,
  ScanText,
  Server,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Store,
  Target,
  TrendingUp,
  UsersRound,
  Workflow,
  Gauge,
  Link2,
  MapPin,
  Search,
  SearchCheck,
  PenTool,
  Users,
  Route,
  Palette,
  type LucideIcon,
} from "lucide-react";

type Item = { t: string; d: string };
type IconItem = Item & { i: LucideIcon };

export type Service = {
  /** URL slug for the service's own page: /services/<slug>. */
  slug: string;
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
  /** One-line promise shown at the top of the service page. */
  tagline: string;
  /** "What it is": a few short paragraphs. */
  about: string[];
  /** "What's included". */
  includes: IconItem[];
  /** "How we do it": our step-by-step approach. */
  process: Item[];
  /** "What you get": outcomes for the client. */
  results: string[];
};

export const services: Service[] = [
  {
    slug: "web-design-development",
    n: "01",
    t: "Web Design & Development",
    d: "Custom websites and web apps, designed around your brand and built to perform.",
    tag: "Build",
    c: "bg-tile-orange/25",
    i: Code2,
    f: ["Custom design & branding", "Business & e-commerce sites", "Fast, SEO-ready builds"],
    tagline: "Custom websites designed around your brand, built to load fast, rank well and grow with you.",
    about: [
      "Your website is often the first place a customer meets your business. We design it around your brand and your customers, then build it to be fast, secure and easy for your team to update.",
      "From a company website or online store to a custom web app that runs part of your operations, one team handles the design and the code, from first sketch to launch and beyond.",
    ],
    includes: [
      { i: Brush, t: "Custom design", d: "Layouts, colours and type made for your brand, not a template." },
      { i: Building2, t: "Business websites", d: "Clear, credible sites that turn visitors into enquiries." },
      { i: ShoppingCart, t: "E-commerce stores", d: "Product catalogues, carts, payments and order management." },
      { i: AppWindow, t: "Custom web apps", d: "Portals, dashboards and tools built around how you work." },
    ],
    process: [
      { t: "Discover", d: "We learn your goals, customers and what the site must achieve." },
      { t: "Design", d: "Page layouts and visuals you review and approve before any build." },
      { t: "Build & test", d: "Developed in short cycles, tested on every phone and browser." },
      { t: "Launch & grow", d: "Go live safely, then measure, improve and maintain." },
    ],
    results: ["A site that looks like your brand", "More enquiries and sales", "Fast on every phone and laptop", "Easy for your team to update"],
  },
  {
    slug: "app-design-development",
    n: "02",
    t: "App Design & Development",
    d: "Android and iOS apps, from first sketch to the app stores.",
    tag: "Build",
    c: "bg-tile-green/35",
    i: Smartphone,
    f: ["UX research & prototypes", "Android & iOS apps", "App store publishing"],
    tagline: "Mobile apps people understand at first tap, built to run smoothly on Android and iOS.",
    about: [
      "Great apps feel obvious. We design around how your users actually think, and you can click through the app as a prototype before development starts.",
      "Then we build it for Android and iOS, publish it to the app stores and keep it updated after launch.",
    ],
    includes: [
      { i: MousePointerClick, t: "Research & prototypes", d: "Test the app on your phone before it is built." },
      { i: Smartphone, t: "Android & iOS apps", d: "Built for both platforms, often from one codebase." },
      { i: CreditCard, t: "Logins & payments", d: "Accounts, in-app payments and notifications." },
      { i: Store, t: "Store publishing", d: "We prepare and submit to Google Play and the App Store." },
    ],
    process: [
      { t: "Research", d: "Talk to users and map each journey through the app." },
      { t: "Prototype", d: "Interactive designs you can try and test with real people." },
      { t: "Build in sprints", d: "Working versions every couple of weeks for you to try." },
      { t: "Launch & support", d: "Publish to the stores, monitor and ship updates." },
    ],
    results: ["An app users enjoy", "Fewer costly changes during build", "Live on both app stores", "Ongoing updates and support"],
  },
  {
    slug: "saas-development",
    n: "03",
    t: "SaaS Development",
    d: "Subscription software products, from MVP to scale.",
    tag: "Build",
    c: "bg-tile-teal/35",
    i: Layers,
    f: ["MVP in weeks", "Subscriptions & billing", "Multi-tenant & secure"],
    tagline: "Turn your idea into a software product customers subscribe to.",
    about: [
      "SaaS (Software as a Service) is software your customers use online and pay for by subscription: no installation, always up to date.",
      "We help founders and businesses launch a focused first version (MVP) quickly, then grow it into a secure, reliable product that serves many customers at once.",
    ],
    includes: [
      { i: Rocket, t: "MVP development", d: "The smallest product that proves your idea with real users." },
      { i: Receipt, t: "Subscriptions & billing", d: "Plans, free trials, invoices and payments built in." },
      { i: UsersRound, t: "Accounts & teams", d: "Sign-up, logins, roles and separate data for each customer." },
      { i: LayoutDashboard, t: "Admin & analytics", d: "See users, usage and revenue at a glance." },
    ],
    process: [
      { t: "Validate", d: "Define the problem, the customer and the must-have features." },
      { t: "Build the MVP", d: "Launch a focused first version in weeks, not months." },
      { t: "Learn", d: "Watch how customers use it and gather feedback." },
      { t: "Scale", d: "Add features, harden security and grow capacity as you grow." },
    ],
    results: ["A product live and earning sooner", "Recurring revenue from subscriptions", "Secure data for every customer", "A platform ready to grow"],
  },
  {
    slug: "ai-agents-automations",
    n: "04",
    t: "AI Agents & Automations",
    d: "AI assistants and workflows that handle repetitive work for you.",
    tag: "AI",
    c: "bg-tile-violet/35",
    i: Bot,
    f: ["Custom AI assistants", "Workflow automation", "Connects to your tools"],
    tagline: "Let AI handle the repetitive work, so your team can focus on what matters.",
    about: [
      "An AI agent is a digital assistant that can read, write and take actions: answer customer questions, sort emails, update records or prepare reports.",
      "Automations connect the tools you already use so work flows between them on its own. Together they save hours every week and cut down on manual mistakes.",
    ],
    includes: [
      { i: MessagesSquare, t: "Custom AI assistants", d: "Chat assistants trained on your business, for customers or staff." },
      { i: Workflow, t: "Workflow automation", d: "Leads, invoices, emails and approvals handled end to end." },
      { i: FileText, t: "Document processing", d: "Pull data from forms, PDFs and emails automatically." },
      { i: Blocks, t: "Tool integrations", d: "Works with your email, CRM, sheets, WhatsApp and more." },
    ],
    process: [
      { t: "Find the time-wasters", d: "Map your daily tasks and pick the best ones to automate." },
      { t: "Design the agent", d: "Decide what it does, what it can access and when a human steps in." },
      { t: "Build & connect", d: "Build it, connect your tools and test it on real examples." },
      { t: "Monitor & improve", d: "Track results, review its work and keep making it smarter." },
    ],
    results: ["Hours of manual work saved each week", "Faster replies to customers", "Fewer errors in routine tasks", "People always in control"],
  },
  {
    slug: "ai-ml-solutions",
    n: "05",
    t: "AI / ML Solutions",
    d: "Machine learning that predicts, recommends and finds patterns.",
    tag: "AI",
    c: "bg-tile-pink/35",
    i: BrainCircuit,
    f: ["Prediction & forecasting", "Recommendations", "Custom AI models"],
    tagline: "Use your data to predict what comes next and make smarter decisions.",
    about: [
      "Machine learning (ML) finds patterns in your data and uses them to make predictions: which customers might leave, how much stock you'll need, which product someone will want next.",
      "We build practical AI and ML solutions around a clear business goal, and put them to work inside the tools and apps your team already uses.",
    ],
    includes: [
      { i: TrendingUp, t: "Forecasting", d: "Predict sales, demand and stock levels." },
      { i: Sparkles, t: "Recommendations", d: "Suggest the right product or content to each customer." },
      { i: ScanText, t: "Image & text AI", d: "Read documents, classify images, understand feedback." },
      { i: ShieldAlert, t: "Risk & fraud alerts", d: "Spot unusual activity before it becomes a problem." },
    ],
    process: [
      { t: "Define the goal", d: "Agree the business question and how success is measured." },
      { t: "Prepare the data", d: "Collect, clean and organise the data the model learns from." },
      { t: "Train & test", d: "Build models and prove their accuracy on real cases." },
      { t: "Deploy & monitor", d: "Put it to work in your systems and keep it accurate over time." },
    ],
    results: ["Decisions backed by data", "Less waste, better planning", "Personal experiences for customers", "Measurable business impact"],
  },
  {
    slug: "data-analytics",
    n: "06",
    t: "Data Analytics",
    d: "Dashboards and insights that turn data into decisions.",
    tag: "Insight",
    c: "bg-tile-blue/40",
    i: BarChart3,
    f: ["Live dashboards", "Reports & forecasting", "Data pipelines"],
    tagline: "See what's really happening in your business, in one clear view.",
    about: [
      "Most businesses have data spread across spreadsheets, apps and systems. We bring it together and turn it into clear dashboards and reports anyone on your team can read.",
      "Instead of guessing, you see sales, customers and operations at a glance and spot trends early.",
    ],
    includes: [
      { i: LayoutDashboard, t: "Live dashboards", d: "Key numbers updated automatically, on any device." },
      { i: FileChartColumn, t: "Reports & forecasting", d: "Regular reports and projections of what's ahead." },
      { i: Database, t: "Data pipelines", d: "Data pulled from all your sources into one place." },
      { i: Target, t: "KPI tracking", d: "The few numbers that matter, tracked against targets." },
    ],
    process: [
      { t: "Ask the questions", d: "What decisions do you need to make, and with what numbers?" },
      { t: "Connect the data", d: "Bring your sources together and clean them up." },
      { t: "Visualise", d: "Build dashboards and reports that are easy to read." },
      { t: "Act & refine", d: "Use the insights, then add new views as needs change." },
    ],
    results: ["One trusted source of numbers", "Time saved on manual reports", "Problems spotted early", "Confident, faster decisions"],
  },
  {
    slug: "server-maintenance",
    n: "07",
    t: "Server Maintenance",
    d: "Monitoring, updates and uptime — so you can sleep easy.",
    tag: "Run",
    c: "bg-tile-yellow/40",
    i: Server,
    f: ["24/7 monitoring", "Backups & security", "Cloud setup & scaling"],
    tagline: "Your websites, apps and servers kept fast, safe and online.",
    about: [
      "Downtime costs customers and trust. We look after your servers and cloud setup so everything stays online, secure and up to date.",
      "We watch your systems around the clock and fix issues, often before you would ever notice them.",
    ],
    includes: [
      { i: Activity, t: "24/7 monitoring", d: "Alerts the moment something slows down or breaks." },
      { i: DatabaseBackup, t: "Backups", d: "Regular, tested backups so nothing is ever lost." },
      { i: ShieldCheck, t: "Security & updates", d: "Patches, firewalls and SSL kept current." },
      { i: Cloud, t: "Cloud setup & scaling", d: "The right hosting that grows with your traffic." },
    ],
    process: [
      { t: "Audit", d: "Review your current servers, risks and costs." },
      { t: "Secure & stabilise", d: "Fix weak spots, set up backups and monitoring." },
      { t: "Maintain", d: "Ongoing updates, checks and performance tuning." },
      { t: "Report", d: "Clear monthly reports on uptime and what we did." },
    ],
    results: ["99.9% uptime", "Data safely backed up", "Fewer security risks", "Peace of mind"],
  },
  {
    slug: "ai-voice-agent",
    n: "08",
    t: "AI Voice Agent",
    d: "An AI voice assistant that answers, qualifies and books — day and night.",
    tag: "AI",
    c: "bg-tile-violet/25",
    i: Mic,
    f: ["Answers calls 24/7", "Books appointments & leads", "Speaks multiple languages", "Hands off to your team"],
    tagline: "A natural-sounding voice assistant that never misses a call.",
    about: [
      "Our AI Voice Agent answers your business phone like a trained receptionist: it understands callers, answers questions, books appointments and captures leads.",
      "It speaks English, Hindi, Telugu and more, works 24/7, and hands the call to your team whenever a person is needed.",
    ],
    includes: [
      { i: PhoneCall, t: "24/7 call answering", d: "Every call picked up within one ring, no hold music." },
      { i: CalendarCheck, t: "Bookings & leads", d: "Appointments and caller details sent straight to you." },
      { i: Languages, t: "Many languages", d: "Switches language mid-call to match the caller." },
      { i: Headset, t: "Human handover", d: "Transfers to your team for anything sensitive or complex." },
    ],
    process: [
      { t: "Learn your business", d: "Your services, prices, hours and common questions." },
      { t: "Design the voice", d: "Choose the voice, tone and how calls should flow." },
      { t: "Connect", d: "Link your phone number, calendar and CRM." },
      { t: "Go live & tune", d: "Review real calls and keep improving the answers." },
    ],
    results: ["No more missed calls", "More bookings, even after hours", "Lower reception costs", "Happier callers"],
  },
  {
    slug: "seo-optimization",
    n: "09",
    t: "SEO Optimization",
    d: "Get found on Google: rank higher, get more visitors and turn them into customers.",
    tag: "Grow",
    c: "bg-tile-teal/25",
    i: SearchCheck,
    f: ["Keyword research & strategy", "On-page & technical SEO", "Local SEO & Google Business"],
    tagline: "Show up on Google when customers search for what you offer, and turn that traffic into business.",
    about: [
      "SEO (search engine optimisation) helps your website appear higher in Google when people search for your products or services, so you get steady visitors without paying for every click.",
      "We fix what holds your site back, write and tune pages around what your customers actually search for, and grow your local presence in places like Google Maps, then report the results every month.",
    ],
    includes: [
      { i: Search, t: "Keyword research", d: "Find the searches your customers make, and which ones you can win." },
      { i: Gauge, t: "On-page & technical SEO", d: "Faster pages, clean structure, titles and content Google understands." },
      { i: MapPin, t: "Local SEO", d: "Google Business Profile and Maps, so nearby customers find you first." },
      { i: Link2, t: "Content & backlinks", d: "Helpful content and trusted links that build your site's authority." },
    ],
    process: [
      { t: "Audit", d: "Check your site, rankings and competitors to find quick wins." },
      { t: "Plan", d: "Pick target keywords and the pages that should rank for them." },
      { t: "Optimise", d: "Fix technical issues, improve pages and publish new content." },
      { t: "Report & grow", d: "Monthly reports on rankings, traffic and leads, then the next steps." },
    ],
    results: ["Higher Google rankings", "More visitors without paying per click", "More calls and enquiries", "Clear monthly reports"],
  },
  {
    slug: "ui-ux-design",
    n: "10",
    t: "UI/UX Design",
    d: "Interfaces that look great and feel effortless, designed around real users.",
    tag: "Design",
    c: "bg-tile-pink/30",
    i: PenTool,
    f: ["UX research & user flows", "Wireframes & prototypes", "UI design & design systems"],
    tagline: "Design that's easy to use and good to look at, so people stay, understand and act.",
    about: [
      "UX (user experience) is how easy and pleasant your website or app is to use; UI (user interface) is how it looks. Good UI/UX means fewer confused users, fewer drop-offs and more sign-ups or sales.",
      "We research how your users think, map the simplest path through every task, then design clean, on-brand screens and test them with real people before anything is built.",
    ],
    includes: [
      { i: Users, t: "UX research & audits", d: "Interviews, analytics and reviews of what confuses users today." },
      { i: Route, t: "User flows & wireframes", d: "The shortest, clearest path through every task, sketched simply." },
      { i: Palette, t: "UI design", d: "Polished, on-brand screens for web and mobile, in light and dark." },
      { i: MousePointerClick, t: "Prototypes & testing", d: "Clickable prototypes tested with real users before development." },
    ],
    process: [
      { t: "Research", d: "Learn your users, goals and what's not working today." },
      { t: "Define flows", d: "Map journeys and wireframe the key screens." },
      { t: "Design", d: "Visual design and a reusable design system." },
      { t: "Test & hand over", d: "Test with users, refine, then hand over ready-to-build designs." },
    ],
    results: ["Easier, more enjoyable products", "Higher sign-ups and sales", "Fewer support questions", "Designs developers can build fast"],
  },
];

// Older page addresses that now point at a merged service.
const aliases: Record<string, string> = {
  "web-development": "web-design-development",
  "web-design": "web-design-development",
  "app-design": "app-design-development",
  "app-development": "app-design-development",
};

export function getService(slug: string) {
  const target = aliases[slug] ?? slug;
  return services.find((s) => s.slug === target);
}

/** The featured service that gets its own spotlight section. */
export const voiceAgent = services.find((s) => s.slug === "ai-voice-agent");
