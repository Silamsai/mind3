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
  Component,
  Cpu,
  CreditCard,
  Database,
  DatabaseBackup,
  FileChartColumn,
  FileText,
  Gauge,
  Headset,
  Languages,
  Layers,
  LayoutDashboard,
  LayoutTemplate,
  MessagesSquare,
  Mic,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  PhoneCall,
  Plug,
  Receipt,
  Rocket,
  Route,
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
  Users,
  UsersRound,
  Workflow,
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
    slug: "web-development",
    n: "01",
    t: "Web Development",
    d: "Fast, secure websites and web apps built to scale with you.",
    tag: "Build",
    c: "bg-tile-orange text-accent-foreground",
    i: Code2,
    f: ["Business & e-commerce sites", "Custom web apps", "SEO-ready & fast"],
    tagline: "Websites and web apps that load fast, rank well and grow with your business.",
    about: [
      "Your website is often the first place a customer meets your business. We build sites and web applications that are fast, secure and easy for your team to update.",
      "From a company website or online store to a custom web app that runs part of your operations, we take it from idea to launch and keep improving it after.",
    ],
    includes: [
      { i: Building2, t: "Business websites", d: "Clear, credible sites that turn visitors into enquiries." },
      { i: ShoppingCart, t: "E-commerce stores", d: "Product catalogues, carts, payments and order management." },
      { i: AppWindow, t: "Custom web apps", d: "Portals, dashboards and tools built around how you work." },
      { i: Gauge, t: "Speed & SEO", d: "Fast pages and solid foundations so customers can find you." },
    ],
    process: [
      { t: "Discover", d: "We learn your goals, customers and what the site must achieve." },
      { t: "Plan & design", d: "Site map, page layouts and visuals agreed before any build." },
      { t: "Build & test", d: "Developed in short cycles you can review, tested on every device." },
      { t: "Launch & grow", d: "Go live safely, then measure, improve and maintain." },
    ],
    results: ["A site you are proud to share", "More enquiries and sales", "Fast on every phone and laptop", "Easy for your team to update"],
  },
  {
    slug: "web-design",
    n: "02",
    t: "Web Design",
    d: "Bold, modern interfaces that make your brand unforgettable.",
    tag: "Design",
    c: "bg-tile-pink",
    i: Palette,
    f: ["Brand-led UI", "Responsive layouts", "Landing pages"],
    tagline: "Design that looks like your brand and guides visitors to act.",
    about: [
      "Good design is more than looking nice: it makes your message clear and your next step obvious. We design websites and landing pages that feel unmistakably yours.",
      "Every layout is designed for phones, tablets and desktops, so your brand looks sharp wherever people find you.",
    ],
    includes: [
      { i: Brush, t: "Brand-led UI", d: "Colours, type and imagery that match who you are." },
      { i: MonitorSmartphone, t: "Responsive layouts", d: "Pages that adapt cleanly to every screen size." },
      { i: LayoutTemplate, t: "Landing pages", d: "Focused pages built to convert a campaign's traffic." },
      { i: Component, t: "Design systems", d: "Reusable components so every new page stays consistent." },
    ],
    process: [
      { t: "Understand", d: "Your brand, audience and the action you want visitors to take." },
      { t: "Wireframe", d: "Simple page structures to agree content and flow." },
      { t: "Visual design", d: "Polished, on-brand screens for phone and desktop." },
      { t: "Handover", d: "Ready-to-build designs, or we build them for you." },
    ],
    results: ["A memorable, consistent brand", "Clear paths to contact or buy", "Looks great on every device", "Faster future pages"],
  },
  {
    slug: "app-design",
    n: "03",
    t: "App Design",
    d: "Intuitive mobile experiences, designed around real users.",
    tag: "Design",
    c: "bg-tile-green",
    i: Smartphone,
    f: ["UX research", "Clickable prototypes", "Design systems"],
    tagline: "Mobile app experiences people understand at first tap.",
    about: [
      "Great apps feel obvious. We design mobile experiences around how your users actually think and behave, so they get things done without a manual.",
      "You see and click through the app as a prototype before development starts, which saves time and money later.",
    ],
    includes: [
      { i: Users, t: "User research", d: "Interviews and testing to learn what users really need." },
      { i: Route, t: "User flows", d: "The shortest, clearest path through every task." },
      { i: MousePointerClick, t: "Clickable prototypes", d: "Try the app on your phone before it is built." },
      { i: Component, t: "Design systems", d: "Consistent screens, components and icons." },
    ],
    process: [
      { t: "Research", d: "Talk to users and study the problem the app solves." },
      { t: "Map flows", d: "Sketch each journey from opening the app to done." },
      { t: "Prototype", d: "Interactive designs you can test with real people." },
      { t: "Refine", d: "Improve from feedback, then hand over for development." },
    ],
    results: ["An app users enjoy", "Fewer costly changes during build", "Validated ideas before investment", "A clear design to build from"],
  },
  {
    slug: "app-development",
    n: "04",
    t: "App Development",
    d: "Native and cross-platform apps for Android and iOS.",
    tag: "Build",
    c: "bg-tile-yellow",
    i: Cpu,
    f: ["Android & iOS", "Cross-platform apps", "Store publishing"],
    tagline: "Reliable Android and iOS apps, from first build to the app stores.",
    about: [
      "We turn your app idea or design into a working product on Android and iOS: fast, stable and ready for real customers.",
      "We handle the whole journey, including app store publishing and updates after launch.",
    ],
    includes: [
      { i: Smartphone, t: "Android & iOS apps", d: "Built for both platforms, often from one codebase." },
      { i: CreditCard, t: "Logins & payments", d: "Accounts, in-app payments and notifications." },
      { i: Plug, t: "Connected to your systems", d: "Works with your website, CRM or existing data." },
      { i: Store, t: "Store publishing", d: "We prepare and submit to Google Play and the App Store." },
    ],
    process: [
      { t: "Scope", d: "Agree features for the first release and what comes later." },
      { t: "Build in sprints", d: "Working versions every couple of weeks for you to try." },
      { t: "Test", d: "Checked on real devices for speed, crashes and usability." },
      { t: "Launch & support", d: "Publish to the stores, monitor and ship updates." },
    ],
    results: ["Your app live on both stores", "Steady, predictable progress", "A stable, fast experience", "Ongoing updates and support"],
  },
  {
    slug: "saas-development",
    n: "05",
    t: "SaaS Development",
    d: "Subscription software products, from MVP to scale.",
    tag: "Build",
    c: "bg-tile-teal",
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
    n: "06",
    t: "AI Agents & Automations",
    d: "AI assistants and workflows that handle repetitive work for you.",
    tag: "AI",
    c: "bg-tile-violet",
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
    n: "07",
    t: "AI / ML Solutions",
    d: "Machine learning that predicts, recommends and finds patterns.",
    tag: "AI",
    c: "bg-tile-pink",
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
    n: "08",
    t: "Data Analytics",
    d: "Dashboards and insights that turn data into decisions.",
    tag: "Insight",
    c: "bg-tile-blue",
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
    n: "09",
    t: "Server Maintenance",
    d: "Monitoring, updates and uptime — so you can sleep easy.",
    tag: "Run",
    c: "bg-tile-teal",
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
    n: "10",
    t: "AI Voice Agent",
    d: "An AI voice assistant that answers, qualifies and books — day and night.",
    tag: "AI",
    c: "bg-tile-violet",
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
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

/** The featured service that gets its own spotlight section. */
export const voiceAgent = services.find((s) => s.slug === "ai-voice-agent");
