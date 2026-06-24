import {
  QrCode,
  Split,
  Bell,
  CreditCard,
  BarChart3,
  Heart,
  type LucideIcon,
} from "lucide-react";

export const SITE = {
  name: "PayOn",
  legalName: "Deeva PayOn Global Pvt. Ltd.",
  tagline: "Where restaurant tables stop being furniture and start behaving like live social hubs.",
  mission:
    "Turning dining chaos into a beautifully orchestrated theatre of taste, timing, money, and human connection.",
  email: "hello@payon.app",
  phone: "+971 4 000 0000",
  address: "Dubai Internet City, Dubai, United Arab Emirates",
  offices: ["Dubai", "Istanbul", "Jaipur"],
  url: "https://payon.app",
} as const;

export type NavLink = { label: string; href: string };

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

export type Feature = {
  slug: string;
  name: string;
  icon: LucideIcon;
  short: string;
  blurb: string;
  visual: "scan" | "split" | "bell" | "currency" | "chart" | "loyalty";
};

/** The six core features — drive the homepage showcase (§6.4) and the /features hub. */
export const FEATURES: Feature[] = [
  {
    slug: "qr-ordering",
    name: "QR-Based Ordering",
    icon: QrCode,
    short: "Scan any table's QR, browse the menu, order instantly. No app, no waiting.",
    blurb:
      "Diners scan the QR on their table, browse a live menu with photos, allergens and nutrition, and order in under 30 seconds — straight to your kitchen.",
    visual: "scan",
  },
  {
    slug: "bill-splitting",
    name: "Smart Bill Splitting",
    icon: Split,
    short: "Split equally or by dish. Everyone pays their own share from their own phone.",
    blurb:
      "No more napkin math. Split a check equally or item-by-item — split 12 ways if you like — and every guest pays their own portion from their own phone.",
    visual: "split",
  },
  {
    slug: "table-management",
    name: "Waiter Requests & Tables",
    icon: Bell,
    short: "Call your waiter or ask for the bill with one tap — real-time alerts to staff.",
    blurb:
      "Guests call a waiter or request the bill with one tap. Staff see a live floor view of every table, so service lands the moment it's needed.",
    visual: "bell",
  },
  {
    slug: "payments",
    name: "Multi-Currency Payments",
    icon: CreditCard,
    short: "Cards, wallets, Apple Pay, Google Pay — 12+ currencies for international diners.",
    blurb:
      "Tokenized cards, 3D Secure, Apple Pay and Google Pay across 12+ currencies and regional gateways like PayTabs, Telr and Iyzico — built for hospitality, PCI-DSS-aligned.",
    visual: "currency",
  },
  {
    slug: "analytics",
    name: "Merchant Analytics",
    icon: BarChart3,
    short: "Real-time tables, daily revenue, top dishes, peak hours — your restaurant's nerve center.",
    blurb:
      "A real-time dashboard for table management, daily revenue, top dishes, peak hours and guest feedback — the nerve center of your floor.",
    visual: "chart",
  },
  {
    slug: "loyalty",
    name: "Loyalty & CRM",
    icon: Heart,
    short: "Reward repeat diners, run campaigns, track lifetime value.",
    blurb:
      "Reward your regulars, run targeted campaigns, and track lifetime value with built-in loyalty and CRM — turning one-time guests into a community.",
    visual: "loyalty",
  },
];

export type HowStep = { title: string; body: string };

export const HOW_IT_WORKS: HowStep[] = [
  {
    title: "Set up in minutes",
    body: "Add your menu, print a QR for every table, and you're live. No new hardware required — though QR stands and terminals are available.",
  },
  {
    title: "Guests scan & order",
    body: "Diners scan, browse, order, split the bill and pay — all from their own phone, in their own language and currency.",
  },
  {
    title: "You run the floor",
    body: "Orders route to your kitchen and POS in real time. Payments settle automatically and analytics update live.",
  },
];

export type ValueProp = { title: string; stat: string; body: string };

export const RESTAURANT_VALUE: ValueProp[] = [
  {
    title: "Increase Revenue",
    stat: "20%+",
    body: "Digital upsells and faster table turns mean over 20% more per table for our merchants.",
  },
  {
    title: "Reduce Labor Costs",
    stat: "Fewer servers",
    body: "Staff stop taking orders and focus on hospitality. Fewer servers cover more covers.",
  },
  {
    title: "Data-Driven Decisions",
    stat: "Real-time",
    body: "Know your busiest hours, top dishes and most loyal guests — and act on it the same day.",
  },
];

export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  city: string;
  rating: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Table turns are up and my floor staff finally spend time with guests instead of running checks. PayOn paid for itself in the first month.",
    name: "Layla Haddad",
    role: "Owner, Marsa Kitchen",
    city: "Dubai",
    rating: 5,
  },
  {
    quote:
      "Splitting the bill used to be the worst part of a big table. Now it's a non-event — everyone pays from their phone and they're out the door happy.",
    name: "Emre Demir",
    role: "GM, Bosphorus Mezze",
    city: "Istanbul",
    rating: 5,
  },
  {
    quote:
      "The analytics changed how we plan. We reworked our menu around the dishes and hours the dashboard surfaced and lifted average check noticeably.",
    name: "Ananya Rao",
    role: "Founder, Saffron & Co.",
    city: "Mumbai",
    rating: 5,
  },
  {
    quote:
      "International guests love paying in their own currency with Apple Pay. Zero app downloads, zero friction — they just scan and go.",
    name: "Karim Nasser",
    role: "F&B Director, The Pearl Hotel",
    city: "Dubai",
    rating: 5,
  },
];

export type PlanFeature = string;
export type Plan = {
  name: string;
  priceMonthly: number | null;
  priceAnnual: number | null;
  blurb: string;
  features: PlanFeature[];
  cta: string;
  highlight?: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Starter",
    priceMonthly: 49,
    priceAnnual: 39,
    blurb: "Everything a single venue needs to go QR-first.",
    features: [
      "Up to 20 tables",
      "QR ordering + bill splitting",
      "Basic sales analytics",
      "Card, Apple Pay & Google Pay",
      "Email support",
    ],
    cta: "Get Started",
  },
  {
    name: "Pro",
    priceMonthly: 129,
    priceAnnual: 103,
    blurb: "For growing venues and small groups that want the full platform.",
    features: [
      "Unlimited tables",
      "Full analytics + CRM",
      "Loyalty programs & campaigns",
      "Multi-location management",
      "Multi-currency & regional gateways",
      "Priority support",
    ],
    cta: "Get Started",
    highlight: true,
  },
  {
    name: "Enterprise",
    priceMonthly: null,
    priceAnnual: null,
    blurb: "For chains and hotel groups with bespoke needs.",
    features: [
      "Everything in Pro",
      "Custom POS / PMS integration",
      "Dedicated account manager",
      "SLA guarantees",
      "API access & webhooks",
      "White-labeling",
    ],
    cta: "Contact Sales",
  },
];

export type IntegrationGroup = { category: string; items: string[] };

export const INTEGRATIONS: IntegrationGroup[] = [
  { category: "Payments", items: ["Visa", "Mastercard", "Apple Pay", "Google Pay", "PayTabs", "Telr", "Iyzico"] },
  { category: "Point of Sale", items: ["Oracle Micros", "Lightspeed", "Square"] },
  { category: "Cloud & Infra", items: ["AWS", "Google Cloud"] },
];

export type Faq = { q: string; a: string };

export const FAQS: Faq[] = [
  {
    q: "How long does setup take?",
    a: "Most venues are live the same day. Add your menu, generate a QR for each table, and start taking orders — no engineering required.",
  },
  {
    q: "Do diners need to download an app?",
    a: "Never. PayOn runs entirely in the phone's browser. Guests scan the table QR and order — no download, no account required.",
  },
  {
    q: "What hardware do I need?",
    a: "None to get started — any printed QR works. Optional QR stands and card terminals are available as a one-time setup if you want them.",
  },
  {
    q: "How secure are payments?",
    a: "Payments are PCI-DSS-aligned with tokenized cards and 3D Secure checkout, processed through trusted regional and global gateways. Card details never touch your systems.",
  },
  {
    q: "What does it cost?",
    a: "A monthly platform subscription plus a small per-transaction fee. Annual billing saves roughly 20%. Hardware and premium add-ons are optional. See Pricing for plan details.",
  },
  {
    q: "Do you support multiple languages and currencies?",
    a: "Yes. Menus render in multiple languages and guests can pay in 12+ currencies — ideal for international and tourist-heavy venues.",
  },
  {
    q: "What happens if the internet drops?",
    a: "Orders are queued and reconciled automatically once connectivity returns, and your staff floor view always reflects the latest synced state.",
  },
  {
    q: "Are there long contracts?",
    a: "No lock-in on Starter and Pro — billed monthly or annually, cancel anytime. Enterprise agreements are tailored with SLAs for chains and hotel groups.",
  },
];

export const HERO_STATS = [
  { value: "500+", label: "Restaurants" },
  { value: "50K+", label: "Orders / day" },
  { value: "12", label: "Currencies" },
  { value: "0", label: "App downloads" },
];

export const TRUST_BADGES = ["PCI-DSS Aligned", "256-bit Encryption", "3D Secure Checkout"];

export const SOCIAL_PROOF_LOGOS = [
  "Marsa Kitchen",
  "Bosphorus Mezze",
  "Saffron & Co.",
  "The Pearl Hotel",
  "Cedar & Co.",
  "Olive Tree",
  "Spice Route",
  "Harbour Grill",
];

export type FeatureDetail = {
  hero: string;
  steps: HowStep[];
  benefits: ValueProp[];
};

/** Per-feature content for the sub-pages (§7) — specific, not a reused template. */
export const FEATURE_DETAILS: Record<string, FeatureDetail> = {
  "qr-ordering": {
    hero: "A guest sits down, scans the QR on the table, and the full menu is in their hands — photos, allergens, nutrition, in their language. They order in under 30 seconds.",
    steps: [
      { title: "Scan the table QR", body: "No app, no account. The menu opens straight in the phone's browser, branded as your venue." },
      { title: "Browse & customize", body: "Live menu with photos, modifiers, allergen and nutrition info, in multiple languages and currencies." },
      { title: "Order routes instantly", body: "The order lands in your kitchen and POS in real time — no ticket lost, no order misheard." },
    ],
    benefits: [
      { title: "Faster ordering", stat: "<30s", body: "Guests order the moment they're ready instead of waiting to flag a server." },
      { title: "Higher average check", stat: "Upsell", body: "Photos and smart suggestions drive add-ons that paper menus never could." },
      { title: "Fewer errors", stat: "0 misheard", body: "Orders go from phone to kitchen verbatim — no transcription mistakes." },
    ],
  },
  "bill-splitting": {
    hero: "The slowest moment of any dinner is the check. PayOn lets a table split equally or by dish, with every guest paying their own share from their own phone — no math, no waiting.",
    steps: [
      { title: "Tap 'Split the bill'", body: "Any guest at the table can start the split from their phone at any time." },
      { title: "Choose how", body: "Split equally across the table, or assign individual dishes to whoever ordered them." },
      { title: "Everyone pays their share", body: "Each guest pays their portion from their own phone — split 12 ways without a single calculation." },
    ],
    benefits: [
      { title: "Faster turns", stat: "Minutes saved", body: "The check stops being a 10-minute bottleneck at the end of service." },
      { title: "No awkwardness", stat: "Fair", body: "Everyone pays exactly what they owe, automatically." },
      { title: "Fewer server trips", stat: "1 → 0", body: "Staff stop shuttling cards back and forth to the terminal." },
    ],
  },
  "table-management": {
    hero: "Guests call a waiter or request the bill with one tap. Your staff see a live floor view of every table, so service lands exactly when it's needed.",
    steps: [
      { title: "Guest taps for service", body: "Call a waiter, ask for water, or request the bill — one tap from the table." },
      { title: "Staff get a real-time alert", body: "Requests appear instantly on the floor view, tied to the exact table." },
      { title: "Service lands on time", body: "No more scanning the room for raised hands — your team is always one step ahead." },
    ],
    benefits: [
      { title: "Live floor view", stat: "Real-time", body: "Every table's status — ordering, waiting, paid — at a glance." },
      { title: "Happier guests", stat: "On cue", body: "Attentive service without hovering. Guests ask, staff respond." },
      { title: "Smarter staffing", stat: "Coverage", body: "Fewer servers cover more tables when requests come to them." },
    ],
  },
  payments: {
    hero: "Tokenized cards, 3D Secure, Apple Pay and Google Pay across 12+ currencies and regional gateways like PayTabs, Telr and Iyzico — PCI-DSS-aligned and built for hospitality.",
    steps: [
      { title: "Pick a method", body: "Card, Apple Pay, Google Pay or a regional wallet — whatever the guest prefers." },
      { title: "Pay securely", body: "Tokenized, 3D Secure checkout. Card details never touch your systems." },
      { title: "Settle automatically", body: "Aggregated payouts with transparent fees and a full transaction log." },
    ],
    benefits: [
      { title: "Multi-currency", stat: "12+", body: "International diners pay in their own currency, frictionlessly." },
      { title: "Bank-grade security", stat: "PCI-DSS", body: "Tokenization and 3D Secure on every transaction." },
      { title: "Clean reconciliation", stat: "Transparent", body: "Aggregated settlements and fee transparency, end to end." },
    ],
  },
  analytics: {
    hero: "A real-time dashboard for table management, daily revenue, top dishes, peak hours and guest feedback — the nerve center of your floor.",
    steps: [
      { title: "Data flows in live", body: "Every order, payment and table update feeds the dashboard in real time." },
      { title: "Spot the patterns", body: "Top dishes, peak hours, slow tables, average check — surfaced automatically." },
      { title: "Act the same day", body: "Rework the menu, restaff the rush, retarget your regulars — with evidence." },
    ],
    benefits: [
      { title: "Real-time revenue", stat: "Live", body: "Watch the day's numbers build, table by table." },
      { title: "Menu intelligence", stat: "Top dishes", body: "Know exactly what sells, when, and what to promote." },
      { title: "Peak-hour planning", stat: "Staffing", body: "Schedule around your real demand curve, not a guess." },
    ],
  },
  loyalty: {
    hero: "Reward your regulars, run targeted campaigns and track lifetime value with built-in loyalty and CRM — turning one-time guests into a community.",
    steps: [
      { title: "Guests earn automatically", body: "Points accrue on every order paid through PayOn — no separate card or app." },
      { title: "Run campaigns", body: "Target lapsed guests, promote slow nights, or reward big spenders." },
      { title: "Track lifetime value", body: "See who your most valuable regulars are and keep them coming back." },
    ],
    benefits: [
      { title: "Repeat visits", stat: "Retention", body: "Reward loyalty automatically and bring guests back more often." },
      { title: "Targeted campaigns", stat: "CRM", body: "Reach the right guests with the right offer at the right time." },
      { title: "Know your VIPs", stat: "LTV", body: "Track lifetime value and treat your best guests like it." },
    ],
  },
};

export type BlogPost = { slug: string; title: string; excerpt: string; category: string; readTime: string };

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "qr-ordering-table-turns",
    title: "How QR ordering quietly adds a table turn to every shift",
    excerpt:
      "The minutes lost waiting for menus, orders and checks add up. Here's the math on what QR-first service does to covers per night.",
    category: "Operations",
    readTime: "6 min read",
  },
  {
    slug: "bill-splitting-psychology",
    title: "The psychology of the split check — and why it kills your turn time",
    excerpt:
      "Group payments are the single slowest moment in a dinner service. We looked at why, and what changes when each guest pays from their phone.",
    category: "Guest Experience",
    readTime: "5 min read",
  },
  {
    slug: "payments-mena-hospitality",
    title: "Payments in MENA hospitality: wallets, currencies and trust",
    excerpt:
      "From Apple Pay to regional gateways, the payment expectations of diners across the Middle East and Turkey are shifting fast. A field guide.",
    category: "Payments",
    readTime: "7 min read",
  },
];
