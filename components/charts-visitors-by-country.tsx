"use client";

import { useState, type ReactNode } from "react";
import { Card } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/twe-ui/segmented-control";
import { WorldMap } from "@/components/ui/twe-ui/world-map";
import { cn } from "@/lib/utils";

export interface CountryStat {
  code: string;
  name: string;
  visitors: number;
  revenue: number;
}

export interface VisitorsByCountryProps {
  title?: ReactNode;
  period?: ReactNode;
  countries?: CountryStat[];
  currency?: string;
  className?: string;
}

type Metric = "visitors" | "revenue";

const DEFAULT_COUNTRIES: CountryStat[] = [
  { code: "US", name: "United States", visitors: 18420, revenue: 8340 },
  { code: "GB", name: "United Kingdom", visitors: 5210, revenue: 2915 },
  { code: "DE", name: "Germany", visitors: 4380, revenue: 2260 },
  { code: "IN", name: "India", visitors: 6930, revenue: 1690 },
  { code: "CA", name: "Canada", visitors: 2870, revenue: 1384 },
  { code: "FR", name: "France", visitors: 2410, revenue: 1102 },
  { code: "BR", name: "Brazil", visitors: 2190, revenue: 486 },
  { code: "NL", name: "Netherlands", visitors: 1630, revenue: 912 },
  { code: "AU", name: "Australia", visitors: 1480, revenue: 838 },
  { code: "NG", name: "Nigeria", visitors: 1320, revenue: 214 },
  { code: "JP", name: "Japan", visitors: 1190, revenue: 655 },
  { code: "ES", name: "Spain", visitors: 980, revenue: 341 },
  { code: "MX", name: "Mexico", visitors: 860, revenue: 198 },
  { code: "SE", name: "Sweden", visitors: 740, revenue: 402 },
  { code: "ZA", name: "South Africa", visitors: 610, revenue: 127 },
  { code: "SG", name: "Singapore", visitors: 590, revenue: 366 },
  { code: "PL", name: "Poland", visitors: 540, revenue: 158 },
  { code: "ID", name: "Indonesia", visitors: 520, revenue: 61 },
  { code: "KE", name: "Kenya", visitors: 310, revenue: 44 },
  { code: "AR", name: "Argentina", visitors: 280, revenue: 52 },
];

const LIST_SIZE = 7;
const LEGEND_STEPS = [18, 38, 58, 78, 100];

export default function VisitorsByCountry({
  title = "Visitors by country",
  period = "Last 30 days",
  countries = DEFAULT_COUNTRIES,
  currency = "USD",
  className,
}: VisitorsByCountryProps) {
  const [metric, setMetric] = useState<Metric>("visitors");
  const [activeCode, setActiveCode] = useState<string | null>(null);
  const number = new Intl.NumberFormat("en-US");
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 });
  const format = (value: number) => (metric === "revenue" ? money.format(value) : number.format(value));

  const sorted = [...countries].sort((a, b) => b[metric] - a[metric]);
  const total = countries.reduce((sum, country) => sum + country[metric], 0);
  const data = Object.fromEntries(countries.map((country) => [country.code, country[metric]]));
  const active = countries.find((country) => country.code === activeCode);
  const top = sorted.slice(0, LIST_SIZE);
  const max = sorted[0]?.[metric] ?? 1;

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="grid w-full max-w-5xl gap-0 overflow-hidden p-0 shadow-xs lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="flex flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 className="font-semibold tracking-tight">{title}</h3>
              <p className="text-sm text-muted-foreground">
                {period} · {countries.length} countries
              </p>
            </div>
            <SegmentedControl
              aria-label="Metric"
              size="sm"
              options={[
                { value: "visitors", label: "Visitors" },
                { value: "revenue", label: "Revenue" },
              ]}
              value={metric}
              onValueChange={setMetric}
            />
          </div>

          <div className="relative mt-4 flex-1">
            <WorldMap
              data={data}
              activeCountry={activeCode}
              onCountryHover={setActiveCode}
              formatValue={format}
              aria-label={`${title}: ${top.map((country) => `${country.name} ${format(country[metric])}`).join(", ")}`}
            />
            <div className="pointer-events-none absolute bottom-0 left-0 hidden min-h-11 sm:block rounded-lg border bg-background/90 px-3 py-2 text-xs shadow-xs backdrop-blur">
              {active ? (
                <>
                  <p className="font-medium">{active.name}</p>
                  <p className="text-muted-foreground tabular-nums">
                    {format(active[metric])} · {((active[metric] / total) * 100).toFixed(1)}% of total
                  </p>
                </>
              ) : (
                <>
                  <p className="font-medium">Hover a country</p>
                  <p className="text-muted-foreground">to see its {metric}</p>
                </>
              )}
            </div>
          </div>

          <div className="mt-4 flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
            Fewer
            {LEGEND_STEPS.map((step) => (
              <span
                key={step}
                className="h-2 w-5 rounded-[3px]"
                style={{
                  backgroundColor: `color-mix(in oklab, var(--chart-1) ${step}%, color-mix(in oklab, var(--muted-foreground) 16%, var(--background)))`,
                }}
              />
            ))}
            More
          </div>
        </div>

        <div className="border-t p-5 sm:p-6 lg:border-t-0 lg:border-l">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-muted-foreground">Total {metric}</span>
            <span className="text-xl font-semibold tracking-tight tabular-nums">{format(total)}</span>
          </div>
          <ul className="mt-4 grid gap-1" onMouseLeave={() => setActiveCode(null)}>
            {top.map((country) => (
              <li
                key={country.code}
                onMouseEnter={() => setActiveCode(country.code)}
                className={cn(
                  "relative flex h-9 items-center gap-2.5 rounded-md px-2.5 text-sm transition-colors",
                  activeCode === country.code && "bg-muted/70",
                )}
              >
                <span
                  aria-hidden
                  className="absolute inset-y-1 left-0 rounded-md bg-chart-1/10"
                  style={{ width: `${(country[metric] / max) * 100}%` }}
                />
                <img
                  src={`https://flagcdn.com/${country.code.toLowerCase()}.svg`}
                  alt=""
                  width={18}
                  height={13}
                  loading="lazy"
                  className="relative h-3.5 w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-border"
                />
                <span className="relative min-w-0 flex-1 truncate">{country.name}</span>
                <span className="relative font-medium tabular-nums">{format(country[metric])}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 px-1 text-xs text-muted-foreground">
            +{countries.length - top.length} more countries ·{" "}
            {format(sorted.slice(LIST_SIZE).reduce((sum, country) => sum + country[metric], 0))}
          </p>
        </div>
      </Card>
    </section>
  );
}
