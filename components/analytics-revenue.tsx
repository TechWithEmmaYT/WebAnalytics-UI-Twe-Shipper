"use client";

import PathToPurchase from "@/components/charts-path-to-purchase";
import RevenueArea from "@/components/charts-revenue-area";
import RevenueSources from "@/components/charts-revenue-sources";
import { useDashboard } from "@/components/app/dashboard-context";
import { PageHeader } from "@/components/app/page-header";

const PANEL_CLASS = "place-items-stretch bg-transparent p-0 sm:p-0 [&>*]:max-w-none";

export default function AnalyticsRevenue() {
  const { range, site } = useDashboard();

  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader eyebrow={site.domain} title="Revenue" description="Every payment, credited to the visit that brought the buyer." />
      <RevenueSources period={range} className={PANEL_CLASS} />
      <PathToPurchase period={range} className={PANEL_CLASS} />
      <RevenueArea title="Revenue trend" className={PANEL_CLASS} />
    </main>
  );
}
