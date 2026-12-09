"use client";

import { useState, type ReactNode } from "react";
import { Bar, BarChart, XAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { cn } from "@/lib/utils";

export interface DailyRevenue {
  date: string;
  revenue: number;
  orders: number;
}

export interface RevenueKpi {
  label: string;
  value: string;
  change?: number;
  note?: string;
  goodWhenDown?: boolean;
}

export interface RankedItem {
  name: string;
  value: number;
  src: string;
  fallbackSrc?: string;
  isDark?: boolean;
}

export interface RevenueSourcesProps {
  title?: ReactNode;
  period?: ReactNode;
  kpis?: RevenueKpi[];
  data?: DailyRevenue[];
  sources?: RankedItem[];
  countries?: RankedItem[];
  provider?: { name: string; src: string };
  currency?: string;
  className?: string;
}

const logo = (slug: string, domain: string) => ({
  src: `https://cdn.svglogos.dev/logos/${slug}.svg`,
  fallbackSrc: `https://www.google.com/s2/favicons?domain=${domain}&sz=64`,
});

const flag = (code: string) => ({ src: `https://flagcdn.com/${code}.svg` });

const DAILY_REVENUE = [
  412, 538, 604, 471, 655, 702, 388, 351, 590, 641, 712, 598, 820, 455, 402, 688, 733, 694, 861, 902, 517, 466, 749,
  812, 1160, 884, 790, 532, 501, 768,
];

const DEFAULT_DATA: DailyRevenue[] = DAILY_REVENUE.map((revenue, index) => ({
  date: new Date(Date.UTC(2026, 10, 7 + index)).toISOString().slice(0, 10),
  revenue,
  orders: Math.max(1, Math.round(revenue / 59)),
}));

const DEFAULT_KPIS: RevenueKpi[] = [
  { label: "Revenue", value: "$19,396", change: 24.6 },
  { label: "Orders", value: "330", change: 11.2 },
  { label: "Avg. order", value: "$58.78", change: -2.1 },
  { label: "Attributed", value: "94%", note: "to a source" },
];

const DEFAULT_SOURCES: RankedItem[] = [
  { name: "x.com", value: 6120, ...logo("x", "x.com"), isDark: true },
  { name: "google.com", value: 4875, ...logo("google-icon", "google.com") },
  { name: "news.ycombinator.com", value: 3290, ...logo("ycombinator", "news.ycombinator.com") },
  { name: "chatgpt.com", value: 2214, ...logo("openai-icon", "chatgpt.com"), isDark: true },
  { name: "producthunt.com", value: 1508, ...logo("producthunt", "producthunt.com") },
];

const DEFAULT_COUNTRIES: RankedItem[] = [
  { name: "United States", value: 8340, ...flag("us") },
  { name: "United Kingdom", value: 2915, ...flag("gb") },
  { name: "Germany", value: 2260, ...flag("de") },
  { name: "India", value: 1690, ...flag("in") },
  { name: "Canada", value: 1384, ...flag("ca") },
];

const DEFAULT_PROVIDER = { name: "Stripe", src: "https://cdn.svglogos.dev/logos/stripe.svg" };

const CHART_CONFIG = {
  revenue: { label: "Revenue", color: "var(--chart-1)" },
} satisfies ChartConfig;

function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function RevenueSources({
  title = "Revenue",
  period = "Last 30 days",
  kpis = DEFAULT_KPIS,
  data = DEFAULT_DATA,
  sources = DEFAULT_SOURCES,
  countries = DEFAULT_COUNTRIES,
  provider = DEFAULT_PROVIDER,
  currency = "USD",
  className,
}: RevenueSourcesProps) {
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 });

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="w-full max-w-4xl gap-0 overflow-hidden p-0 shadow-xs">
        <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 sm:px-6">
          <div>
            <h3 className="font-semibold tracking-tight">{title}</h3>
            <p className="text-sm text-muted-foreground">{period}</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-full border bg-background py-1 pr-3 pl-1.5 text-xs font-medium text-muted-foreground">
            <img src={provider.src} alt="" width={16} height={16} className="size-4" />
            Synced with {provider.name}
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
          </span>
        </div>

        <dl className="grid grid-cols-2 border-y sm:grid-cols-4">
          {kpis.map((kpi, index) => {
            const isGood = kpi.change === undefined ? true : kpi.goodWhenDown ? kpi.change <= 0 : kpi.change >= 0;
            return (
              <div
                key={kpi.label}
                className={cn(
                  "px-5 py-4 sm:px-6",
                  index % 2 === 0 && "border-r",
                  index < 2 && "border-b sm:border-b-0",
                  index === 1 && "sm:border-r",
                )}
              >
                <dt className="text-xs text-muted-foreground">{kpi.label}</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">{kpi.value}</dd>
                <dd
                  className={cn(
                    "mt-0.5 text-xs tabular-nums",
                    kpi.change === undefined
                      ? "text-muted-foreground"
                      : isGood
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-rose-600 dark:text-rose-400",
                  )}
                >
                  {kpi.change === undefined
                    ? kpi.note
                    : `${kpi.change > 0 ? "+" : ""}${kpi.change}% ${index === 0 ? "vs previous" : ""}`}
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="px-3 pt-6 sm:px-5">
          <ChartContainer config={CHART_CONFIG} className="aspect-auto h-52 w-full">
            <BarChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }} barCategoryGap="22%">
              <XAxis dataKey="date" hide />
              <ChartTooltip
                cursor={{ fill: "var(--muted)", radius: 4 }}
                content={
                  <ChartTooltipContent
                    hideIndicator
                    className="min-w-40"
                    labelFormatter={(_, payload) => (payload?.[0] ? formatDate(String(payload[0].payload.date)) : null)}
                    formatter={(value, _, item) => (
                      <div className="grid w-full gap-1">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-muted-foreground">Revenue</span>
                          <span className="font-mono font-medium text-foreground tabular-nums">
                            {money.format(Number(value))}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-muted-foreground">Orders</span>
                          <span className="font-mono font-medium text-foreground tabular-nums">
                            {item.payload.orders}
                          </span>
                        </div>
                      </div>
                    )}
                  />
                }
              />
              <Bar
                dataKey="revenue"
                fill="var(--color-revenue)"
                fillOpacity={0.85}
                radius={[4, 4, 4, 4]}
                maxBarSize={20}
              />
            </BarChart>
          </ChartContainer>
        </div>

        <div className="grid gap-3 p-3 sm:grid-cols-2 sm:p-5">
          <RankedList title="Sources" items={sources} format={money.format} />
          <RankedList title="Countries" items={countries} format={money.format} />
        </div>
      </Card>
    </section>
  );
}

function RankedList({
  title,
  items,
  format,
}: {
  title: string;
  items: RankedItem[];
  format: (value: number) => string;
}) {
  const max = Math.max(...items.map((item) => item.value), 1);

  return (
    <div className="rounded-xl border p-3">
      <div className="flex items-center justify-between px-1 pb-2 text-xs">
        <span className="font-medium">{title}</span>
        <span className="text-muted-foreground">Revenue</span>
      </div>
      <ul className="grid gap-1">
        {items.map((item) => (
          <li key={item.name} className="relative flex h-8 items-center gap-2.5 px-2.5 text-sm">
            <span
              aria-hidden
              className="absolute inset-y-0 left-0 rounded-md bg-chart-1/12"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
            <RankedIcon item={item} />
            <span className="relative min-w-0 flex-1 truncate">{item.name}</span>
            <span className="relative font-medium tabular-nums">{format(item.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RankedIcon({ item }: { item: RankedItem }) {
  const [src, setSrc] = useState(item.src);

  return (
    <img
      src={src}
      alt=""
      width={16}
      height={16}
      loading="lazy"
      onError={() => item.fallbackSrc && setSrc(item.fallbackSrc)}
      className={cn("relative size-4 shrink-0 rounded-[3px] object-cover", item.isDark && "dark:invert")}
    />
  );
}
