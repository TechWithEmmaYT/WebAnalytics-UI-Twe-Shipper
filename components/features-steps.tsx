"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, Bell, MessageSquareText, Star, Tag } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface StepItem {
  title: string;
  description: string;
  visual?: ReactNode;
}

export interface StepsFeaturesProps {
  eyebrow?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  steps?: StepItem[];
  cta?: string;
  href?: string;
  className?: string;
}

const DEFAULT_EYEBROW = "How it works";
const DEFAULT_TITLE = "From a stray comment to a shipped fix in three steps";
const DEFAULT_DESCRIPTION =
  "Brightline gathers feedback wherever customers leave it, sorts it for you and tells people when you act on it.";

const DEFAULT_TAGS = [
  { text: "Export to CSV keeps timing out", tag: "Bug", tone: "bg-rose-500/10 text-rose-600 dark:text-rose-400" },
  { text: "Dark mode for the mobile app?", tag: "Idea", tone: "bg-sky-500/10 text-sky-600 dark:text-sky-400" },
  { text: "The new filters saved me an hour", tag: "Praise", tone: "bg-primary/10 text-primary" },
];

function CollectVisual() {
  return (
    <div className="rounded-xl border bg-background p-3 shadow-sm">
      <p className="text-xs font-medium">How was checkout today?</p>
      <div className="mt-2 flex gap-1">
        {[1, 2, 3, 4, 5].map((value) => (
          <Star
            key={value}
            className={cn("size-4", value <= 4 ? "fill-amber-400 text-amber-400" : "text-muted-foreground/40")}
          />
        ))}
      </div>
      <div className="mt-2.5 rounded-md border bg-muted/40 px-2 py-1.5 text-[11px] text-muted-foreground">
        Love the new flow, but the coupon box is hard to find
        <motion.span
          animate={{ opacity: [1, 0, 1] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="ml-0.5 inline-block h-3 w-px translate-y-0.5 bg-foreground"
        />
      </div>
    </div>
  );
}

function SortVisual() {
  return (
    <ul className="grid grid-cols-1 gap-1.5">
      {DEFAULT_TAGS.map((item, index) => (
        <motion.li
          key={item.text}
          initial={{ opacity: 0, x: -8 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 + index * 0.25 }}
          className="flex items-center justify-between gap-2 rounded-lg border bg-background px-2.5 py-2 text-[11px] shadow-sm"
        >
          <span className="truncate">{item.text}</span>
          <span className={cn("flex shrink-0 items-center gap-1 rounded-full px-1.5 py-0.5 font-medium", item.tone)}>
            <Tag className="size-2.5" /> {item.tag}
          </span>
        </motion.li>
      ))}
    </ul>
  );
}

function NotifyVisual() {
  return (
    <div className="rounded-xl border bg-background p-3 shadow-sm">
      <div className="flex items-center gap-2">
        <span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground">
          <Bell className="size-3.5" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium">Shipped: coupon box moved up</p>
          <p className="text-[11px] text-muted-foreground">Sent to everyone who asked</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {["bg-sky-500", "bg-amber-500", "bg-rose-500", "bg-violet-500"].map((tone) => (
            <span key={tone} className={cn("size-5 rounded-full ring-2 ring-background", tone)} />
          ))}
        </div>
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">23 notified</span>
      </div>
    </div>
  );
}

const DEFAULT_STEPS: StepItem[] = [
  {
    title: "Collect it everywhere",
    description: "Drop in the widget, forward your inbox and connect Slack. Every comment lands in one feed.",
    visual: <CollectVisual />,
  },
  {
    title: "Let it sort itself",
    description: "Each piece is tagged as a bug, idea or praise and grouped with others saying the same thing.",
    visual: <SortVisual />,
  },
  {
    title: "Close the loop",
    description: "Mark it shipped and everyone who asked hears about it, in the same place they asked.",
    visual: <NotifyVisual />,
  },
];

function Connector({ index, vertical }: { index: number; vertical?: boolean }) {
  const reduceMotion = useReducedMotion();

  return (
    <span
      aria-hidden
      className={cn(
        "absolute",
        vertical
          ? "top-12 -bottom-8 left-5 w-px border-l border-dashed md:hidden"
          : "top-5 -right-10 left-14 hidden h-px border-t border-dashed md:block",
      )}
    >
      <motion.span
        initial={vertical ? { scaleY: 0 } : { scaleX: 0 }}
        whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 + index * 0.5, duration: 0.7, ease: "easeInOut" }}
        className={cn(
          "absolute bg-gradient-to-r from-primary to-primary/40",
          vertical
            ? "-left-px top-0 h-full w-px origin-top bg-gradient-to-b"
            : "-top-px left-0 h-px w-full origin-left",
        )}
      />
      {!reduceMotion && (
        <motion.span
          animate={vertical ? { top: ["0%", "100%"] } : { left: ["0%", "100%"] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay: 1.2 + index * 0.4 }}
          className={cn(
            "absolute size-1.5 rounded-full bg-primary shadow-[0_0_10px_2px_var(--color-primary)]",
            vertical ? "-left-[3.5px]" : "-top-[3.5px]",
          )}
        />
      )}
    </span>
  );
}

export default function StepsFeatures({
  eyebrow = DEFAULT_EYEBROW,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  steps = DEFAULT_STEPS,
  cta = "Start collecting feedback",
  href = "#",
  className,
}: StepsFeaturesProps) {
  return (
    <section className={cn("w-full overflow-hidden bg-background py-24", className)}>
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2 text-sm font-medium text-primary">
              <MessageSquareText className="size-4" /> {eyebrow}
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
            <p className="mt-4 text-muted-foreground">{description}</p>
          </div>
          <Link
            href={href}
            className={cn(buttonVariants({ variant: "outline" }), "shrink-0 self-start rounded-full md:self-auto")}
          >
            {cta} <ArrowRight />
          </Link>
        </div>

        <ol className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {steps.map((step, index) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.5, duration: 0.5 }}
              className="relative flex min-w-0 gap-5 md:flex-col"
            >
              <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full border bg-background font-mono text-sm font-semibold shadow-sm">
                <span className="absolute inset-1 rounded-full bg-primary/10" />
                <span className="relative">{String(index + 1).padStart(2, "0")}</span>
              </span>
              {index < steps.length - 1 && (
                <>
                  <Connector index={index} />
                  <Connector index={index} vertical />
                </>
              )}
              <div className="min-w-0 flex-1">
                {step.visual && <Card className="gap-0 rounded-2xl bg-muted/40 p-4 shadow-none">{step.visual}</Card>}
                <h3 className="mt-6 text-lg font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
