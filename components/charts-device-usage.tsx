"use client";

import { useId, useState, type ReactNode } from "react";
import { Bar, BarChart, LabelList, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { SegmentedControl } from "@/components/ui/twe-ui/segmented-control";
import { cn } from "@/lib/utils";

export interface UsageRow {
  name: string;
  share: number;
  visitors: number;
}

export interface UsageGroup {
  key: string;
  label: string;
  rows: UsageRow[];
}

export interface DeviceUsageProps {
  title?: ReactNode;
  period?: ReactNode;
  total?: number;
  change?: number;
  groups?: UsageGroup[];
  insight?: ReactNode;
  className?: string;
}

const TOTAL_VISITORS = 21470;

const rows = (items: [string, number][]): UsageRow[] =>
  items.map(([name, share]) => ({ name, share, visitors: Math.round((TOTAL_VISITORS * share) / 100) }));

const DEFAULT_GROUPS: UsageGroup[] = [
  {
    key: "os",
    label: "OS",
    rows: rows([
      ["macOS", 41],
      ["Windows", 27],
      ["iOS", 18],
      ["Android", 11],
      ["Linux", 3],
    ]),
  },
  {
    key: "browser",
    label: "Browser",
    rows: rows([
      ["Chrome", 57],
      ["Safari", 25],
      ["Edge", 8],
      ["Firefox", 6],
      ["Arc", 4],
    ]),
  },
  {
    key: "device",
    label: "Device",
    rows: rows([
      ["Desktop", 64],
      ["Mobile", 32],
      ["Tablet", 4],
    ]),
  },
];

const DEFAULT_INSIGHT = "Desktop visitors convert 2.3× better than mobile this month.";

const CHART_CONFIG = {
  share: { label: "Share", color: "var(--chart-1)" },
} satisfies ChartConfig;

export default function DeviceUsage({
  title = "Devices",
  period = "This month",
  total = TOTAL_VISITORS,
  change = 8.2,
  groups = DEFAULT_GROUPS,
  insight = DEFAULT_INSIGHT,
  className,
}: DeviceUsageProps) {
  const [groupKey, setGroupKey] = useState(groups[0]?.key);
  const patternId = useId().replace(/:/g, "");
  const group = groups.find((item) => item.key === groupKey) ?? groups[0];
  const number = new Intl.NumberFormat("en-US");

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="w-full max-w-xl gap-0 p-5 shadow-xs sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold tracking-tight">{title}</h3>
            <p className="text-sm text-muted-foreground">{period}</p>
          </div>
          <SegmentedControl
            aria-label="Group by"
            size="sm"
            options={groups.map((item) => ({ value: item.key, label: item.label }))}
            value={group.key}
            onValueChange={setGroupKey}
          />
        </div>

        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl font-semibold tracking-tight tabular-nums">{number.format(total)}</span>
          <span
            className={cn(
              "text-xs font-medium tabular-nums",
              change >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
            )}
          >
            {change > 0 ? "+" : ""}
            {change}%
          </span>
          <span className="text-xs text-muted-foreground">visitors</span>
        </div>

        <ChartContainer
          config={CHART_CONFIG}
          className="mt-4 aspect-auto w-full"
          style={{ height: `${group.rows.length * 44 + 8}px` }}
        >
          <BarChart
            data={group.rows}
            layout="vertical"
            margin={{ top: 0, right: 44, bottom: 0, left: 0 }}
            barCategoryGap={10}
          >
            <defs>
              <pattern
                id={`${patternId}-hatch`}
                width="6"
                height="6"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="6" height="6" fill="var(--color-share)" fillOpacity={0.18} />
                <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-share)" strokeOpacity={0.55} strokeWidth={2.5} />
              </pattern>
            </defs>
            <XAxis type="number" domain={[0, 100]} hide />
            <YAxis
              type="category"
              dataKey="name"
              width={72}
              tickLine={false}
              axisLine={false}
              tick={{ className: "fill-foreground! text-[13px]" }}
            />
            <ChartTooltip
              cursor={false}
              content={
                <ChartTooltipContent
                  hideIndicator
                  formatter={(value, _, item) => (
                    <div className="flex w-full items-center justify-between gap-4">
                      <span className="text-muted-foreground">{number.format(item.payload.visitors)} visitors</span>
                      <span className="font-mono font-medium text-foreground tabular-nums">{value}%</span>
                    </div>
                  )}
                />
              }
            />
            <Bar
              dataKey="share"
              background={{ fill: "var(--muted)", radius: 6 }}
              radius={6}
              shape={(props: { x?: number; y?: number; width?: number; height?: number }) => {
                const { x = 0, y = 0, width = 0, height = 0 } = props;
                return (
                  <g>
                    <rect x={x} y={y} width={width} height={height} rx={6} fill={`url(#${patternId}-hatch)`} />
                    <rect
                      x={Math.max(x, x + width - 3)}
                      y={y - 3}
                      width={3}
                      height={height + 6}
                      rx={1.5}
                      fill="var(--color-share)"
                    />
                  </g>
                );
              }}
            >
              <LabelList
                dataKey="share"
                position="right"
                offset={10}
                className="fill-foreground text-xs font-medium tabular-nums"
                formatter={(value: unknown) => `${value}%`}
              />
            </Bar>
          </BarChart>
        </ChartContainer>

        {insight && <p className="mt-4 border-t pt-4 text-xs text-muted-foreground">{insight}</p>}
      </Card>
    </section>
  );
}
