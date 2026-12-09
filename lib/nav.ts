import { routes } from "@/lib/routes";

export interface NavItem {
  label: string;
  href: string;
  exact?: boolean;
}

export const analyticsTabs: NavItem[] = [
  { label: "Overview", href: routes.dashboard, exact: true },
  { label: "Realtime", href: routes.realtime },
  { label: "Revenue", href: routes.revenue },
  { label: "Goals", href: routes.goals },
  { label: "Settings", href: routes.siteSettings },
];

export const accountTabs: NavItem[] = [
  { label: "Profile", href: routes.settings, exact: true },
  { label: "Preferences", href: routes.preferences },
  { label: "Notifications", href: routes.notifications },
  { label: "Security", href: routes.security },
  { label: "Billing", href: routes.billing },
  { label: "API keys", href: routes.apiKeys },
];

export const analyticsRoutes: string[] = [routes.dashboard, routes.realtime, routes.revenue, routes.goals];

export function isActiveHref(pathname: string, item: Pick<NavItem, "href" | "exact">) {
  if (item.exact) return pathname === item.href;
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}
