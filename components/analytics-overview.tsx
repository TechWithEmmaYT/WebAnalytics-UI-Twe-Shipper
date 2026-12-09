"use client";

import ChannelMix from "@/components/charts-channel-mix";
import DeviceUsage from "@/components/charts-device-usage";
import MetricTabs from "@/components/charts-metric-tabs";
import TopPages from "@/components/charts-top-pages";
import VisitorsByCountry from "@/components/charts-visitors-by-country";
import { useDashboard } from "@/components/app/dashboard-context";
import { PageHeader } from "@/components/app/page-header";

const PANEL_CLASS = "place-items-stretch bg-transparent p-0 sm:p-0 [&>*]:max-w-none";

export default function AnalyticsOverview() {
  const { range, site } = useDashboard();

  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader eyebrow={site.domain} title="Overview" description="Where visitors come from and what they read." />
      <MetricTabs title="Traffic" description={`${range}, compared with the period before`} className={PANEL_CLASS} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <ChannelMix period={range} className={PANEL_CLASS} />
        <DeviceUsage period={range} className={PANEL_CLASS} />
      </div>
      <TopPages period={range} className={PANEL_CLASS} />
      <VisitorsByCountry period={range} className={PANEL_CLASS} />
    </main>
  );
}
