export interface BillingInvoice {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "Paid" | "Refunded";
}

export const billingPlan = {
  name: "Growth",
  price: 24,
  events: "300,000 events",
  interval: "month",
  renewsOn: "1 Jan 2027",
  yearlyDiscount: 17,
  nextPlan: "Scale",
};

export const billingUsage = [
  { label: "Events this month", used: 184_320, limit: 300_000 },
  { label: "Sites", used: 3, limit: 20 },
  { label: "Team seats", used: 2, limit: 2 },
  { label: "API requests", used: 12_480, limit: 100_000 },
];

export const billingContact = {
  email: "billing@northwind.app",
  address: "Northwind Labs Ltd, 14 Independence Ave, Accra GA-123-4567, Ghana",
  taxId: "GH TIN P0012345678",
};

export const billingInvoices: BillingInvoice[] = [
  { id: "PL-0412", date: "1 Dec 2026", description: "Growth plan · monthly", amount: 24, status: "Paid" },
  { id: "PL-0388", date: "1 Nov 2026", description: "Growth plan · monthly", amount: 24, status: "Paid" },
  { id: "PL-0361", date: "1 Oct 2026", description: "Growth plan · monthly", amount: 24, status: "Paid" },
  { id: "PL-0337", date: "14 Sep 2026", description: "Starter to Growth · prorated", amount: 11.2, status: "Paid" },
  { id: "PL-0302", date: "1 Sep 2026", description: "Starter plan · monthly", amount: 9, status: "Paid" },
  { id: "PL-0279", date: "1 Aug 2026", description: "Starter plan · monthly", amount: 9, status: "Refunded" },
  { id: "PL-0254", date: "1 Jul 2026", description: "Starter plan · monthly", amount: 9, status: "Paid" },
  { id: "PL-0231", date: "1 Jun 2026", description: "Starter plan · monthly", amount: 9, status: "Paid" },
];
