"use client";

import { useId, useMemo, useState, type ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Area, ComposedChart, CartesianGrid, Line, XAxis, YAxis } from "recharts";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { SegmentedControl } from "@/components/ui/twe-ui/segmented-control";
import { cn } from "@/lib/utils";

export interface RevenuePoint {
  date: string;
  current: number;
  previous: number;
}

export type RevenuePeriod = "7d" | "30d" | "90d";

export interface RevenueAreaProps {
  data?: RevenuePoint[];
  title?: ReactNode;
  currency?: string;
  defaultPeriod?: RevenuePeriod;
  className?: string;
}

const jitter = (index: number, seed: number) => {
  const value = Math.sin(index * 12.9898 + seed) * 43758.5453;
  return value - Math.floor(value) - 0.5;
};

const DEFAULT_DATA: RevenuePoint[] = Array.from({ length: 90 }, (_, index) => {
  const date = new Date(Date.UTC(2026, 8, 8 + index));
  const weekday = date.getUTCDay();
  const weekend = weekday === 0 || weekday === 6 ? 0.86 : 1;
  const launch = index > 60 && index < 66 ? 1.35 - (index - 61) * 0.06 : 1;
  return {
    date: date.toISOString().slice(0, 10),
    current: Math.round((1900 + index * 13 + jitter(index, 1) * 620) * weekend * launch),
    previous: Math.round((1760 + index * 8 + jitter(index, 7) * 540) * weekend),
  };
});

const DEFAULT_TITLE = "Revenue";

const PERIODS: { value: RevenuePeriod; label: string; days: number }[] = [
  { value: "7d", label: "7D", days: 7 },
  { value: "30d", label: "30D", days: 30 },
  { value: "90d", label: "90D", days: 90 },
];

const CHART_CONFIG = {
  current: { label: "This period", color: "var(--chart-1)" },
  previous: { label: "Previous period", color: "var(--muted-foreground)" },
} satisfies ChartConfig;

function formatDate(value: string, options: Intl.DateTimeFormatOptions = { month: "short", day: "numeric" }) {
  return new Date(`${value}T00:00:00Z`).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });
}

function formatCompact(value: number, prefix = "") {
  const abs = Math.abs(value);
  const [scaled, suffix] = abs >= 1e6 ? [abs / 1e6, "M"] : abs >= 1e3 ? [abs / 1e3, "K"] : [abs, ""];
  return `${value < 0 ? "-" : ""}${prefix}${Number(scaled.toFixed(1))}${suffix}`;
}

export default function RevenueArea({
  data = DEFAULT_DATA,
  title = DEFAULT_TITLE,
  currency = "USD",
  defaultPeriod = "30d",
  className,
}: RevenueAreaProps) {
  const [period, setPeriod] = useState<RevenuePeriod>(defaultPeriod);
  const gradientId = useId().replace(/:/g, "");
  const days = PERIODS.find((item) => item.value === period)?.days ?? 30;
  const rows = useMemo(() => data.slice(-days), [data, days]);

  const money = new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 });
  const symbol = money.formatToParts(0).find((part) => part.type === "currency")?.value ?? "";

  const total = rows.reduce((sum, row) => sum + row.current, 0);
  const previousTotal = rows.reduce((sum, row) => sum + row.previous, 0);
  const change = previousTotal ? ((total - previousTotal) / previousTotal) * 100 : 0;
  const isUp = change >= 0;
  const best = rows.reduce((top, row) => (row.current > top.current ? row : top), rows[0]);
  const ChangeIcon = isUp ? ArrowUpRight : ArrowDownRight;

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="w-full max-w-3xl gap-0 overflow-hidden p-0 shadow-xs">
        <div className="flex flex-wrap items-start justify-between gap-4 p-5 sm:p-6">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="mt-1.5 flex items-center gap-2.5">
              <span className="text-3xl font-semibold tracking-tight tabular-nums">{money.format(total)}</span>
              <Badge
                variant="outline"
                className={cn(
                  "gap-0.5 border-transparent px-1.5 font-semibold tabular-nums",
                  isUp
                    ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                    : "bg-rose-500/10 text-rose-600 dark:text-rose-400",
                )}
              >
                <ChangeIcon className="size-3" />
                {Math.abs(change).toFixed(1)}%
              </Badge>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">vs. previous {days} days</p>
          </div>
          <SegmentedControl aria-label="Period" size="sm" options={PERIODS} value={period} onValueChange={setPeriod} />
        </div>

        <div className="px-2 sm:px-4">
          <ChartContainer config={CHART_CONFIG} className="aspect-auto h-64 w-full">
            <ComposedChart data={rows} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id={`${gradientId}-fill`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--color-current)" stopOpacity={0.28} />
                  <stop offset="100%" stopColor="var(--color-current)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid vertical={false} strokeDasharray="3 3" />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={10}
                minTickGap={28}
                tickFormatter={(value: string) => formatDate(value)}
              />
              <YAxis
                width={52}
                tickLine={false}
                axisLine={false}
                tickMargin={6}
                tickCount={4}
                tickFormatter={(value: number) => formatCompact(value, symbol)}
              />
              <ChartTooltip
                cursor={{ strokeDasharray: "4 4" }}
                content={
                  <ChartTooltipContent
                    indicator="line"
                    className="min-w-48"
                    labelFormatter={(_, payload) =>
                      payload?.[0]
                        ? formatDate(String(payload[0].payload.date), {
                            weekday: "short",
                            month: "short",
                            day: "numeric",
                          })
                        : null
                    }
                    formatter={(value, name, item) => (
                      <div className="flex w-full items-center gap-2">
                        <span
                          className="h-2.5 w-1 shrink-0 rounded-[2px]"
                          style={{ backgroundColor: item.color ?? `var(--color-${name})` }}
                        />
                        <span className="text-muted-foreground">
                          {CHART_CONFIG[name as keyof typeof CHART_CONFIG]?.label ?? name}
                        </span>
                        <span className="ml-auto font-mono font-medium text-foreground tabular-nums">
                          {money.format(Number(value))}
                        </span>
                      </div>
                    )}
                  />
                }
              />
              <Area
                dataKey="current"
                type="monotone"
                stroke="var(--color-current)"
                strokeWidth={2}
                fill={`url(#${gradientId}-fill)`}
                activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--background)" }}
              />
              <Line
                dataKey="previous"
                type="monotone"
                stroke="var(--color-previous)"
                strokeOpacity={0.6}
                strokeWidth={1.5}
                strokeDasharray="4 4"
                dot={false}
                activeDot={{ r: 3 }}
              />
            </ComposedChart>
          </ChartContainer>
        </div>

        <div className="mt-4 grid grid-cols-3 divide-x border-t">
          <FooterStat label="Avg. per day" value={money.format(Math.round(total / rows.length))} />
          <FooterStat label="Best day" value={money.format(best.current)} hint={formatDate(best.date)} />
          <FooterStat label="Previous period" value={money.format(previousTotal)} />
        </div>
      </Card>
    </section>
  );
}

function FooterStat({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <div className="px-5 py-4 sm:px-6">
      <p className="text-xs text-muted-foreground">{label}</p>
      <p className="mt-1 flex flex-wrap items-baseline gap-x-1.5 text-sm font-semibold tabular-nums">
        {value}
        {hint && <span className="text-xs font-normal text-muted-foreground">{hint}</span>}
      </p>
    </div>
  );
}
