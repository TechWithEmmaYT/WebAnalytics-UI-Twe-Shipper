export interface Site {
  domain: string;
  faviconSrc: string;
}

export const account = {
  user: {
    name: "Ama Owusu",
    firstName: "Ama",
    email: "ama@northwind.app",
    photoSrc: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=160&h=160&fit=crop&q=70",
  },
  plan: "Growth",
  trialDaysLeft: 9,
  onlineNow: 38,
};

export const workspaces = [
  { id: "northwind", name: "Northwind", plan: "Growth plan", logoSrc: "https://techwithemma.com/logos/northwind.svg" },
  { id: "lumen", name: "Lumen Studio", plan: "Starter plan", logoSrc: "https://techwithemma.com/logos/lumen-studio.svg" },
];
export const workspace = workspaces[0];

export const sites: Site[] = [
  { domain: "northwind.app", faviconSrc: "https://techwithemma.com/logos/northwind.svg" },
  { domain: "docs.northwind.app", faviconSrc: "https://techwithemma.com/logos/northwind.svg" },
  { domain: "lumen.studio", faviconSrc: "https://techwithemma.com/logos/lumen-studio.svg" },
];

export const ranges = ["Today", "Last 7 days", "Last 30 days", "Last 90 days", "This year"] as const;
export type Range = (typeof ranges)[number];
export const defaultRange: Range = "Last 30 days";
