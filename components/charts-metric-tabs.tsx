"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { cn } from "@/lib/utils";

export type MetricFormat = "number" | "currency" | "percent";

export interface MetricDefinition {
  key: string;
  label: string;
  format: MetricFormat;
  change: number;
  summary: "sum" | "average";
  goodWhenDown?: boolean;
}

export type MetricRow = { date: string } & Record<string, number | string>;

export interface MetricTabsProps {
  metrics?: MetricDefinition[];
  data?: MetricRow[];
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
}

const DEFAULT_METRICS: MetricDefinition[] = [
  { key: "visitors", label: "Visitors", format: "number", change: 14.2, summary: "sum" },
  { key: "signups", label: "Sign-ups", format: "number", change: 8.6, summary: "sum" },
  { key: "revenue", label: "Revenue", format: "currency", change: 21.4, summary: "sum" },
  { key: "bounce", label: "Bounce rate", format: "percent", change: -3.1, summary: "average", goodWhenDown: true },
];

const DEFAULT_DATA: MetricRow[] = Array.from({ length: 30 }, (_, index) => {
  const date = new Date(Date.UTC(2026, 10, 7 + index));
  const weekday = date.getUTCDay();
  const weekend = weekday === 0 || weekday === 6 ? 0.68 : 1;
  const visitors = Math.round((3200 + index * 38 + Math.sin(index / 2.6) * 420) * weekend);
  return {
    date: date.toISOString().slice(0, 10),
    visitors,
    signups: Math.round(visitors * (0.041 + Math.cos(index / 3) * 0.006)),
    revenue: Math.round(visitors * (0.62 + Math.sin(index / 4) * 0.09)),
    bounce: Math.round((41 - index * 0.12 + Math.sin(index / 1.8) * 2.4) * 10) / 10,
  };
});

const DEFAULT_TITLE = "Acquisition";
const DEFAULT_DESCRIPTION = "Last 30 days, compared with the 30 days before";

function formatCompact(value: number, prefix = "") {
  const abs = Math.abs(value);
  const [scaled, suffix] = abs >= 1e6 ? [abs / 1e6, "M"] : abs >= 1e3 ? [abs / 1e3, "K"] : [abs, ""];
  return `${value < 0 ? "-" : ""}${prefix}${Number(scaled.toFixed(1))}${suffix}`;
}

function formatValue(value: number, format: MetricFormat, compact = false) {
  if (format === "percent") return `${value.toFixed(1)}%`;
  const prefix = format === "currency" ? "$" : "";
  if (compact) return formatCompact(value, prefix);
  return `${prefix}${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value)}`;
}

function formatDate(value: string) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default function MetricTabs({
  metrics = DEFAULT_METRICS,
  data = DEFAULT_DATA,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  className,
}: MetricTabsProps) {
  const [activeKey, setActiveKey] = useState(metrics[0]?.key);
  const tabsRef = useRef<(HTMLButtonElement | null)[]>([]);
  const baseId = useId();
  const active = metrics.find((metric) => metric.key === activeKey) ?? metrics[0];

  const chartConfig = { [active.key]: { label: active.label, color: "var(--chart-1)" } } satisfies ChartConfig;

  function summarize(metric: MetricDefinition) {
    const total = data.reduce((sum, row) => sum + Number(row[metric.key] ?? 0), 0);
    return metric.summary === "average" ? total / Math.max(data.length, 1) : total;
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const current = metrics.findIndex((metric) => metric.key === active.key);
    const last = metrics.length - 1;
    const moves: Record<string, number> = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    };
    if (!(event.key in moves)) return;
    event.preventDefault();
    const next = moves[event.key];
    setActiveKey(metrics[next].key);
    tabsRef.current[next]?.focus();
  }

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="w-full max-w-4xl gap-0 overflow-hidden p-0 shadow-xs">
        <div className="flex flex-col gap-1 border-b px-5 py-4 sm:px-6">
          <h3 className="font-semibold tracking-tight">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>

        <div
          role="tablist"
          aria-label="Metrics"
          onKeyDown={onKeyDown}
          className="grid grid-cols-2 border-b md:grid-cols-4"
        >
          {metrics.map((metric, index) => {
            const isActive = metric.key === active.key;
            const isGood = metric.goodWhenDown ? metric.change <= 0 : metric.change >= 0;
            const ChangeIcon = metric.change >= 0 ? ArrowUpRight : ArrowDownRight;
            return (
              <button
                key={metric.key}
                ref={(node) => {
                  tabsRef.current[index] = node;
                }}
                id={`${baseId}-tab-${metric.key}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`${baseId}-panel`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveKey(metric.key)}
                className={cn(
                  "relative flex flex-col items-start gap-1 border-border px-5 py-4 text-left transition-colors outline-none sm:px-6",
                  "odd:border-r md:border-r md:last:border-r-0 [&:nth-child(-n+2)]:border-b md:[&:nth-child(-n+2)]:border-b-0",
                  "focus-visible:bg-muted/60 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:ring-inset",
                  isActive ? "bg-muted/50" : "hover:bg-muted/30",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-x-0 top-0 h-0.5 bg-primary transition-opacity",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                />
                <span className="text-xs font-medium text-muted-foreground">{metric.label}</span>
                <span className="text-2xl font-semibold tracking-tight tabular-nums">
                  {formatValue(summarize(metric), metric.format, metric.format === "currency")}
                </span>
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 text-xs font-medium tabular-nums",
                    isGood ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
                  )}
                >
                  <ChangeIcon className="size-3" />
                  {Math.abs(metric.change)}%
                </span>
              </button>
            );
          })}
        </div>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.key}`}
          className="px-2 pt-6 pb-4 sm:px-4"
        >
          <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
            <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                minTickGap={24}
                tickFormatter={formatDate}
              />
              <YAxis
                width={48}
                tickLine={false}
                axisLine={false}
                tickCount={4}
                tickFormatter={(value: number) => formatValue(value, active.format, true)}
              />
              <ChartTooltip
                cursor={{ radius: 4 }}
                content={
                  <ChartTooltipContent
                    className="min-w-40"
                    labelFormatter={(_, payload) => (payload?.[0] ? formatDate(String(payload[0].payload.date)) : null)}
                    formatter={(value) => (
                      <div className="flex w-full items-center gap-2">
                        <span
                          className="size-2.5 shrink-0 rounded-[3px]"
                          style={{ backgroundColor: `var(--color-${active.key})` }}
                        />
                        <span className="text-muted-foreground">{active.label}</span>
                        <span className="ml-auto font-mono font-medium text-foreground tabular-nums">
                          {formatValue(Number(value), active.format)}
                        </span>
                      </div>
                    )}
                  />
                }
              />
              <Bar
                key={active.key}
                dataKey={active.key}
                fill={`var(--color-${active.key})`}
                radius={[4, 4, 0, 0]}
                maxBarSize={22}
                fillOpacity={0.9}
              />
            </BarChart>
          </ChartContainer>
        </div>
      </Card>
    </section>
  );
}
