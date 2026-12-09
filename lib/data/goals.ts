export type GoalType = "event" | "pageview" | "payment";

export interface Goal {
  id: string;
  name: string;
  type: GoalType;
  match: string;
  completions: number;
  conversionRate: number;
  change: number;
  revenue: number;
}

export interface FunnelStep {
  label: string;
  match: string;
  visitors: number;
}

export interface Funnel {
  id: string;
  name: string;
  steps: FunnelStep[];
}

export const goalStats = [
  { label: "Goal completions", value: "4,318", change: 12.4 },
  { label: "Conversion rate", value: "3.62%", change: 0.41 },
  { label: "Revenue from goals", value: "$18,240", change: 22.8 },
  { label: "Median time to convert", value: "2d 4h", change: -8.1, goodWhenDown: true },
];

export const goals: Goal[] = [
  { id: "g_signup", name: "Signed up", type: "event", match: "signup", completions: 1904, conversionRate: 1.6, change: 9.2, revenue: 0 },
  { id: "g_checkout", name: "Started checkout", type: "event", match: "checkout_started", completions: 812, conversionRate: 0.68, change: 14.7, revenue: 0 },
  { id: "g_paid", name: "Paid", type: "payment", match: "stripe · any product", completions: 371, conversionRate: 0.31, change: 18.3, revenue: 16420 },
  { id: "g_pricing", name: "Viewed pricing", type: "pageview", match: "/pricing", completions: 6233, conversionRate: 5.24, change: 4.1, revenue: 0 },
  { id: "g_demo", name: "Booked a demo", type: "event", match: "demo_booked", completions: 64, conversionRate: 0.05, change: -6.2, revenue: 1820 },
  { id: "g_docs", name: "Read install docs", type: "pageview", match: "/docs/install*", completions: 2871, conversionRate: 2.41, change: 2.7, revenue: 0 },
];

export const funnels: Funnel[] = [
  {
    id: "f_trial",
    name: "Visit to paid",
    steps: [
      { label: "Landed on site", match: "any page", visitors: 118940 },
      { label: "Viewed pricing", match: "/pricing", visitors: 6233 },
      { label: "Signed up", match: "signup", visitors: 1904 },
      { label: "Started checkout", match: "checkout_started", visitors: 812 },
      { label: "Paid", match: "stripe payment", visitors: 371 },
    ],
  },
  {
    id: "f_docs",
    name: "Docs to install",
    steps: [
      { label: "Opened docs", match: "/docs*", visitors: 9412 },
      { label: "Read install guide", match: "/docs/install*", visitors: 2871 },
      { label: "Copied snippet", match: "snippet_copied", visitors: 1388 },
      { label: "First event received", match: "site_verified", visitors: 1012 },
    ],
  },
];
