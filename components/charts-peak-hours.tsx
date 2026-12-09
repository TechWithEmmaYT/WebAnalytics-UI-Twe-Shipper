"use client";

import { useMemo, useState, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/twe-ui/segmented-control";
import { cn } from "@/lib/utils";

export interface HeatmapMetric {
  key: string;
  label: string;
  unit: string;
  values: number[][];
  format?: "number" | "currency";
}

export interface PeakHoursProps {
  title?: ReactNode;
  period?: ReactNode;
  metrics?: HeatmapMetric[];
  className?: string;
}

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_NAMES = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const HOUR_LABELS = ["12a", "3a", "6a", "9a", "12p", "3p", "6p", "9p"];
const LEVELS = [10, 24, 42, 64, 88];
const PEAK_SPAN = 3;

const DAY_WEIGHT = [0.9, 1.08, 1.2, 1.14, 0.96, 0.58, 0.52];

const buildWeek = (peaks: { hour: number; width: number; weight: number }[], scale: number, weekendShift = 0) =>
  DAY_WEIGHT.map((dayWeight, day) =>
    Array.from({ length: 24 }, (_, hour) => {
      const shift = day >= 5 ? weekendShift : 0;
      const curve = peaks.reduce(
        (sum, peak) => sum + peak.weight * Math.exp(-((hour - peak.hour - shift) ** 2) / (2 * peak.width ** 2)),
        0.04,
      );
      const ripple = 1 + Math.sin(day * 3.1 + hour * 1.7) * 0.07;
      return Math.round(curve * dayWeight * ripple * scale);
    }),
  );

const DEFAULT_METRICS: HeatmapMetric[] = [
  {
    key: "visits",
    label: "Visits",
    unit: "visits",
    values: buildWeek(
      [
        { hour: 10, width: 2.2, weight: 0.8 },
        { hour: 15, width: 2, weight: 1 },
        { hour: 20.5, width: 1.8, weight: 0.62 },
      ],
      560,
      1.5,
    ),
  },
  {
    key: "signups",
    label: "Sign-ups",
    unit: "sign-ups",
    values: buildWeek(
      [
        { hour: 11, width: 2, weight: 0.7 },
        { hour: 16, width: 1.6, weight: 1 },
        { hour: 21, width: 1.6, weight: 0.8 },
      ],
      26,
      1,
    ),
  },
  {
    key: "revenue",
    label: "Revenue",
    unit: "revenue",
    format: "currency",
    values: buildWeek(
      [
        { hour: 9, width: 1.6, weight: 0.55 },
        { hour: 13.5, width: 1.8, weight: 0.8 },
        { hour: 21.5, width: 1.5, weight: 1 },
      ],
      840,
      0,
    ),
  },
];

function formatHour(hour: number) {
  const value = hour % 24;
  const suffix = value < 12 ? "am" : "pm";
  return `${value % 12 === 0 ? 12 : value % 12} ${suffix}`;
}

function findPeak(values: number[][]) {
  let best = { day: 0, hour: 0, total: 0 };
  values.forEach((row, day) => {
    for (let hour = 0; hour <= 24 - PEAK_SPAN; hour++) {
      const total = row.slice(hour, hour + PEAK_SPAN).reduce((sum, value) => sum + value, 0);
      if (total > best.total) best = { day, hour, total };
    }
  });
  const average = values.flat().reduce((sum, value) => sum + value, 0) / (7 * 24);
  return { ...best, ratio: best.total / (average * PEAK_SPAN) };
}

export default function PeakHours({
  title = "Peak hours",
  period = "Last 30 days · Your time zone",
  metrics = DEFAULT_METRICS,
  className,
}: PeakHoursProps) {
  const [metricKey, setMetricKey] = useState(metrics[0]?.key);
  const [hovered, setHovered] = useState<{ day: number; hour: number } | null>(null);
  const metric = metrics.find((item) => item.key === metricKey) ?? metrics[0];

  const format = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: metric.format === "currency" ? "currency" : "decimal",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);

  const { max, peak, dayTotals, hourTotals } = useMemo(() => {
    const flat = metric.values.flat();
    return {
      max: Math.max(...flat, 1),
      peak: findPeak(metric.values),
      dayTotals: metric.values.map((row) => row.reduce((sum, value) => sum + value, 0)),
      hourTotals: Array.from({ length: 24 }, (_, hour) => metric.values.reduce((sum, row) => sum + row[hour], 0)),
    };
  }, [metric]);

  const maxDay = Math.max(...dayTotals, 1);
  const maxHour = Math.max(...hourTotals, 1);
  const peakStart = formatHour(peak.hour);
  const peakEnd = formatHour(peak.hour + PEAK_SPAN);
  const sameHalf = peakStart.slice(-2) === peakEnd.slice(-2);
  const peakLabel = `${DAY_NAMES[peak.day]}s, ${sameHalf ? peakStart.slice(0, -3) : peakStart}–${peakEnd}`;
  const level = (value: number) => LEVELS[Math.min(LEVELS.length - 1, Math.floor((value / max) * LEVELS.length))];

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="w-full max-w-4xl min-w-0 gap-0 p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h3 className="font-semibold tracking-tight">{title}</h3>
            <p className="text-sm text-muted-foreground">{period}</p>
          </div>
          <SegmentedControl
            aria-label="Metric"
            size="sm"
            options={metrics.map((item) => ({ value: item.key, label: item.label }))}
            value={metric.key}
            onValueChange={setMetricKey}
          />
        </div>

        <div className="mt-5">
          <p className="text-lg font-semibold tracking-tight sm:text-xl">
            Busiest on <span className="text-chart-1">{peakLabel}</span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            That&apos;s {peak.ratio.toFixed(1)}× a typical {PEAK_SPAN} hours. Post around{" "}
            <span className="font-medium text-foreground">
              {DAYS[peak.day]} {formatHour(peak.hour - 1)}
            </span>{" "}
            to be there before the rush.
          </p>
        </div>

        <div className="-mx-5 mt-6 overflow-x-auto px-5 [scrollbar-width:thin] sm:mx-0 sm:px-0">
          <div
            role="img"
            aria-label={`${metric.label} by weekday and hour. Busiest on ${peakLabel}.`}
            className="grid min-w-[620px] grid-cols-[2.5rem_minmax(0,1fr)_4.5rem] gap-x-3"
            onMouseLeave={() => setHovered(null)}
          >
            <span />
            <div className="grid grid-cols-8 pb-1.5 text-[11px] text-muted-foreground">
              {HOUR_LABELS.map((label) => (
                <span key={label}>{label}</span>
              ))}
            </div>
            <span />

            {metric.values.map((row, day) => (
              <div key={DAYS[day]} className="contents">
                <span className="flex items-center text-xs text-muted-foreground">{DAYS[day]}</span>
                <div className="grid grid-cols-24 gap-[3px] py-[1.5px]">
                  {row.map((value, hour) => {
                    const isPeak = day === peak.day && hour >= peak.hour && hour < peak.hour + PEAK_SPAN;
                    const isHovered = hovered?.day === day && hovered.hour === hour;
                    return (
                      <span
                        key={hour}
                        onMouseEnter={() => setHovered({ day, hour })}
                        className={cn(
                          "aspect-square rounded-[4px] transition-shadow",
                          isPeak && "ring-2 ring-foreground ring-offset-1 ring-offset-card",
                          isHovered && !isPeak && "ring-2 ring-primary/60",
                        )}
                        style={{
                          backgroundColor: `color-mix(in oklab, var(--chart-1) ${level(value)}%, var(--muted))`,
                        }}
                      />
                    );
                  })}
                </div>
                <span className="flex items-center gap-2 text-xs tabular-nums">
                  <span
                    className="h-1.5 rounded-full bg-chart-1/50"
                    style={{ width: `${Math.max(8, (dayTotals[day] / maxDay) * 28)}px` }}
                  />
                  {format(dayTotals[day])}
                </span>
              </div>
            ))}

            <span />
            <div className="mt-2 grid h-8 grid-cols-24 items-end gap-[3px]">
              {hourTotals.map((total, hour) => (
                <span
                  key={hour}
                  className="rounded-t-[3px] bg-chart-1/25"
                  style={{ height: `${Math.max(4, (total / maxHour) * 100)}%` }}
                />
              ))}
            </div>
            <span />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted-foreground">
          <span className="tabular-nums" aria-live="polite">
            {hovered ? (
              <>
                <span className="font-medium text-foreground">
                  {DAYS[hovered.day]} {formatHour(hovered.hour)}
                </span>{" "}
                · {format(metric.values[hovered.day][hovered.hour])} {metric.format === "currency" ? "" : metric.unit}
              </>
            ) : (
              "Hover any hour to see its total"
            )}
          </span>
          <span className="flex items-center gap-1.5">
            Less
            {LEVELS.map((value) => (
              <span
                key={value}
                className="size-2.5 rounded-[3px]"
                style={{ backgroundColor: `color-mix(in oklab, var(--chart-1) ${value}%, var(--muted))` }}
              />
            ))}
            More
          </span>
        </div>
      </Card>
    </section>
  );
}
