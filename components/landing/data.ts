import { Anchor, Boxes, Compass, Hexagon, Layers, Orbit, Triangle, Waves, Zap } from "lucide-react";
import type { Logo } from "@/components/marquees-logo-strip";
import type { Stat } from "@/components/stats-grid";
import type { Testimonial } from "@/components/testimonials-marquee-grid";
import type { FaqItem } from "@/components/faq-tabs";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";

export const navLinks = [
  { label: "Product", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Customers", href: "#customers" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

export const primaryAction = { label: "Start free trial", href: routes.signUp };
export const secondaryAction = { label: "See the live demo", href: routes.dashboard };

export const hero = {
  announcement: { tag: site.version, label: "Funnels that end at payment are here", href: "#features" },
  title: "See which link, post or search paid you",
  subtitle:
    "Plumbline ties every Stripe, Polar and Lemon Squeezy payment to the visit that started it. One script, no cookies, answers in ten seconds.",
  reassurance: "14 days free · No card needed · Under 1 KB script",
  heroStats: [
    { label: "Visitors", value: "48,210", change: "+18.2%" },
    { label: "Revenue", value: "$12,940", change: "+31.5%" },
    { label: "Conv. rate", value: "2.87%", change: "+0.4 pts" },
    { label: "Revenue / visitor", value: "$0.27", change: "+11.1%" },
  ],
  sources: [
    { name: "x.com", visitors: 9812, revenue: 4120 },
    { name: "google", visitors: 18402, revenue: 3380 },
    { name: "youtube.com", visitors: 4106, revenue: 2290 },
    { name: "news.ycombinator.com", visitors: 6230, revenue: 1640 },
    { name: "newsletter · tldr", visitors: 2214, revenue: 990 },
    { name: "chatgpt.com", visitors: 1890, revenue: 520 },
  ],
};

const svgLogo = (slug: string, domain: string) => ({
  src: `https://cdn.svglogos.dev/logos/${slug}.svg`,
  fallbackSrc: `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
});

export const integrations = {
  title: "One script for any stack, payments from Stripe and more",
  logos: [
    { name: "Stripe", ...svgLogo("stripe", "stripe.com"), width: 62, height: 26 },
    { name: "Next.js", ...svgLogo("nextjs", "nextjs.org"), width: 98, height: 20, isDark: true },
    { name: "Vercel", ...svgLogo("vercel", "vercel.com"), width: 99, height: 20, isDark: true },
    { name: "WordPress", ...svgLogo("wordpress", "wordpress.org"), width: 96, height: 22, isDark: true },
    { name: "Webflow", ...svgLogo("webflow", "webflow.com"), width: 87, height: 22, isDark: true },
    { name: "Astro", ...svgLogo("astro", "astro.build"), width: 76, height: 20, isDark: true },
    { name: "Nuxt", ...svgLogo("nuxt", "nuxt.com"), width: 85, height: 20, isDark: true },
    { name: "Svelte", ...svgLogo("svelte", "svelte.dev"), width: 82, height: 20, isDark: true },
  ] satisfies Logo[],
};

export const features = {
  eyebrow: "What you get",
  title: "Traffic and revenue on one screen",
  description: "The numbers you check every morning, plus the one most analytics tools leave out: who paid.",
  revenue: {
    label: "Revenue attribution",
    title: "Know which channel pays the bills",
    description:
      "Every payment is credited to the visit that brought the buyer: first touch, last touch or last non-direct.",
  },
  realtime: {
    label: "Realtime",
    title: "Watch a launch as it happens",
    description: "Visitors online, where they are and what they read, updated every second.",
    markers: [
      { lat: 52.52, lng: 13.4, label: "Berlin", pulse: true },
      { lat: 40.71, lng: -74.0, label: "New York", pulse: true },
      { lat: 6.52, lng: 3.38, label: "Lagos" },
      { lat: 51.5, lng: -0.12, label: "London", pulse: true },
      { lat: 12.97, lng: 77.59, label: "Bengaluru" },
      { lat: -23.55, lng: -46.63, label: "São Paulo" },
      { lat: 37.77, lng: -122.42, label: "San Francisco", pulse: true },
      { lat: 35.68, lng: 139.69, label: "Tokyo" },
    ],
  },
  funnel: {
    label: "Goals and funnels",
    title: "Find the step where buyers drop",
    description: "Funnels end at a real payment, so you fix the step that loses money.",
    steps: [
      { label: "Landed", value: 100 },
      { label: "Pricing", value: 34 },
      { label: "Sign up", value: 12 },
      { label: "Paid", value: 3.1 },
    ],
  },
  privacy: {
    label: "Privacy",
    title: "No cookies, no banner",
    description: "Cookieless by default, GDPR-friendly, bots filtered out. The script is under 1 KB.",
    facts: ["0 cookies", "< 1 KB", "EU hosted", "Bots filtered"],
  },
  alerts: {
    label: "Alerts",
    title: "A ping the second a post takes off",
    description: "Slack, Telegram or email for traffic spikes, every sale and a daily digest.",
    items: [
      { channel: "Slack", kind: "Spike", text: "x.com/@mirabuilds is up 412% in 15 min", time: "now" },
      { channel: "Telegram", kind: "Sale", text: "$49.00 from youtube.com/@shipwithtobi", time: "2m" },
      { channel: "Email", kind: "Digest", text: "Yesterday: 1,904 visitors, $612 revenue", time: "8h" },
      { channel: "Slack", kind: "Sale", text: "$290.00 from news.ycombinator.com", time: "9h" },
    ],
  },
  providers: ["Stripe", "Polar", "Lemon Squeezy", "Paddle"],
  list: {
    eyebrow: "Everything included",
    title: "Ten reasons to switch this week",
    items: [
      { title: "Revenue by source", description: "Every sale credited to the post, search or link that earned it." },
      { title: "Realtime", description: "Watch a launch as it happens, visitor by visitor." },
      { title: "Goals & funnels", description: "Find the step where buyers drop off before paying." },
      { title: "Path to purchase", description: "Days and visits it takes before the first payment." },
      { title: "Peak hours", description: "The best hour to post, broken down by weekday." },
      { title: "Countries & devices", description: "Where buyers live and what they browse on." },
      { title: "Public dashboards", description: "Share a read-only link with clients or your audience." },
      { title: "Cookieless", description: "No banner, GDPR-friendly, bots filtered out." },
      { title: "Alerts", description: "A ping the second a post takes off." },
      { title: "AI agents & API", description: "Ask your AI which post made you money." },
    ],
  },
};

const logo = (slug: string) => `https://cdn.svglogos.dev/logos/${slug}.svg`;
const faviconOf = (domain: string) => `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

export interface AgentAnswerPoint {
  lead: string;
  text: string;
  code?: string;
}

export interface AgentConversation {
  suggestion: string;
  message: string;
  tools: { name: string; args: string }[];
  intro: string;
  points: AgentAnswerPoint[];
  note: string;
}

export const agents = {
  eyebrow: "AI agents & API",
  title: "Ask your AI which post made you money",
  description:
    "Plumbline ships an MCP server for Claude Code, Cursor and Codex, plus read-only API keys for everything else. One command and your agent can read your traffic and revenue.",
  client: {
    name: "Claude Code",
    iconSrc: logo("claude-icon"),
    status: "plumbline · 14 tools connected",
  },
  conversations: [
    {
      suggestion: "Which post made me money?",
      message: "Which post made me the most money this week?",
      tools: [
        { name: "revenue_by_source", args: `range: "7d"` },
        { name: "get_referrer", args: `source: "x.com"` },
      ],
      intro: "Your launch thread on x.com, by a wide margin:",
      points: [
        { lead: "$1,127", text: "from the @mirabuilds thread: 412 visitors, 23 trials, 9 paid" },
        { lead: "$690", text: "from a YouTube review by @shipwithtobi" },
        { lead: "$412", text: "from Hacker News, mostly readers of", code: "/blog/pricing-teardown" },
      ],
      note: "The thread converts at 5.6%, three times your site average.",
    },
    {
      suggestion: "What changed this week?",
      message: "What changed compared with last week?",
      tools: [
        { name: "compare_periods", args: `range: "7d"` },
        { name: "list_pages", args: `sort: "change"` },
      ],
      intro: "Compared with the week before:",
      points: [
        { lead: "+18% visitors,", text: "most of it Hacker News on Tuesday" },
        { lead: "+$412 revenue,", text: "with conversion up from 3.1% to 3.8% on", code: "/pricing" },
        { lead: "−6% sign-ups", text: "on phones, all after the new checkout went live" },
      ],
      note: "Worth testing the mobile checkout before anything else.",
    },
    {
      suggestion: "My latest buyer’s journey",
      message: "Walk me through my latest buyer’s journey.",
      tools: [
        { name: "list_sales", args: "limit: 1" },
        { name: "get_visitor", args: `visitor_id: "9b41e7d2"` },
      ],
      intro: "A buyer in Lisbon (Chrome on Windows):",
      points: [
        { lead: "3 days ago", text: "arrived from a YouTube review and read", code: "/blog/attribution-101" },
        { lead: "Yesterday", text: "came back from the TLDR newsletter and opened", code: "/pricing" },
        { lead: "Paid $24", text: "for Growth six minutes later" },
      ],
      note: "Credited to the TLDR newsletter, the last touch before paying. First touch: youtube.com.",
    },
  ] satisfies AgentConversation[],
  terminal: {
    title: "~/northwind — zsh",
    install: "npx plumbline@latest mcp",
    installChecks: ["API key created · read-only", "14 tools ready · northwind.app", "Added to Claude Code"],
    query: "npx plumbline@latest sources --by revenue",
  },
  worksWithLabel: "Works with",
  worksWith: [
    { name: "Claude Code", src: logo("claude-icon") },
    { name: "Cursor", src: logo("cursor"), invertInDark: true },
    { name: "Codex", src: logo("openai-icon"), invertInDark: true },
    { name: "Copilot", src: logo("github-copilot"), invertInDark: true },
    { name: "Windsurf", src: faviconOf("windsurf.com") },
  ],
};

export const howItWorks = {
  eyebrow: "How it works",
  title: "From paste to paid in three steps",
  description: "Most people see their first visitor in under two minutes, and their first attributed sale the same day.",
  cta: "Add your first site",
  steps: [
    {
      title: "Paste one script tag",
      description: "Into the head of your site. Works with Next.js, WordPress, Webflow, Framer and plain HTML.",
      snippet: `<script defer\n  data-domain="northwind.app"\n  src="${site.scriptSrc}"></script>`,
    },
    {
      title: "Connect your payments",
      description: "Read-only access to Stripe, Polar, Lemon Squeezy or Paddle. Renewals and refunds count too.",
    },
    {
      title: "See which source paid",
      description: "Revenue by channel, campaign, page and country, next to the visitors it came from.",
    },
  ],
};

export const stats = {
  title: "Small script, real answers",
  description: "What Plumbline counts for 3,412 sites every day.",
  items: [
    { label: "Sites tracking", description: "Indie products, SaaS apps and agency clients.", value: 3412 },
    {
      label: "Revenue attributed",
      description: "Payments credited to the visit that earned them.",
      value: 41.7,
      decimals: 1,
      prefix: "$",
      suffix: "M",
    },
    { label: "Events a day", description: "Page views, goals and payments, all counted.", value: 28.4, decimals: 1, suffix: "M" },
    { label: "Script size", description: "Gzipped. Loads after your page, never blocks it.", value: 0.9, decimals: 1, suffix: " KB" },
    { label: "Median setup", description: "From sign-up to the first visitor on the dashboard.", value: 94, suffix: " s" },
    { label: "Countries", description: "Where Plumbline customers sell every week.", value: 87 },
  ] satisfies Stat[],
};

const face = (id: string) => `https://images.unsplash.com/photo-${id}?w=96&h=96&fit=crop&crop=faces&q=70`;

export const testimonials = {
  title: "Founders stopped guessing",
  description: "What changes when revenue shows up next to the traffic that earned it.",
  items: [
    {
      company: "Invoicely",
      icon: Triangle,
      quote: "Two YouTube videos brought more paying users than every ad we ran. We cut the ad budget by 40% in a week.",
      name: "Jonas Weber",
      role: "Founder",
      avatarSrc: face("1506794778202-cad84cf45f1d"),
    },
    {
      company: "Formcraft",
      icon: Layers,
      quote: "Hacker News sent 6,000 visitors and $0. A tiny newsletter sent 200 and $1,900. Now we know where to write.",
      name: "Freya Lindqvist",
      role: "Co-founder",
      avatarSrc: face("1438761681033-6461ffad8d80"),
    },
    {
      company: "Tidyhost",
      icon: Waves,
      quote: "Install took 90 seconds. The funnel showed our pricing page lost half of all buyers. One fix, +22% revenue.",
      name: "Karan Mehta",
      role: "Indie hacker",
      avatarSrc: face("1500648767791-00dcc994a43e"),
    },
    {
      company: "Brightdesk",
      icon: Hexagon,
      quote: "We dropped Google Analytics and the cookie banner the same afternoon. Bounce rate on mobile fell by 9 points.",
      name: "Lucía Romero",
      role: "Head of Growth",
      avatarSrc: face("1494790108377-be9c29b29330"),
    },
    {
      company: "Pixelpost",
      icon: Orbit,
      quote: "I ask Claude which tweet made money each Friday. It reads the MCP server and answers in one line.",
      name: "Tomás Silva",
      role: "Solo founder",
      avatarSrc: face("1531427186611-ecfd6d936c79"),
    },
    {
      company: "Mapleway",
      icon: Boxes,
      quote: "We run 14 client sites on one Growth plan. Each client gets a public dashboard link and stops emailing us.",
      name: "Elena Petrova",
      role: "Agency owner",
      avatarSrc: face("1580489944761-15a19d654956"),
    },
    {
      company: "Shipnote",
      icon: Zap,
      quote: "The Slack alert for each sale is the best part of my day. It even says which post the buyer came from.",
      name: "Noor Haddad",
      role: "Maker",
      avatarSrc: face("1534528741775-53994a69daeb"),
    },
    {
      company: "Quillstack",
      icon: Compass,
      quote: "Path to purchase showed buyers visit 4 times over 6 days. We added a retargeting email on day 2 and doubled trials.",
      name: "Peter Novak",
      role: "CTO",
      avatarSrc: face("1560250097-0b93528c311a"),
    },
    {
      company: "Harborline",
      icon: Anchor,
      quote: "ChatGPT sends us 4% of visitors and 11% of revenue. We would never have seen that in our old tool.",
      name: "Sofia Marin",
      role: "Marketing lead",
      avatarSrc: face("1544005313-94ddf0286df2"),
    },
  ] satisfies Testimonial[],
};

export interface Plan {
  name: string;
  description: string;
  monthly: number;
  events: string;
  cta: string;
  popular?: boolean;
  features: string[];
}

export const pricing = {
  eyebrow: "Pricing",
  title: "Priced by events, not by seats",
  description: "Every plan starts with a 14-day free trial. Pay yearly and get two months free.",
  plans: [
    {
      name: "Starter",
      description: "For a side project that just made its first sale",
      monthly: 9,
      events: "50k events / mo",
      cta: "Start free trial",
      features: ["5 sites", "Revenue from one provider", "Realtime and peak hours", "2 years of data", "Email reports"],
    },
    {
      name: "Growth",
      description: "For products with real revenue to attribute",
      monthly: 24,
      events: "300k events / mo",
      cta: "Start free trial",
      popular: true,
      features: [
        "20 sites",
        "Every payment provider",
        "Goals and funnels",
        "Slack, email and Telegram alerts",
        "API keys and MCP server",
        "Public dashboards",
      ],
    },
    {
      name: "Scale",
      description: "For agencies and teams running many sites",
      monthly: 59,
      events: "2M events / mo",
      cta: "Start free trial",
      features: [
        "Unlimited sites",
        "Everything in Growth",
        "5 team seats",
        "CSV export and warehouse sync",
        "Priority support in 4 hours",
      ],
    },
  ] satisfies Plan[],
  comparison: [
    { label: "Monthly events", values: ["50,000", "300,000", "2,000,000"] },
    { label: "Sites", values: ["5", "20", "Unlimited"] },
    { label: "Data retention", values: ["2 years", "5 years", "5 years"] },
    { label: "Revenue attribution", values: ["1 provider", "All providers", "All providers"] },
    { label: "Goals and funnels", values: [false, true, true] },
    { label: "Alerts", values: ["Email", "Slack, email, Telegram", "Slack, email, Telegram"] },
    { label: "API and MCP server", values: [false, true, true] },
    { label: "Team seats", values: ["1", "2", "5"] },
  ] as { label: string; values: (string | boolean)[] }[],
  footnote: "Need more than 2M events, SSO or invoices? Email hello@plumbline.so.",
};

export const faqs = {
  title: "Questions, answered.",
  topics: {
    Product: [
      {
        question: "How is this different from Google Analytics or Plausible?",
        answer:
          "They show where traffic comes from. Plumbline also shows where revenue comes from, by joining your payments to the visit that brought each buyer.",
      },
      {
        question: "Which payment providers work?",
        answer:
          "Stripe, Polar, Lemon Squeezy and Paddle connect in one click. Anything else can send payments through the API.",
      },
      {
        question: "Do I need to write code?",
        answer:
          "No. Paste one script tag into your site's head. Goals are optional and need one line, like plumbline(\"signup\").",
      },
      {
        question: "Can I ask an AI agent about my numbers?",
        answer:
          "Yes. Add the MCP server to Claude Code, Cursor or Windsurf with a read-only key, then ask in plain words.",
      },
    ],
    Privacy: [
      {
        question: "Do I need a cookie banner?",
        answer: "No. Plumbline is cookieless by default and stores no personal data, so it works under GDPR without consent.",
      },
      {
        question: "Where is my data stored?",
        answer: "In the EU, on servers we run in Frankfurt. You can export or delete it at any time.",
      },
      {
        question: "Do bots count as visitors?",
        answer: "No. Known bots, crawlers and headless browsers are filtered out before they reach your numbers.",
      },
    ],
    Billing: [
      {
        question: "What counts as an event?",
        answer: "A page view, a goal or a payment. A visitor reading five pages is five events.",
      },
      {
        question: "What happens if I go over my plan?",
        answer:
          "We email you at 80% and 100%. Tracking keeps running for the rest of the month; we only ask you to upgrade if it happens twice.",
      },
      {
        question: "Can I cancel any time?",
        answer: "Yes, from Billing in two clicks. Your dashboard stays open until the end of the period you paid for.",
      },
    ],
  } satisfies Record<string, FaqItem[]>,
};

export const closing = {
  status: `${site.version} is live`,
  title: "Stop guessing which post paid you",
  description: "Add one script tag and connect Stripe. Your first attributed sale shows up the same day.",
  reassurance: "14 days free · No card needed · Cancel in two clicks",
};

export const footer = {
  description: "Privacy-first web analytics that shows which source paid you.",
  status: "All systems normal",
  columns: [
    {
      title: "Product",
      links: [
        { label: "Features", href: "/#features" },
        { label: "Pricing", href: routes.pricing },
        { label: "Live demo", href: routes.dashboard },
        { label: "Changelog", href: "/#features" },
      ],
    },
    {
      title: "Developers",
      links: [
        { label: "Install guide", href: "/#how-it-works" },
        { label: "API keys", href: routes.apiKeys },
        { label: "MCP server", href: "/#features" },
        { label: "Status", href: "/#" },
      ],
    },
    {
      title: "Compare",
      links: [
        { label: "vs Google Analytics", href: "/#faq" },
        { label: "vs Plausible", href: "/#faq" },
        { label: "vs Fathom", href: "/#faq" },
        { label: "vs PostHog", href: "/#faq" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/#" },
        { label: "Privacy", href: "/#faq" },
        { label: "Terms", href: "/#" },
        { label: "Contact", href: `mailto:${site.supportEmail}` },
      ],
    },
  ],
};
