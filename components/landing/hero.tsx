"use client";

import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { motion } from "motion/react";
import MetricTabs from "@/components/charts-metric-tabs";
import { LiveDot } from "@/components/app/live-dot";
import { PaymentFeed } from "@/components/app/payment-feed";
import { LogoMark } from "@/components/brand/logo";
import { buttonVariants } from "@/components/ui/button";
import { FrameCorners, FrameDots, FrameRow, FrameScales } from "@/components/ui/twe-ui/frame-lines";
import { cn } from "@/lib/utils";
import { hero, primaryAction, secondaryAction } from "./data";
import { SignalMap } from "./signal-map";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const number = new Intl.NumberFormat("en-US");

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, delay, ease: "easeOut" as const },
});

function SourcesPanel() {
  const max = Math.max(...hero.sources.map((source) => source.revenue));
  return (
    <div className="flex flex-col border-t bg-card lg:border-t-0 lg:border-l">
      <div className="flex items-center justify-between border-b px-4 py-3">
        <span className="text-sm font-semibold tracking-tight">Revenue by source</span>
        <span className="font-mono text-[10.5px] text-muted-foreground uppercase tracking-[0.08em]">Last 30 days</span>
      </div>
      <ul className="flex-1 divide-y divide-dashed">
        {hero.sources.map((source) => (
          <li key={source.name} className="relative px-4 py-2.5">
            <div
              aria-hidden
              className="absolute inset-y-1 left-0 bg-emerald-500/10"
              style={{ width: `${(source.revenue / max) * 100}%` }}
            />
            <div className="relative flex items-center justify-between gap-3 text-[13px]">
              <span className="min-w-0">
                <span className="block truncate font-medium">{source.name}</span>
                <span className="block font-mono text-[10.5px] text-muted-foreground tabular-nums">
                  {number.format(source.visitors)} visitors
                </span>
              </span>
              <span className="font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
                {money.format(source.revenue)}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HeroCopy({ className }: { className?: string }) {
  return (
    <FrameRow innerClassName={cn("px-6 pb-10 pt-12 text-center sm:pb-12 sm:pt-16", className)} marks="bottom">
      <FrameCorners className="inset-3" />
      <motion.div {...rise(0)}>
        <Link
        href={hero.announcement.href}
        className="inline-flex items-center gap-2 rounded-md border bg-card py-1 pr-3 pl-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
      >
        <span className="rounded-[3px] bg-foreground px-1.5 py-px font-mono text-[10.5px] text-background">
          {hero.announcement.tag}
        </span>
        {hero.announcement.label}
        <ArrowRight className="size-3" />
        </Link>
      </motion.div>
      <motion.h1
        {...rise(0.06)}
        className="mx-auto mt-6 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl"
      >
        {hero.title}
      </motion.h1>
      <motion.p {...rise(0.12)} className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground text-balance sm:text-lg">
        {hero.subtitle}
      </motion.p>
      <motion.div {...rise(0.18)} className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Link href={primaryAction.href} className={cn(buttonVariants({ size: "lg" }), "h-11 px-6")}>
          {primaryAction.label} <ArrowRight />
        </Link>
        <Link href={secondaryAction.href} className={cn(buttonVariants({ size: "lg", variant: "outline" }), "h-11 px-6")}>
          {secondaryAction.label}
        </Link>
      </motion.div>
      <motion.p
        {...rise(0.24)}
        className="mt-4 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]"
      >
        {hero.reassurance}
      </motion.p>
    </FrameRow>

  );
}

export function HeroStage() {
  return (
    <FrameRow innerClassName="px-3 pt-8 sm:px-10 sm:pt-10">
      <FrameScales fade="bottom" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        className="relative mx-auto max-w-5xl"
      >
        <div className="overflow-hidden rounded-t-[10px] border-x border-t bg-muted/40 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_40px_90px_-40px_rgb(0_0_0/0.35)]">
          <div className="flex items-center gap-2 border-b bg-background px-4 py-2.5">
            <LogoMark className="size-6" />
            <span aria-hidden className="font-light text-border">
              /
            </span>
            <img
              src="https://techwithemma.com/logos/northwind.svg"
              alt=""
              width={16}
              height={16}
              className="size-4 rounded-sm"
            />
            <span className="text-[13px] font-semibold">northwind.app</span>
            <span className="ml-1 hidden items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground uppercase tracking-[0.08em] sm:flex">
              <LiveDot /> <span className="text-foreground tabular-nums">38</span> online
            </span>
            <span className="ml-auto hidden items-center gap-1.5 rounded-md border px-2 py-1 text-xs text-muted-foreground sm:flex">
              <CalendarDays className="size-3.5" /> Last 30 days
            </span>
          </div>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_300px]">
            <MetricTabs
              title="Traffic and revenue"
              description="Last 30 days, compared with the period before"
              className="place-items-stretch bg-transparent p-0 sm:p-0 [&>*]:max-w-none [&>*]:rounded-none [&>*]:border-0"
            />
            <SourcesPanel />
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
          className="absolute -bottom-6 -left-10 hidden w-[25rem] -rotate-1 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.35)] xl:block"
        >
          <PaymentFeed visible={4} />
        </motion.div>
      </motion.div>
    </FrameRow>
  );
}

export function Hero() {
  return (
    <section className="w-full overflow-hidden">
      <HeroCopy className="pb-8 pt-10 sm:pb-8 sm:pt-12" />
      <FrameRow innerClassName="overflow-hidden px-4 py-10 sm:px-8 sm:py-12" marks="bottom">
        <FrameDots size={18} fade="center" />
        <SignalMap />
      </FrameRow>
      <HeroStage />
    </section>
  );
}
