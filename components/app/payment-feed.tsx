"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LiveDot } from "@/components/app/live-dot";
import { liveFeed, type FeedEvent } from "@/lib/data/live-feed";
import { cn } from "@/lib/utils";

const START_SECONDS = 14 * 3600 + 2 * 60 + 11;

function clock(sequence: number) {
  const total = (((START_SECONDS + sequence * 47) % 86400) + 86400) % 86400;
  return [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");
}

export interface PaymentFeedProps {
  events?: FeedEvent[];
  visible?: number;
  interval?: number;
  title?: string;
  className?: string;
}

export function PaymentFeed({
  events = liveFeed,
  visible = 5,
  interval = 2600,
  title = "Payments, attributed",
  className,
}: PaymentFeedProps) {
  const reduceMotion = useReducedMotion();
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setOffset((value) => value + 1), interval);
    return () => window.clearInterval(timer);
  }, [interval, reduceMotion]);

  const rows = Array.from({ length: visible }, (_, index) => {
    const sequence = offset - index;
    const eventIndex = ((sequence % events.length) + events.length) % events.length;
    return { ...events[eventIndex], time: clock(sequence), key: String(sequence) };
  });

  return (
    <div className={cn("overflow-hidden rounded-md border bg-card text-card-foreground", className)}>
      <div className="flex items-center justify-between border-b px-3 py-2">
        <span className="font-mono text-[10.5px] text-muted-foreground uppercase tracking-[0.08em]">{title}</span>
        <span className="flex items-center gap-1.5 font-mono text-[10.5px] text-emerald-600 uppercase tracking-[0.08em] dark:text-emerald-400">
          <LiveDot /> Live
        </span>
      </div>
      <ul className="font-mono text-[11.5px]" aria-live="off">
        <AnimatePresence initial={false}>
          {rows.map((row, index) => (
            <motion.li
              key={row.key}
              layout={!reduceMotion}
              initial={reduceMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={cn(
                "grid grid-cols-[4.25rem_3.25rem_minmax(0,1fr)_auto] items-center gap-2 border-b border-dashed px-3 py-1.5 last:border-b-0",
                index === 0 && "bg-emerald-500/[0.06]",
              )}
            >
              <span className="text-muted-foreground tabular-nums">{row.time}</span>
              <span className="text-muted-foreground">{row.provider}</span>
              <span className="truncate">
                <span className="text-muted-foreground">← </span>
                {row.source}
              </span>
              <span className="font-medium text-emerald-600 tabular-nums dark:text-emerald-400">{row.amount}</span>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
