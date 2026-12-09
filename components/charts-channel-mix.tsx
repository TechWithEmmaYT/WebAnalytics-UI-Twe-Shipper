"use client";

import { useState, type ReactNode } from "react";
import { Cell, Label, Pie, PieChart } from "recharts";
import { Card } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart";
import { cn } from "@/lib/utils";

export interface ChannelLogo {
  name: string;
  src: string;
  isDark?: boolean;
}

export interface Channel {
  key: string;
  label: string;
  visits: number;
  change: number;
  color: string;
  logos?: ChannelLogo[];
}

export interface ChannelMixProps {
  title?: ReactNode;
  period?: ReactNode;
  channels?: Channel[];
  className?: string;
}

const logo = (name: string, slug: string, isDark = false): ChannelLogo => ({
  name,
  src: `https://cdn.svglogos.dev/logos/${slug}.svg`,
  isDark,
});

const DEFAULT_CHANNELS: Channel[] = [
  {
    key: "search",
    label: "Organic search",
    visits: 18320,
    change: 6.2,
    color: "var(--chart-1)",
    logos: [logo("Google", "google-icon"), logo("Bing", "bing"), logo("DuckDuckGo", "duckduckgo")],
  },
  { key: "direct", label: "Direct", visits: 10610, change: 2.4, color: "var(--chart-2)" },
  {
    key: "social",
    label: "Social",
    visits: 8195,
    change: 14.8,
    color: "var(--chart-3)",
    logos: [logo("X", "x", true), logo("LinkedIn", "linkedin-icon"), logo("Reddit", "reddit-icon")],
  },
  {
    key: "ai",
    label: "AI assistants",
    visits: 5302,
    change: 61.5,
    color: "var(--chart-4)",
    logos: [logo("ChatGPT", "openai-icon", true), logo("Claude", "claude-icon"), logo("Perplexity", "perplexity-icon")],
  },
  { key: "referral", label: "Referral", visits: 3857, change: -3.1, color: "var(--chart-5)" },
  { key: "email", label: "Email", visits: 1926, change: 8.9, color: "var(--muted-foreground)" },
];

function formatCompact(value: number, prefix = "") {
  const abs = Math.abs(value);
  const [scaled, suffix] = abs >= 1e6 ? [abs / 1e6, "M"] : abs >= 1e3 ? [abs / 1e3, "K"] : [abs, ""];
  return `${value < 0 ? "-" : ""}${prefix}${Number(scaled.toFixed(1))}${suffix}`;
}

export default function ChannelMix({
  title = "Traffic channels",
  period = "Last 30 days",
  channels = DEFAULT_CHANNELS,
  className,
}: ChannelMixProps) {
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const total = channels.reduce((sum, channel) => sum + channel.visits, 0);
  const active = channels.find((channel) => channel.key === activeKey);
  const number = new Intl.NumberFormat("en-US");

  const chartConfig = Object.fromEntries(
    channels.map((channel) => [channel.key, { label: channel.label, color: channel.color }]),
  ) satisfies ChartConfig;

  return (
    <section className={cn("grid w-full place-items-center bg-muted/40 px-4 py-10 sm:p-10", className)}>
      <Card className="@container w-full max-w-3xl gap-0 p-5 shadow-xs sm:p-6">
        <h3 className="font-semibold tracking-tight">{title}</h3>
        <p className="text-sm text-muted-foreground">{period}</p>

        <div className="mt-4 grid items-center gap-6 @xl:grid-cols-[11rem_minmax(0,1fr)] @3xl:grid-cols-[14rem_minmax(0,1fr)]">
          <ChartContainer config={chartConfig} className="mx-auto aspect-square w-full max-w-44 @3xl:max-w-56">
            <PieChart>
              <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel nameKey="key" />} />
              <Pie
                data={channels}
                dataKey="visits"
                nameKey="key"
                innerRadius="68%"
                outerRadius="100%"
                paddingAngle={2}
                cornerRadius={4}
                strokeWidth={0}
                onMouseLeave={() => setActiveKey(null)}
              >
                {channels.map((channel) => (
                  <Cell
                    key={channel.key}
                    fill={`var(--color-${channel.key})`}
                    fillOpacity={activeKey && activeKey !== channel.key ? 0.25 : 1}
                    onMouseEnter={() => setActiveKey(channel.key)}
                    className="transition-[fill-opacity] duration-200"
                  />
                ))}
                <Label
                  content={({ viewBox }) => {
                    if (!viewBox || !("cx" in viewBox)) return null;
                    return (
                      <text x={viewBox.cx} y={viewBox.cy} textAnchor="middle" dominantBaseline="middle">
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy ?? 0) - 8}
                          className="fill-foreground text-2xl font-semibold"
                        >
                          {formatCompact(active ? active.visits : total)}
                        </tspan>
                        <tspan x={viewBox.cx} y={(viewBox.cy ?? 0) + 14} className="fill-muted-foreground text-xs">
                          {active ? active.label : "visits"}
                        </tspan>
                      </text>
                    );
                  }}
                />
              </Pie>
            </PieChart>
          </ChartContainer>

          <ul className="grid gap-0.5" onMouseLeave={() => setActiveKey(null)}>
            {channels.map((channel) => {
              const share = (channel.visits / total) * 100;
              const isDimmed = activeKey !== null && activeKey !== channel.key;
              return (
                <li
                  key={channel.key}
                  onMouseEnter={() => setActiveKey(channel.key)}
                  className={cn(
                    "grid grid-cols-[minmax(0,1fr)_auto_3.25rem] items-center gap-3 rounded-lg px-2.5 py-2 text-sm transition-opacity",
                    isDimmed && "opacity-45",
                    activeKey === channel.key && "bg-muted/60",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-2.5">
                    <span className="size-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: channel.color }} />
                    <span className="truncate font-medium">{channel.label}</span>
                    {channel.logos && (
                      <span className="hidden -space-x-1 @md:flex">
                        {channel.logos.map((item) => (
                          <span
                            key={item.name}
                            title={item.name}
                            className="grid size-4 place-items-center rounded-full bg-background ring-1 ring-border"
                          >
                            <img
                              src={item.src}
                              alt={item.name}
                              width={10}
                              height={10}
                              loading="lazy"
                              className={cn("size-2.5", item.isDark && "dark:invert")}
                            />
                          </span>
                        ))}
                      </span>
                    )}
                  </span>
                  <span className="text-right tabular-nums">
                    {number.format(channel.visits)}
                    <span
                      className={cn(
                        "ml-2 text-xs",
                        channel.change >= 0
                          ? "text-emerald-600 dark:text-emerald-400"
                          : "text-rose-600 dark:text-rose-400",
                      )}
                    >
                      {channel.change > 0 ? "+" : ""}
                      {channel.change}%
                    </span>
                  </span>
                  <span className="text-right text-muted-foreground tabular-nums">{share.toFixed(1)}%</span>
                </li>
              );
            })}
          </ul>
        </div>
      </Card>
    </section>
  );
}
