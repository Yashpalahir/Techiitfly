import { SITE } from "./site";

export type FeatureItem = { text: string; included: boolean };

export interface LaunchOfferConfig {
  enabled: boolean;
  package: "starter" | "business" | "premium";
  price: number;
  endsOn: string; // ISO date format "YYYY-MM-DD" e.g. "2026-10-31"
}

export interface Plan {
  id: "starter" | "business" | "premium" | string;
  name: string;
  for: string;
  price: string;
  priceNote: string;
  priceAmount: number;
  originalPrice?: string;
  advance: number;
  advanceFormatted: string;
  timeline: string;
  popular?: boolean;
  features: FeatureItem[];
  homeBullets?: string[];
  cta: string;
  waLabel: string;
  revisions: string;
  support: string;
  launchOfferNotice?: string;
  note?: string;
}

export interface AddonItem {
  label: string;
  price: string;
  note?: string;
}

export interface MeetPlanItem {
  id: "solo" | "pro" | "academy";
  name: string;
  monthly?: number;
  yearly?: number;
  custom?: boolean;
  maxStudents?: number;
  customFeatures: "paid" | "included";
  includedDevHoursPerMonth?: number;
  popular?: boolean;
}

export interface MeetOffersConfig {
  foundingPrice: { enabled: boolean; seats: number; seatsLeft: number };
  referral: { enabled: boolean; reward: string };
  moneyBack: { enabled: boolean; days: number };
  freeTrialDays: number;
  freeSetupCall: { enabled: boolean };
}

export interface MeetPricing {
  meetMonthly: number;
  priceText: string;
  cardPriceLine: string;
  freeTrialDays: number;
  meetUnlimitedClasses: boolean;
  bullets: string[];
  primaryCtaText: string;
  trialCtaText: string;
  customFeatureFrom: number | null;
  plans: {
    solo: MeetPlanItem;
    pro: MeetPlanItem;
    academy: MeetPlanItem;
  };
  offers: MeetOffersConfig;
}

export interface PricingConfig {
  launchOffer: LaunchOfferConfig;
  comparisonNote: string;
  addons: AddonItem[];
  meet: MeetPricing;
}

// ─── Central Pricing Configuration ───────────────────────────────────────────
export const PRICING_CONFIG: PricingConfig = {
  launchOffer: {
    enabled: false,
    package: "starter",
    price: 399,
    endsOn: "",
  },
  comparisonNote:
    "Prices in USD. Many agencies charge $2,000–$5,000 for a 5-page website — ours is live in 7 days, guaranteed.",
  addons: [
    { label: "Extra page", price: "$49" },
    {
      label: "Basic logo",
      price: "$79",
      note: "2 concepts, 1 revision, files for web and print",
    },
    {
      label: "Domain + hosting (1 year)",
      price: "$99",
    },
    {
      label: "Business email",
      price: "$25 / mailbox / year",
    },
    { label: "Maintenance", price: "$49 / month" },
    { label: "Express delivery", price: "+30%" },
    {
      label: "Content writing (standard page)",
      price: "$20 / standard page",
    },
    {
      label: "Content writing (home or landing page)",
      price: "$49 / page",
    },
    {
      label: "AI Search Setup (with a new website)",
      price: "$249",
    },
  ],
  meet: {
    meetMonthly: 999,
    priceText: "$15 / month per tutor",
    cardPriceLine: "$15/month per tutor",
    freeTrialDays: 0,
    meetUnlimitedClasses: false,
    bullets: [
      "Built-in compass, protractor, ruler and set-squares",
      "Video classes, screen sharing & live polls",
      "Local HD recording saved directly to your computer",
    ],
    primaryCtaText: "Book a free walkthrough",
    trialCtaText: "Start your free trial",
    customFeatureFrom: 149,
    plans: {
      solo: {
        id: "solo",
        name: "Solo Tutor",
        monthly: 15,
        yearly: 9990,
        maxStudents: 30,
        customFeatures: "paid",
      },
      pro: {
        id: "pro",
        name: "Pro Tutor",
        monthly: 29,
        yearly: 19990,
        maxStudents: 100,
        customFeatures: "paid",
        popular: true,
      },
      academy: {
        id: "academy",
        name: "Academy",
        custom: true,
        customFeatures: "included",
        includedDevHoursPerMonth: 10,
      },
    },
    offers: {
      foundingPrice: { enabled: false, seats: 50, seatsLeft: 50 },
      referral: { enabled: false, reward: "1 month free" },
      moneyBack: { enabled: false, days: 7 },
      freeTrialDays: 0,
      freeSetupCall: { enabled: true },
    },
  },
};

export const MEET_PLANS = PRICING_CONFIG.meet.plans;
export const MEET_OFFERS = PRICING_CONFIG.meet.offers;

/**
 * Returns true if launchOffer is enabled AND endsOn is a valid future date.
 * Never returns true without a valid end date in the future.
 */
export function isLaunchOfferActive(
  offer: LaunchOfferConfig = PRICING_CONFIG.launchOffer
): boolean {
  if (!offer.enabled || !offer.endsOn) return false;
  const endDate = new Date(offer.endsOn);
  if (isNaN(endDate.getTime())) return false;
  // End of day in local time
  endDate.setHours(23, 59, 59, 999);
  return Date.now() <= endDate.getTime();
}

/**
 * Returns dynamic website packages, reflecting launch offer if currently active.
 */
export function getWebPlans(): Plan[] {
  const launchActive = isLaunchOfferActive();
  const isStarterOffer = launchActive && PRICING_CONFIG.launchOffer.package === "starter";

  return [
    {
      id: "starter",
      name: "Starter",
      for: "A clean online presence for a new or small business.",
      price: isStarterOffer ? `$${PRICING_CONFIG.launchOffer.price.toLocaleString("en-US")}` : "$499",
      priceNote: "Starting at",
      priceAmount: isStarterOffer ? PRICING_CONFIG.launchOffer.price : 499,
      originalPrice: isStarterOffer ? "$499" : undefined,
      advance: isStarterOffer ? 5000 : 6500,
      advanceFormatted: isStarterOffer ? "$200" : "$250",
      timeline: "Live in 7 days",
      revisions: "1 round of design changes",
      support: "7 days free support",
      launchOfferNotice: isStarterOffer ? `Launch offer ends ${PRICING_CONFIG.launchOffer.endsOn}` : undefined,
      homeBullets: [
        "Up to 5 pages · Template-based design",
        "Mobile friendly & WhatsApp button",
        "Basic SEO setup & Google Maps",
        "1 round of design changes · 7 days free support",
      ],
      features: [
        { text: "Up to 5 pages", included: true },
        { text: "Template-based design", included: true },
        { text: "Mobile friendly", included: true },
        { text: "Contact form + WhatsApp button", included: true },
        { text: "Basic SEO setup", included: true },
        { text: "Google Maps", included: true },
        { text: "1 round of design changes", included: true },
        { text: "7 days free support", included: true },
      ],
      cta: "Get Starter",
      waLabel: "Website – Starter",
    },
    {
      id: "business",
      name: "Business",
      for: "For companies that want to look premium and rank on Google.",
      price: "$999",
      priceNote: "Starting at",
      priceAmount: 999,
      advance: 500,
      advanceFormatted: "$500",
      timeline: "Live in 7–10 days",
      popular: true,
      revisions: "2 rounds of design changes",
      support: "30 days free support",
      homeBullets: [
        "Up to 10 pages · Custom design",
        "Mobile friendly · Basic SEO setup",
        "Admin panel to edit content anytime",
        "Google Analytics + Maps · 30 days free support",
      ],
      features: [
        { text: "Up to 10 pages", included: true },
        { text: "Custom design", included: true },
        { text: "Mobile friendly", included: true },
        { text: "Basic SEO setup", included: true },
        { text: "Admin panel to edit content", included: true },
        { text: "Google Analytics + Maps", included: true },
        { text: "2 rounds of design changes", included: true },
        { text: "30 days free support", included: true },
      ],
      cta: "Get Business",
      waLabel: "Website – Business",
    },
    {
      id: "premium",
      name: "Premium",
      for: "E-commerce, booking or fully custom web platforms.",
      price: "$1,999",
      priceNote: "Starting at",
      priceAmount: 1999,
      advance: 1000,
      advanceFormatted: "$1,000",
      timeline: "Live in 14–21 days",
      popular: false,
      revisions: "2 rounds of design changes",
      support: "90 days free support",
      homeBullets: [
        "15+ pages or online store",
        "Custom design + animations & payments",
        "Advanced SEO & admin dashboard",
        "Speed + security hardening · 90 days support",
      ],
      features: [
        { text: "15+ pages or online store", included: true },
        { text: "Custom design + animations", included: true },
        { text: "Payment gateway / booking", included: true },
        { text: "Advanced SEO", included: true },
        { text: "Admin dashboard", included: true },
        { text: "Speed + security hardening", included: true },
        { text: "2 rounds of design changes", included: true },
        { text: "90 days free support", included: true },
      ],
      cta: "Get Premium",
      waLabel: "Website – Premium",
    },
  ];
}

export const WEB_PLANS: Plan[] = getWebPlans();

// ─── Mobile App Plans (Quote-first, showAppServices: false) ───────────────────
export const APP_PLANS: Plan[] = [
  {
    id: "app-mvp",
    name: "MVP",
    for: "Test your idea fast with core features only.",
    price: "$2,999",
    priceNote: "Starting at",
    priceAmount: 2999,
    advance: 1500,
    advanceFormatted: "Quote on request",
    timeline: "Ready in 4–6 weeks",
    revisions: "Included in scope",
    support: "15 days free support",
    homeBullets: [
      "Android or iOS (cross-platform)",
      "3–5 core features",
      "Login + basic backend",
      "Store publishing · 15 days free support",
    ],
    features: [
      { text: "Android or iOS (cross-platform)", included: true },
      { text: "3–5 core features", included: true },
      { text: "Login + basic backend", included: true },
      { text: "Store publishing", included: true },
      { text: "15 days free support", included: true },
    ],
    cta: "Get a quote",
    waLabel: "App – MVP",
  },
  {
    id: "app-standard",
    name: "Standard App",
    for: "One app for both platforms, ready for real customers.",
    price: "$7,999",
    priceNote: "Starting at",
    priceAmount: 7999,
    advance: 4000,
    advanceFormatted: "Quote on request",
    timeline: "Ready in 8–12 weeks",
    popular: true,
    revisions: "Included in scope",
    support: "60 days free support",
    homeBullets: [
      "Android + iOS cross-platform",
      "Login, payments, notifications",
      "Custom UI & admin panel",
      "Store publishing · 60 days free support",
    ],
    features: [
      { text: "Android + iOS", included: true },
      { text: "Login, payments, notifications", included: true },
      { text: "Custom UI", included: true },
      { text: "Admin panel", included: true },
      { text: "Store publishing", included: true },
      { text: "60 days free support", included: true },
    ],
    cta: "Get a quote",
    waLabel: "App – Standard",
  },
  {
    id: "app-advanced",
    name: "Advanced",
    for: "Complex apps with custom backend and cloud integrations.",
    price: "From $15,000",
    priceNote: "custom quote",
    priceAmount: 15000,
    advance: 7500,
    advanceFormatted: "Quote on request",
    timeline: "12+ weeks",
    revisions: "Custom scope",
    support: "90 days free support",
    homeBullets: [
      "Android + iOS + web dashboard",
      "Custom backend + APIs",
      "Integrations & analytics",
      "Scalable cloud setup · 90 days free support",
    ],
    features: [
      { text: "Android + iOS + web dashboard", included: true },
      { text: "Custom backend + APIs", included: true },
      { text: "Integrations", included: true },
      { text: "Analytics", included: true },
      { text: "Scalable cloud setup", included: true },
      { text: "90 days free support", included: true },
    ],
    cta: "Get a quote",
    waLabel: "App – Advanced",
  },
];

// ─── Managed IT Plans (Quote-first, showItServices: false) ─────────────────────
export const IT_PLANS: Plan[] = [
  {
    id: "it-essential",
    name: "Essential",
    for: "Basic IT care for small offices.",
    price: "$149 / month",
    priceNote: "",
    priceAmount: 149,
    advance: 149,
    advanceFormatted: "Monthly billing",
    timeline: "Response within 24 hours (Mon–Sat, 10am–7pm)",
    revisions: "Continuous support",
    support: "Monthly health check included",
    note: "Spare parts and on-site visits not included; on-site visits quoted separately.",
    homeBullets: [
      "Up to 10 devices",
      "Remote helpdesk",
      "Response within 24 hours (Mon–Sat, 10am–7pm)",
      "Email + antivirus setup · Monthly health check",
    ],
    features: [
      { text: "Up to 10 devices", included: true },
      { text: "Remote helpdesk", included: true },
      { text: "Response within 24 hours (Mon–Sat, 10am–7pm)", included: true },
      { text: "Email + antivirus setup", included: true },
      { text: "Monthly health check", included: true },
    ],
    cta: "Book a free IT assessment",
    waLabel: "IT Services – Essential",
  },
  {
    id: "it-business",
    name: "Business Care",
    for: "We run your IT so your team can focus on work.",
    price: "$799 / month",
    priceNote: "",
    priceAmount: 799,
    advance: 799,
    advanceFormatted: "Monthly billing",
    timeline: "Response within 4 hours (business hours)",
    popular: true,
    revisions: "Continuous support",
    support: "Monthly report included",
    homeBullets: [
      "Up to 30 devices",
      "Remote + on-site support",
      "Response within 4 hours (business hours)",
      "Server + network management · Cloud backups · Security monitoring",
    ],
    features: [
      { text: "Up to 30 devices", included: true },
      { text: "Remote + on-site support", included: true },
      { text: "Response within 4 hours (business hours)", included: true },
      { text: "Server + network management", included: true },
      { text: "Cloud backups", included: true },
      { text: "Security monitoring", included: true },
      { text: "Monthly report", included: true },
    ],
    cta: "Book a free IT assessment",
    waLabel: "IT Services – Business Care",
  },
  {
    id: "it-enterprise",
    name: "Enterprise",
    for: "A dedicated IT infrastructure team for larger companies.",
    price: "Custom quote",
    priceNote: "",
    priceAmount: 0,
    advance: 0,
    advanceFormatted: "Quote on request",
    timeline: "Response within 1 hour",
    revisions: "Custom SLA",
    support: "24×7 dedicated engineering",
    homeBullets: [
      "Unlimited systems, servers & branches",
      "Dedicated senior network/systems engineer",
      "24×7 proactive uptime monitoring",
      "Compliance audit & zero-downtime SLA",
    ],
    features: [
      { text: "Dedicated IT engineer", included: true },
      { text: "24×7 monitoring", included: true },
      { text: "Server & network tuning", included: true },
      { text: "Cloud migration", included: true },
      { text: "Custom SLA", included: true },
    ],
    cta: "Book a free IT assessment",
    waLabel: "IT Services – Enterprise",
  },
];

export const ADDONS: AddonItem[] = PRICING_CONFIG.addons;

// ─── SEO & AI Search (AEO) Plans ──────────────────────────────────────────────
export interface SeoOneTimePlan {
  id: string;
  name: string;
  price: number;
  features: string[];
}

export interface SeoMonthlyPlan {
  id: string;
  name: string;
  monthly: number;
  minMonths: number;
  popular?: boolean;
  features: string[];
}

export const SEO_ONE_TIME: SeoOneTimePlan[] = [
  {
    id: "audit",
    name: "SEO + AI-Readiness Audit",
    price: 199,
    features: [
      "Full report on your site + up to 3 competitors",
      "Prioritised fix plan in plain language",
      "30-minute call to walk through it",
    ],
  },
  {
    id: "aeo-setup",
    name: "AI Search Setup",
    price: 399,
    features: [
      "Allow AI assistants to read your site (robots.txt)",
      "Structured data for your business, services and FAQs",
      "FAQ section written for your customers' real questions",
      "llms.txt and sitemap",
      "Google Business Profile setup",
      "Page basics fixed (titles, descriptions, headings)",
    ],
  },
];

export const SEO_MONTHLY: SeoMonthlyPlan[] = [
  {
    id: "local",
    name: "Local SEO + AI",
    monthly: 399,
    minMonths: 3,
    features: [
      "Google Business Profile management",
      "10 tracked keywords",
      "On-page fixes and structured data kept up to date",
      "1 article per month",
      "Monthly report incl. your AI-readiness score",
    ],
  },
  {
    id: "growth",
    name: "Growth SEO + AI",
    monthly: 799,
    minMonths: 3,
    popular: true,
    features: [
      "25 tracked keywords",
      "2 articles per month",
      "Technical SEO",
      "Earning quality links (no paid spam links)",
      "Monthly check of how ChatGPT, Gemini and Perplexity answer 10 key questions in your field",
      "Monthly review call",
    ],
  },
];

export const seoOneTime = SEO_ONE_TIME;
export const seoMonthly = SEO_MONTHLY;

// ─── FAQ Definitions ──────────────────────────────────────────────────────────
export interface PricingFaq {
  q: string;
  a: string;
}

export const PRICING_FAQS: PricingFaq[] = [
  {
    q: "Can you really deliver a website in one week?",
    a: "Yes — Starter websites (up to 5 pages) go live in 7 days once we receive your content. Business websites take 7–10 days, and Premium takes 14–21 days.",
  },
  {
    q: "What's the difference between SEO and AEO?",
    a: "SEO helps you rank on Google. AEO (answer engine optimisation) helps AI assistants like ChatGPT, Gemini and Perplexity read your site and cite it in their answers. Our plans cover both.",
  },
  {
    q: "How long until I see results?",
    a: "Technical fixes take effect within weeks; rankings and AI mentions usually build over 3–6 months.",
  },
  {
    q: "Can you guarantee rankings?",
    a: "No. Anyone who guarantees #1 rankings or AI mentions is overpromising. We guarantee the work we deliver each month and report results honestly.",
  },
  {
    q: "How many revisions are included?",
    a: "Starter package includes one round of design changes. Business and Premium packages include two rounds of design changes. Extra rounds can be added separately.",
  },
  {
    q: "How does payment work?",
    a: "50% advance to confirm your kickoff date, and the remaining 50% on final delivery once you are satisfied and ready to launch.",
  },
  {
    q: "Do I own the source code?",
    a: "Yes. After the final payment, the complete code, assets, and design files are 100% yours.",
  },
  {
    q: "Do you offer support after launch?",
    a: "Starter includes 7 days free support, Business includes 30 days, and Premium includes 90 days. After that, you can continue with our monthly maintenance plan ($49/month).",
  },
];

// ─── JSON-LD Offer Generator ──────────────────────────────────────────────────
export function getPricingJsonLdOffers() {
  const plans = getWebPlans();
  const offers: Array<Record<string, unknown>> = plans.map((plan) => ({
    "@type": "Offer",
    name: `${plan.name} Website Package`,
    price: plan.priceAmount.toString(),
    priceCurrency: "USD",
    priceValidUntil: "2027-12-31",
    availability: "https://schema.org/InStock",
    url: `${SITE.siteUrl}/checkout/${plan.id}`,
    description: `${plan.name} website package: ${plan.timeline}, ${plan.revisions}, ${plan.support}. Starting at ${plan.price}.`,
  }));

  APP_PLANS.forEach((app) => {
    offers.push({
      "@type": "Offer",
      name: `${app.name} Mobile App Package`,
      price: app.priceAmount.toString(),
      priceCurrency: "USD",
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      url: `${SITE.siteUrl}/pricing#apps`,
      description: `${app.name} mobile app package: ${app.timeline}, ${app.support}. ${app.price}.`,
    });
  });

  SEO_ONE_TIME.forEach((seo) => {
    offers.push({
      "@type": "Offer",
      name: `${seo.name}`,
      price: seo.price.toString(),
      priceCurrency: "USD",
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      url: `${SITE.siteUrl}/pricing#seo`,
      description: `${seo.name}: ${seo.features.join(". ")}.`,
    });
  });

  SEO_MONTHLY.forEach((seo) => {
    offers.push({
      "@type": "Offer",
      name: `${seo.name}`,
      price: seo.monthly.toString(),
      priceCurrency: "USD",
      unitText: "MONTH",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: seo.monthly.toString(),
        priceCurrency: "USD",
        unitCode: "MON",
      },
      priceValidUntil: "2027-12-31",
      availability: "https://schema.org/InStock",
      url: `${SITE.siteUrl}/pricing#seo`,
      description: `${seo.name}: ${seo.features.join(". ")}. Minimum term ${seo.minMonths} months.`,
    });
  });

  return offers;
}

// ─── Helper for single package lookup ──────────────────────────────────────────
export function getWebPackageById(slug: string): Plan | undefined {
  const plans = getWebPlans();
  return plans.find((p) => p.id === slug.toLowerCase()) || plans.find((p) => p.name.toLowerCase() === slug.toLowerCase());
}

export const STARTER_PRICE_FORMATTED = "$499";
export const STARTING_PRICE_NUMERIC = 499;

// AI chatbots: setup fee + monthly fee.
export const CHATBOT_PLANS: Plan[] = [
  {
    id: "chat-starter",
    name: "Chatbot Starter",
    for: "An AI assistant that answers customer questions on your website.",
    price: "$499 + $49/mo",
    priceNote: "Starting at",
    priceAmount: 499,
    advance: 0,
    advanceFormatted: "Quote after a free call",
    timeline: "Live in 5–7 days",
    note: "Monthly fee covers hosting and updates. AI usage billed on your own OpenAI, Claude or Gemini key.",
    revisions: "Changes included during setup",
    support: "Email & WhatsApp support",
    homeBullets: [
      "Answers from your documents and website",
      "Chat bubble for your website",
      "Replies in your customers' language",
      "Up to 50 pages or files of knowledge",
    ],
    features: [
      { text: "Answers from your documents and website", included: true },
      { text: "Chat bubble for your website", included: true },
      { text: "Replies in your customers' language", included: true },
      { text: "Up to 50 pages or files of knowledge", included: true },
      { text: "Your logo, colours and welcome message", included: true },
    ],
    cta: "Get early access",
    waLabel: "AI Chatbot – Starter",
  },
  {
    id: "chat-growth",
    name: "Chatbot Growth",
    for: "For businesses with more questions, files and live data.",
    price: "$999 + $99/mo",
    priceNote: "Starting at",
    priceAmount: 999,
    advance: 0,
    advanceFormatted: "Quote after a free call",
    timeline: "Live in 7–10 days",
    popular: true,
    note: "Monthly fee covers hosting and updates. AI usage billed on your own key.",
    revisions: "Changes included during setup",
    support: "Email & WhatsApp support",
    homeBullets: [
      "Everything in Starter",
      "Google Sheets and Docs that update automatically",
      "Voice: speak questions, hear answers",
      "Spreadsheet questions answered exactly (totals, counts)",
    ],
    features: [
      { text: "Everything in Starter", included: true },
      { text: "Google Sheets and Docs that update automatically", included: true },
      { text: "Voice: speak questions, hear answers", included: true },
      { text: "Spreadsheet questions answered exactly (totals, counts)", included: true },
      { text: "Up to 500 pages or files of knowledge", included: true },
    ],
    cta: "Get early access",
    waLabel: "AI Chatbot – Growth",
  },
  {
    id: "chat-pro",
    name: "Chatbot Pro",
    for: "Several bots, bigger knowledge bases and custom setup.",
    price: "$1,499 + $199/mo",
    priceNote: "Starting at",
    priceAmount: 1499,
    advance: 0,
    advanceFormatted: "Quote after a free call",
    timeline: "Live in 2–3 weeks",
    note: "Monthly fee covers hosting and updates. AI usage billed on your own key.",
    revisions: "Changes included during setup",
    support: "Priority support",
    homeBullets: [
      "Everything in Growth",
      "Up to 3 bots (e.g. per brand or language)",
      "Unlimited pages and files",
      "Custom answer rules and tone tuning",
    ],
    features: [
      { text: "Everything in Growth", included: true },
      { text: "Up to 3 bots (e.g. per brand or language)", included: true },
      { text: "Unlimited pages and files", included: true },
      { text: "Custom answer rules and tone tuning", included: true },
      { text: "Priority support", included: true },
    ],
    cta: "Talk to us",
    waLabel: "AI Chatbot – Pro",
  },
];

// AI-powered platforms: one-time projects, fixed quote after a free call.
export const AI_PLATFORM_PLANS: Plan[] = [
  {
    id: "ai-prototype",
    name: "AI Prototype",
    for: "Test one AI idea on your real data, fast.",
    price: "$4,999",
    priceNote: "Starting at",
    priceAmount: 4999,
    advance: 0,
    advanceFormatted: "Quote after a free call",
    timeline: "Ready in 2–4 weeks",
    revisions: "Changes included during setup",
    support: "Email & WhatsApp support",
    homeBullets: [
      "One AI feature on your data (search, Q&A or automation)",
      "Simple web app your team can use",
      "Works with your documents or spreadsheets",
      "Handover call and source code",
    ],
    features: [
      { text: "One AI feature on your data (search, Q&A or automation)", included: true },
      { text: "Simple web app your team can use", included: true },
      { text: "Works with your documents or spreadsheets", included: true },
      { text: "Handover call and source code", included: true },
    ],
    cta: "Discuss your idea",
    waLabel: "AI Platform – Prototype",
  },
  {
    id: "ai-platform",
    name: "AI Platform",
    for: "A production web platform with AI built in.",
    price: "$9,999",
    priceNote: "Starting at",
    priceAmount: 9999,
    advance: 0,
    advanceFormatted: "Quote after a free call",
    timeline: "Ready in 6–10 weeks",
    popular: true,
    revisions: "Changes included during setup",
    support: "Email & WhatsApp support",
    homeBullets: [
      "Ask your data questions in plain English",
      "Dashboards and user logins",
      "Connects to your existing tools and data",
      "Private by design: your data stays yours",
    ],
    features: [
      { text: "Ask your data questions in plain English", included: true },
      { text: "Dashboards and user logins", included: true },
      { text: "Connects to your existing tools and data", included: true },
      { text: "Private by design: your data stays yours", included: true },
      { text: "30 days of support after launch", included: true },
    ],
    cta: "Discuss your idea",
    waLabel: "AI Platform – Production",
  },
  {
    id: "ai-custom",
    name: "Custom AI Platform",
    for: "Larger systems, integrations and ongoing development.",
    price: "$19,999",
    priceNote: "Starting at",
    priceAmount: 19999,
    advance: 0,
    advanceFormatted: "Quote after a free call",
    timeline: "Planned with you",
    note: "Fixed quote after a free call. No surprises.",
    revisions: "Changes included during setup",
    support: "Email & WhatsApp support",
    homeBullets: [
      "Several AI features and workflows",
      "Integrations with CRM, databases and APIs",
      "Roles, permissions and audit logs",
      "Ongoing development plans available",
    ],
    features: [
      { text: "Several AI features and workflows", included: true },
      { text: "Integrations with CRM, databases and APIs", included: true },
      { text: "Roles, permissions and audit logs", included: true },
      { text: "Ongoing development plans available", included: true },
    ],
    cta: "Book a free call",
    waLabel: "AI Platform – Custom",
  },
];
