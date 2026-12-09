import type { ReactNode } from "react";
import { Bar, BarChart, XAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { cn } from "@/lib/utils";

export interface PurchaseStat {
  label: string;
  value: string;
  hint: string;
}

export interface TimeBucket {
  label: string;
  customers: number;
}

export interface PageShare {
  path: string;
  share: number;
}

export interface PathToPurchaseProps {
  title?: ReactNode;
  period?: ReactNode;
  stats?: PurchaseStat[];
  buckets?: TimeBucket[];
  pages?: PageShare[];
  className?: string;
}

const DEFAULT_STATS: PurchaseStat[] = [
  { label: "Median time to buy", value: "2.4 days", hint: "from their first visit" },
  { label: "Median visits", value: "3 visits", hint: "before paying" },
  { label: "Buy on the first visit", value: "29%", hint: "62 of 210 customers" },
  { label: "Pages before buying", value: "5", hint: "median" },
];

const DEFAULT_BUCKETS: TimeBucket[] = [
  { label: "Same visit", customers: 62 },
  { label: "Same day", customers: 12 },
  { label: "1–3 days", customers: 58 },
  { label: "4–7 days", customers: 31 },
  { label: "1–2 weeks", customers: 22 },
  { label: "2–4 weeks", customers: 15 },
  { label: "1–3 months", customers: 8 },
  { label: "3+ months", customers: 2 },
];

const DEFAULT_PAGES: PageShare[] = [
  { path: "/pricing", share: 99 },
  { path: "/", share: 64 },
  { path: "/features", share: 58 },
  { path: "/docs", share: 41 },
  { path: "/blog/10k-mrr-in-9-months", share: 33 },
  { path: "/changelog", share: 27 },
];

const CHART_CONFIG = {
  customers: { label: "Customers", color: "var(--chart-1)" },
} satisfies ChartConfig;

export default function PathToPurchase({
  title = "Path to purchase",
  period = "Customers from the last 90 days, traced back to their first visit",
  stats = DEFAULT_STATS,
  buckets = DEFAULT_BUCKETS,
  pages = DEFAULT_PAGES,
  className,
}: PathToPurchaseProps) {
  const total = buckets.reduce((sum, bucket) => sum + bucket.customers, 0);

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="w-full max-w-4xl gap-0 p-5 shadow-xs sm:p-6">
        <h3 className="font-semibold tracking-tight">{title}</h3>
        <p className="text-sm text-muted-foreground">{period}</p>

        <dl className="mt-5 grid grid-cols-2 gap-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-muted/60 p-4">
              <dt className="text-xs text-muted-foreground">{stat.label}</dt>
              <dd className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">{stat.value}</dd>
              <dd className="mt-0.5 text-xs text-muted-foreground">{stat.hint}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <h4 className="text-xs font-medium text-muted-foreground">Time from first visit to purchase</h4>
            <ChartContainer config={CHART_CONFIG} className="mt-3 aspect-auto h-56 w-full">
              <BarChart data={buckets} margin={{ top: 0, right: 0, left: 0, bottom: 0 }} barCategoryGap={4}>
                <XAxis
                  xAxisId="count"
                  dataKey="label"
                  orientation="top"
                  tickLine={false}
                  axisLine={false}
                  interval={0}
                  tickMargin={6}
                  tick={{ className: "fill-foreground! font-semibold" }}
                  tickFormatter={(_, index) => String(buckets[index]?.customers ?? "")}
                />
                <XAxis
                  dataKey="label"
                  tickLine={false}
                  axisLine={false}
                  interval={0}
                  tickMargin={8}
                  height={36}
                  tick={<BucketTick />}
                />
                <ChartTooltip
                  cursor={false}
                  content={
                    <ChartTooltipContent
                      hideIndicator
                      formatter={(value) => (
                        <div className="flex w-full items-center justify-between gap-4">
                          <span className="text-muted-foreground">Customers</span>
                          <span className="font-mono font-medium text-foreground tabular-nums">
                            {value} · {Math.round((Number(value) / total) * 100)}%
                          </span>
                        </div>
                      )}
                    />
                  }
                />
                <Bar
                  dataKey="customers"
                  fill="var(--color-customers)"
                  radius={6}
                  background={{ fill: "var(--muted)", radius: 6 }}
                />
              </BarChart>
            </ChartContainer>
          </div>

          <div>
            <h4 className="text-xs font-medium text-muted-foreground">Pages they saw before paying</h4>
            <ul className="mt-3 grid gap-3.5">
              {pages.map((page) => (
                <li key={page.path} className="grid grid-cols-[minmax(0,1fr)_7rem_2.75rem] items-center gap-3 text-sm">
                  <span className="truncate font-mono text-[13px]">{page.path}</span>
                  <span className="h-1.5 overflow-hidden rounded-full bg-muted">
                    <span className="block h-full rounded-full bg-chart-1" style={{ width: `${page.share}%` }} />
                  </span>
                  <span className="text-right font-medium tabular-nums">{page.share}%</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Card>
    </section>
  );
}

function BucketTick({ x, y, payload }: { x?: number; y?: number; payload?: { value: string } }) {
  const [first, ...rest] = (payload?.value ?? "").split(" ");

  return (
    <text x={x} y={y} textAnchor="middle" className="fill-muted-foreground text-[11px]">
      <tspan x={x} dy="0.71em">
        {first}
      </tspan>
      {rest.length > 0 && (
        <tspan x={x} dy="1.25em">
          {rest.join(" ")}
        </tspan>
      )}
    </text>
  );
}
