"use client";

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  Bell,
  Bot,
  CircleDollarSign,
  Clock,
  Filter,
  Globe,
  Mail,
  Route,
  Share2,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { LiveDot } from "@/components/app/live-dot";
import { Badge } from "@/components/ui/badge";
import { FrameRow } from "@/components/ui/twe-ui/frame-lines";
import { WorldMap } from "@/components/ui/twe-ui/world-map";
import { cn } from "@/lib/utils";
import { features, hero } from "./data";
import { Agents } from "./agents";
import { SectionHeading } from "./section-heading";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

function Cell({
  label,
  title,
  description,
  className,
  visualClassName,
  children,
}: {
  label: string;
  title: string;
  description: string;
  className?: string;
  visualClassName?: string;
  children: ReactNode;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={cn("flex min-w-0 flex-col border-b border-dashed lg:border-r", className)}
    >
      <div className={cn("relative min-h-56 flex-1 overflow-hidden p-5 sm:p-6", visualClassName)}>{children}</div>
      <div className="border-t border-dashed p-5 sm:p-6">
        <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">{label}</p>
        <h3 className="mt-2 text-base font-semibold tracking-tight">{title}</h3>
        <p className="mt-1 text-[13px] text-muted-foreground">{description}</p>
      </div>
    </motion.article>
  );
}

function RevenueVisual() {
  const max = Math.max(...hero.sources.map((source) => source.revenue));
  return (
    <div className="grid h-full gap-4">
      <div className="flex flex-wrap gap-1.5">
        {features.providers.map((provider) => (
          <Badge key={provider} variant="outline" hasDot className="text-foreground">
            {provider}
          </Badge>
        ))}
      </div>
      <ul className="grid gap-2">
        {hero.sources.map((source, index) => (
          <li key={source.name} className="grid grid-cols-[8.5rem_minmax(0,1fr)_4.5rem] items-center gap-3 text-[13px]">
            <span className="truncate font-mono text-[12px] text-muted-foreground">{source.name}</span>
            <span className="h-5 bg-muted">
              <motion.span
                className="block h-full bg-foreground/85 data-[top=true]:bg-emerald-500"
                data-top={index === 0}
                initial={{ width: 0 }}
                whileInView={{ width: `${(source.revenue / max) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.1 + index * 0.08, ease: "easeOut" }}
              />
            </span>
            <span className="text-right font-semibold tabular-nums">{money.format(source.revenue)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RealtimeVisual() {
  const reduceMotion = useReducedMotion();
  const [online, setOnline] = useState(38);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setOnline((value) => Math.max(31, Math.min(46, value + Math.round(Math.random() * 4 - 2))));
      setActive((value) => (value + 1) % features.realtime.markers.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  return (
    <>
      <div className="relative z-10 flex items-center gap-2">
        <LiveDot />
        <span className="text-2xl font-semibold tracking-tight tabular-nums">{online}</span>
        <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">online now</span>
      </div>
      <WorldMap
        aria-label="Live visitors on a world map"
        markers={features.realtime.markers}
        activeIndex={active}
        className="mt-2 w-full"
      />
    </>
  );
}

function FunnelVisual() {
  return (
    <ol className="grid h-full content-center gap-2.5">
      {features.funnel.steps.map((step, index) => (
        <li key={step.label} className="grid grid-cols-[4.5rem_minmax(0,1fr)_3.5rem] items-center gap-3">
          <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">{step.label}</span>
          <span className="h-6 bg-muted">
            <motion.span
              className={cn("block h-full", index === features.funnel.steps.length - 1 ? "bg-emerald-500" : "bg-foreground/80")}
              initial={{ width: 0 }}
              whileInView={{ width: `${Math.max(step.value, 3)}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.12, ease: "easeOut" }}
            />
          </span>
          <span className="text-right text-[13px] font-semibold tabular-nums">{step.value}%</span>
        </li>
      ))}
    </ol>
  );
}

const channelIcons: Record<string, string> = {
  Slack: "https://www.google.com/s2/favicons?domain=slack.com&sz=64",
  Telegram: "https://www.google.com/s2/favicons?domain=telegram.org&sz=64",
};

const kindStyles: Record<string, string> = {
  Sale: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  Spike: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  Digest: "text-muted-foreground",
};

const alertTimes = ["now", "2m", "9m"];

function ChannelIcon({ channel }: { channel: string }) {
  const src = channelIcons[channel];
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-md border bg-background">
      {src ? (
        <img src={src} alt="" width={16} height={16} className="size-4 object-contain" />
      ) : (
        <Mail aria-hidden className="size-4 text-muted-foreground" />
      )}
    </span>
  );
}

function AlertsVisual() {
  const reduceMotion = useReducedMotion();
  const [tick, setTick] = useState(0);
  const items = features.alerts.items;

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setTick((value) => value + 1), 2800);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const visible = alertTimes.map((time, index) => {
    const sequence = tick - index;
    return { ...items[((sequence % items.length) + items.length) % items.length], time, key: sequence };
  });

  return (
    <div className="overflow-hidden rounded-md border bg-background">
      <div className="flex items-center justify-between border-b px-3 py-2">
        <span className="flex items-center gap-2 text-[13px] font-medium">
          <Bell aria-hidden className="size-3.5 text-muted-foreground" />
          Alerts
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[10.5px] text-muted-foreground uppercase tracking-[0.08em]">
          <LiveDot />
          Watching
        </span>
      </div>
      <ul aria-live="off" className="divide-y divide-dashed">
        <AnimatePresence initial={false} mode="popLayout">
          {visible.map((item, index) => (
            <motion.li
              key={item.key}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="flex items-start gap-3 px-3 py-2.5"
            >
              <ChannelIcon channel={item.channel} />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="text-[13px] font-medium">{item.channel}</span>
                  <span
                    className={cn(
                      "rounded-sm border px-1 font-mono text-[10px] uppercase tracking-[0.08em]",
                      kindStyles[item.kind],
                    )}
                  >
                    {item.kind}
                  </span>
                  <span className="ml-auto font-mono text-[10.5px] text-muted-foreground tabular-nums">{item.time}</span>
                </span>
                <span className="mt-0.5 block truncate text-[12.5px] text-muted-foreground">{item.text}</span>
              </span>
              <span
                aria-hidden
                className={cn("mt-1.5 size-1.5 shrink-0 rounded-full", index === 0 ? "bg-emerald-500" : "bg-transparent")}
              />
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function PrivacyVisual() {
  return (
    <dl className="grid h-full grid-cols-2 content-center border-l border-t border-dashed">
      {features.privacy.facts.map((fact) => (
        <div key={fact} className="border-r border-b border-dashed px-4 py-5">
          <dt className="sr-only">Fact</dt>
          <dd className="text-lg font-semibold tracking-tight tabular-nums">{fact}</dd>
        </div>
      ))}
    </dl>
  );
}

const listIcons: LucideIcon[] = [
  CircleDollarSign,
  Activity,
  Filter,
  Route,
  Clock,
  Globe,
  Share2,
  ShieldCheck,
  Bell,
  Bot,
];

function ListIcon({ index }: { index: number }) {
  const Icon = listIcons[index] ?? Activity;
  return <Icon aria-hidden className="size-4" />;
}

function FeatureList() {
  return (
    <>
      <FrameRow innerClassName="flex flex-wrap items-end justify-between gap-4 px-6 pt-16 pb-8">
        <div>
          <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
            <span aria-hidden className="mr-2 text-foreground">
              ┼
            </span>
            {features.list.eyebrow}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{features.list.title}</h3>
        </div>
      </FrameRow>
      <FrameRow>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-5">
          {features.list.items.map((item, index) => (
            <motion.li
              key={item.title}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, delay: (index % 5) * 0.06, ease: "easeOut" }}
              className="border-b border-dashed p-5 sm:border-r sm:[&:nth-child(2n)]:border-r-0 lg:[&:nth-child(2n)]:border-r lg:[&:nth-child(5n)]:border-r-0 lg:[&:nth-child(n+6)]:border-b-0"
            >
              <div className="flex items-start justify-between">
                <span className="grid size-8 place-items-center rounded-md border bg-background">
                  <ListIcon index={index} />
                </span>
                <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h4 className="mt-5 text-[15px] font-semibold tracking-tight">{item.title}</h4>
              <p className="mt-1 text-[13px] text-muted-foreground">{item.description}</p>
            </motion.li>
          ))}
        </ol>
      </FrameRow>
    </>
  );
}

export function Features() {
  return (
    <section id="features" className="scroll-mt-14">
      <FrameRow innerClassName="px-6 py-20 sm:py-24" marks="bottom">
        <SectionHeading eyebrow={features.eyebrow} title={features.title} description={features.description} />
      </FrameRow>
      <FrameRow>
        <div className="grid lg:grid-cols-6">
          <Cell {...features.revenue} className="lg:col-span-4">
            <RevenueVisual />
          </Cell>
          <Cell {...features.realtime} className="lg:col-span-2 lg:border-r-0">
            <RealtimeVisual />
          </Cell>
          <Cell {...features.funnel} className="lg:col-span-2">
            <FunnelVisual />
          </Cell>
          <Cell {...features.alerts} className="lg:col-span-2">
            <AlertsVisual />
          </Cell>
          <Cell {...features.privacy} className="lg:col-span-2 lg:border-r-0">
            <PrivacyVisual />
          </Cell>
        </div>
      </FrameRow>
      <Agents />
      <FeatureList />
    </section>
  );
}
