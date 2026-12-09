"use client";

import PeakHours from "@/components/charts-peak-hours";
import RealtimeVisitors from "@/components/charts-realtime-visitors";
import { useDashboard } from "@/components/app/dashboard-context";
import { PageHeader } from "@/components/app/page-header";

const PANEL_CLASS = "place-items-stretch bg-transparent p-0 sm:p-0 [&>*]:max-w-none";

export default function AnalyticsRealtime() {
  const { range, site } = useDashboard();

  return (
    <main className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 sm:py-8">
      <PageHeader eyebrow={site.domain} title="Realtime" description="Who is on the site right now, and when people usually come." />
      <RealtimeVisitors title="Right now" className={PANEL_CLASS} />
      <PeakHours title="When people visit" period={range} className={PANEL_CLASS} />
    </main>
  );
}
