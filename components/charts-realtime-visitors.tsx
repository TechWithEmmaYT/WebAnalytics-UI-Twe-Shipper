"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Bar, BarChart } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { WorldMap } from "@/components/ui/twe-ui/world-map";
import { cn } from "@/lib/utils";

export interface LiveVisitor {
  id: string;
  page: string;
  city: string;
  country: string;
  source: string;
  lat: number;
  lng: number;
}

export interface RealtimeVisitorsProps {
  title?: ReactNode;
  visitors?: LiveVisitor[];
  arrivals?: LiveVisitor[];
  history?: number[];
  intervalMs?: number;
  className?: string;
}

const DEFAULT_VISITORS: LiveVisitor[] = [
  { id: "v1", page: "/pricing", city: "San Francisco", country: "us", source: "x.com", lat: 37.77, lng: -122.42 },
  { id: "v2", page: "/compare", city: "Amsterdam", country: "nl", source: "google.com", lat: 52.37, lng: 4.9 },
  { id: "v3", page: "/thanks", city: "Sydney", country: "au", source: "google.com", lat: -33.87, lng: 151.21 },
  { id: "v4", page: "/", city: "Tokyo", country: "jp", source: "x.com", lat: 35.68, lng: 139.69 },
  { id: "v5", page: "/changelog", city: "São Paulo", country: "br", source: "reddit.com", lat: -23.55, lng: -46.63 },
  { id: "v6", page: "/docs/quickstart", city: "Lagos", country: "ng", source: "chatgpt.com", lat: 6.52, lng: 3.38 },
  { id: "v7", page: "/pricing", city: "Toronto", country: "ca", source: "producthunt.com", lat: 43.65, lng: -79.38 },
];

const DEFAULT_ARRIVALS: LiveVisitor[] = [
  {
    id: "a1",
    page: "/blog/10k-mrr-in-9-months",
    city: "London",
    country: "gb",
    source: "news.ycombinator.com",
    lat: 51.51,
    lng: -0.13,
  },
  { id: "a2", page: "/pricing", city: "Berlin", country: "de", source: "google.com", lat: 52.52, lng: 13.4 },
  { id: "a3", page: "/", city: "Bengaluru", country: "in", source: "linkedin.com", lat: 12.97, lng: 77.59 },
  { id: "a4", page: "/features", city: "New York", country: "us", source: "claude.ai", lat: 40.71, lng: -74.01 },
  { id: "a5", page: "/docs", city: "Paris", country: "fr", source: "github.com", lat: 48.86, lng: 2.35 },
  { id: "a6", page: "/pricing", city: "Austin", country: "us", source: "x.com", lat: 30.27, lng: -97.74 },
];

const DEFAULT_HISTORY = [
  4, 6, 5, 7, 9, 6, 5, 8, 10, 7, 6, 9, 11, 8, 7, 10, 12, 9, 8, 11, 9, 7, 10, 12, 11, 9, 8, 10, 9, 7,
];

const MAX_ROWS = 7;

const CHART_CONFIG = {
  visitors: { label: "Visitors", color: "var(--chart-1)" },
} satisfies ChartConfig;

export default function RealtimeVisitors({
  title = "Realtime",
  visitors = DEFAULT_VISITORS,
  arrivals = DEFAULT_ARRIVALS,
  history = DEFAULT_HISTORY,
  intervalMs = 3200,
  className,
}: RealtimeVisitorsProps) {
  const [list, setList] = useState(visitors.slice(0, MAX_ROWS));
  const [bars, setBars] = useState(history);
  const [newestId, setNewestId] = useState<string | null>(null);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!arrivals.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setTick((value) => value + 1), intervalMs);
    return () => window.clearInterval(timer);
  }, [arrivals.length, intervalMs]);

  useEffect(() => {
    if (tick === 0) return;
    const next = arrivals[(tick - 1) % arrivals.length];
    const arrival = { ...next, id: `${next.id}-${tick}` };
    setList((current) => [arrival, ...current].slice(0, MAX_ROWS));
    setNewestId(arrival.id);
    setBars((current) => [...current.slice(1), 6 + ((tick * 7) % 7)]);
  }, [tick, arrivals]);

  const online = list.length + 2;
  const activeIndex = list.findIndex((visitor) => visitor.id === newestId);

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="grid w-full max-w-5xl gap-0 overflow-hidden p-0 shadow-xs lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div className="flex flex-col border-b p-5 lg:border-r lg:border-b-0">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="flex items-center gap-2 font-semibold tracking-tight">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
                  <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                </span>
                {title}
              </h3>
              <p className="text-xs text-muted-foreground">Visitors in the last 5 minutes</p>
            </div>
            <span className="text-4xl font-semibold tracking-tighter tabular-nums" aria-live="polite">
              {online}
            </span>
          </div>

          <ChartContainer config={CHART_CONFIG} className="mt-4 aspect-auto h-12 w-full">
            <BarChart
              data={bars.map((value) => ({ visitors: value }))}
              margin={{ top: 0, right: 0, bottom: 0, left: 0 }}
            >
              <Bar dataKey="visitors" fill="var(--color-visitors)" radius={2} isAnimationActive={false} />
            </BarChart>
          </ChartContainer>

          <p className="mt-5 text-xs font-medium text-muted-foreground">Visitors</p>
          <ul className="mt-2 grid gap-1">
            {list.map((visitor) => (
              <li
                key={visitor.id}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors duration-700",
                  visitor.id === newestId ? "bg-primary/8" : "bg-transparent",
                  visitor.id === newestId &&
                    "motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1",
                )}
              >
                <span className="grid size-7 shrink-0 place-items-center overflow-hidden rounded-full bg-muted ring-1 ring-border">
                  <img
                    src={`https://flagcdn.com/${visitor.country}.svg`}
                    alt=""
                    width={28}
                    height={28}
                    loading="lazy"
                    className="size-full object-cover"
                  />
                </span>
                <span className="min-w-0">
                  <span className="block truncate font-mono text-[13px]">{visitor.page}</span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {visitor.city} · {visitor.source}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative grid place-items-center p-6">
          <WorldMap
            aria-label={`Live visitors from ${list.map((visitor) => visitor.city).join(", ")}`}
            markers={list.map((visitor) => ({
              lat: visitor.lat,
              lng: visitor.lng,
              label: `${visitor.city} · ${visitor.page}`,
            }))}
            activeIndex={activeIndex}
          />
        </div>
      </Card>
    </section>
  );
}
