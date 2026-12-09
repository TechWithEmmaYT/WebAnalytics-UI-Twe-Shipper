"use client";

import { useMemo, useState, type ReactNode } from "react";
import { ArrowDown, Search } from "lucide-react";
import { Line, LineChart, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, type ChartConfig } from "@/components/ui/chart";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { SegmentedControl } from "@/components/ui/twe-ui/segmented-control";
import { cn } from "@/lib/utils";

export interface PageRow {
  title: string;
  path: string;
  views: number;
  sessions: number;
  change: number;
  bounce: number;
  duration: number;
  revenue: number;
  trend: number[];
}

export interface PageKpi {
  label: string;
  value: string;
  change: number;
  goodWhenDown?: boolean;
}

export interface TopPagesProps {
  title?: ReactNode;
  period?: ReactNode;
  kpis?: PageKpi[];
  pages?: PageRow[];
  currency?: string;
  className?: string;
}

type SortKey = "views" | "sessions" | "revenue";

const DEFAULT_KPIS: PageKpi[] = [
  { label: "Pageviews", value: "48,210", change: 7.5 },
  { label: "Sessions", value: "31,964", change: 11.2 },
  { label: "Avg. bounce", value: "44%", change: 1.4, goodWhenDown: true },
  { label: "Avg. duration", value: "1m 43s", change: 6 },
  { label: "Revenue", value: "$19,396", change: 24.6 },
];

const DEFAULT_PAGES: PageRow[] = [
  {
    title: "Home",
    path: "/",
    views: 14820,
    sessions: 11904,
    change: 13,
    bounce: 43,
    duration: 80,
    revenue: 3120,
    trend: [52, 55, 54, 58, 57, 60, 59, 63, 66, 64],
  },
  {
    title: "Pricing",
    path: "/pricing",
    views: 7756,
    sessions: 6188,
    change: 18,
    bounce: 31,
    duration: 75,
    revenue: 9840,
    trend: [30, 33, 31, 36, 35, 34, 39, 41, 40, 46],
  },
  {
    title: "How we hit $10k MRR in 9 months",
    path: "/blog/10k-mrr-in-9-months",
    views: 6412,
    sessions: 5380,
    change: 41,
    bounce: 36,
    duration: 218,
    revenue: 2214,
    trend: [8, 9, 9, 10, 14, 22, 31, 29, 33, 35],
  },
  {
    title: "Features",
    path: "/features",
    views: 5318,
    sessions: 4472,
    change: 9,
    bounce: 39,
    duration: 62,
    revenue: 1890,
    trend: [24, 23, 25, 24, 26, 27, 26, 28, 27, 29],
  },
  {
    title: "Docs · Quickstart",
    path: "/docs/quickstart",
    views: 4261,
    sessions: 3104,
    change: 16,
    bounce: 58,
    duration: 142,
    revenue: 0,
    trend: [18, 19, 18, 20, 22, 21, 23, 22, 24, 25],
  },
  {
    title: "Compare with the old way",
    path: "/compare",
    views: 2638,
    sessions: 2203,
    change: -4,
    bounce: 54,
    duration: 112,
    revenue: 1272,
    trend: [16, 15, 16, 14, 15, 13, 14, 13, 12, 13],
  },
  {
    title: "Changelog",
    path: "/changelog",
    views: 2177,
    sessions: 1642,
    change: 6,
    bounce: 59,
    duration: 94,
    revenue: 0,
    trend: [10, 11, 10, 12, 11, 12, 13, 12, 13, 13],
  },
];

const SPARK_CONFIG = { value: { label: "Views", color: "var(--chart-1)" } } satisfies ChartConfig;

const COLUMNS: { key: SortKey; label: string }[] = [
  { key: "views", label: "Views" },
  { key: "sessions", label: "Sessions" },
  { key: "revenue", label: "Revenue" },
];

function formatDuration(seconds: number) {
  return seconds >= 60 ? `${Math.floor(seconds / 60)}m ${seconds % 60}s` : `${seconds}s`;
}

export default function TopPages({
  title = "Pages",
  period = "Last 30 days",
  kpis = DEFAULT_KPIS,
  pages = DEFAULT_PAGES,
  currency = "USD",
  className,
}: TopPagesProps) {
  const [label, setLabel] = useState<"title" | "path">("title");
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("views");
  const number = new Intl.NumberFormat("en-US");
  const money = new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 });

  const rows = useMemo(() => {
    const search = query.trim().toLowerCase();
    return pages
      .filter((page) => !search || `${page.title} ${page.path}`.toLowerCase().includes(search))
      .sort((a, b) => b[sortKey] - a[sortKey]);
  }, [pages, query, sortKey]);

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="w-full max-w-5xl gap-0 overflow-hidden p-0 shadow-xs">
        <div className="flex items-start justify-between gap-4 px-5 pt-5 pb-4 sm:px-6">
          <div>
            <h3 className="font-semibold tracking-tight">{title}</h3>
            <p className="text-sm text-muted-foreground">{period}</p>
          </div>
          <SegmentedControl
            aria-label="Show pages by"
            size="sm"
            options={[
              { value: "title", label: "Title" },
              { value: "path", label: "URL" },
            ]}
            value={label}
            onValueChange={setLabel}
          />
        </div>

        <dl className="grid grid-cols-2 border-y sm:grid-cols-3 lg:grid-cols-5">
          {kpis.map((kpi) => {
            const isGood = kpi.goodWhenDown ? kpi.change <= 0 : kpi.change >= 0;
            return (
              <div key={kpi.label} className="border-r border-b px-5 py-4 last:border-r-0 sm:px-6 lg:border-b-0">
                <dt className="text-xs text-muted-foreground">{kpi.label}</dt>
                <dd className="mt-1 text-xl font-semibold tracking-tight tabular-nums">{kpi.value}</dd>
                <dd
                  className={cn(
                    "mt-0.5 text-xs tabular-nums",
                    isGood ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
                  )}
                >
                  {kpi.change > 0 ? "+" : ""}
                  {kpi.change}%
                </dd>
              </div>
            );
          })}
        </dl>

        <div className="flex items-center justify-between gap-3 px-5 py-3 sm:px-6">
          <span className="text-sm font-medium">All pages</span>
          <div className="relative w-full max-w-56">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search pages..."
              aria-label="Search pages"
              className="h-8 pl-8 text-sm"
            />
          </div>
        </div>

        <Table className="min-w-[760px]">
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-5 sm:pl-6">Page</TableHead>
              <TableHead className="w-32">Trend</TableHead>
              {COLUMNS.slice(0, 2).map((column) => (
                <SortableHead key={column.key} column={column} sortKey={sortKey} onSort={setSortKey} />
              ))}
              <TableHead className="text-right">Bounce</TableHead>
              <TableHead className="text-right">Duration</TableHead>
              <SortableHead column={COLUMNS[2]} sortKey={sortKey} onSort={setSortKey} className="pr-5 sm:pr-6" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((page) => (
              <TableRow key={page.path}>
                <TableCell className="max-w-72 pl-5 sm:pl-6">
                  {label === "title" ? (
                    <div className="min-w-0">
                      <p className="truncate font-medium">{page.title}</p>
                      <p className="truncate font-mono text-xs text-muted-foreground">{page.path}</p>
                    </div>
                  ) : (
                    <p className="truncate font-mono text-[13px]">{page.path}</p>
                  )}
                </TableCell>
                <TableCell>
                  <ChartContainer config={SPARK_CONFIG} className="aspect-auto h-8 w-28">
                    <LineChart
                      data={page.trend.map((value) => ({ value }))}
                      margin={{ top: 3, right: 3, bottom: 3, left: 3 }}
                    >
                      <YAxis hide domain={["dataMin", "dataMax"]} />
                      <Line
                        dataKey="value"
                        type="monotone"
                        stroke={page.change < 0 ? "var(--muted-foreground)" : "var(--color-value)"}
                        strokeWidth={1.5}
                        dot={false}
                        isAnimationActive={false}
                        activeDot={false}
                      />
                    </LineChart>
                  </ChartContainer>
                </TableCell>
                <TableCell className="text-right tabular-nums">{number.format(page.views)}</TableCell>
                <TableCell className="text-right tabular-nums">
                  {number.format(page.sessions)}{" "}
                  <span
                    className={cn(
                      "text-xs",
                      page.change >= 0 ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400",
                    )}
                  >
                    {page.change > 0 ? "+" : ""}
                    {page.change}%
                  </span>
                </TableCell>
                <TableCell className="text-right tabular-nums">{page.bounce}%</TableCell>
                <TableCell className="text-right tabular-nums">{formatDuration(page.duration)}</TableCell>
                <TableCell className="pr-5 text-right font-medium tabular-nums sm:pr-6">
                  {page.revenue ? money.format(page.revenue) : <span className="text-muted-foreground">—</span>}
                </TableCell>
              </TableRow>
            ))}
            {rows.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={7} className="py-10 text-center text-sm text-muted-foreground">
                  No pages match &ldquo;{query}&rdquo;
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </section>
  );
}

function SortableHead({
  column,
  sortKey,
  onSort,
  className,
}: {
  column: { key: SortKey; label: string };
  sortKey: SortKey;
  onSort: (key: SortKey) => void;
  className?: string;
}) {
  const isActive = column.key === sortKey;

  return (
    <TableHead aria-sort={isActive ? "descending" : "none"} className={cn("text-right", className)}>
      <button
        type="button"
        onClick={() => onSort(column.key)}
        className={cn(
          "inline-flex items-center gap-1 rounded-sm outline-none hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50",
          isActive && "text-foreground",
        )}
      >
        {column.label}
        <ArrowDown className={cn("size-3 transition-opacity", isActive ? "opacity-100" : "opacity-0")} />
      </button>
    </TableHead>
  );
}
