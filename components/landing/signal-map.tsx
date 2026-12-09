"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LiveDot } from "@/components/app/live-dot";
import { LogoMark } from "@/components/brand/logo";
import { liveFeed } from "@/lib/data/live-feed";
import { account } from "@/lib/data/account";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { signalMap, type MapNode } from "./signal-map-data";

const W = 1000;
const H = 420;
const HUB = { x: 500, y: 210 };
const SOURCE_EDGE = 170;
const SOURCE_BUS = 300;
const DEST_BUS = 700;
const DEST_EDGE = 830;

const pct = (value: number, of: number) => `${(value / of) * 100}%`;

const sourceRoute = (y: number) => `M${SOURCE_EDGE} ${y} H${SOURCE_BUS} V${HUB.y} H${HUB.x}`;
const destRoute = (y: number) => `M${HUB.x} ${HUB.y} H${DEST_BUS} V${y} H${DEST_EDGE}`;

function NodeIcon({ node }: { node: MapNode }) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="grid size-8 shrink-0 place-items-center rounded-md border bg-background sm:size-9">
      <img
        src={failed ? node.fallbackSrc : node.iconSrc}
        alt=""
        width={18}
        height={18}
        loading="eager"
        onError={() => setFailed(true)}
        className={cn("size-4 object-contain sm:size-[18px]", node.invertInDark && !failed && "dark:invert")}
      />
    </span>
  );
}

function Pulse({ d, begin, money }: { d: string; begin: string; money?: boolean }) {
  return (
    <path
      d={d}
      pathLength={100}
      fill="none"
      strokeWidth={money ? 3 : 2.5}
      strokeLinecap="round"
      strokeDasharray={money ? "6 200" : "10 200"}
      className={money ? "stroke-emerald-500 drop-shadow-[0_0_4px_var(--color-emerald-500)]" : "stroke-foreground/70"}
    >
      <animate attributeName="stroke-dashoffset" values="10;-106" dur="2.8s" begin={begin} repeatCount="indefinite" />
    </path>
  );
}

function AttributionTicker() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % liveFeed.length), 2800);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  const event = liveFeed[index];

  return (
    <div className="w-64 overflow-hidden rounded-md border bg-card text-left shadow-[0_18px_40px_-24px_rgb(0_0_0/0.35)] sm:w-72">
      <div className="flex items-center justify-between border-b border-dashed px-3 py-1.5">
        <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-[0.08em]">Just attributed</span>
        <span className="font-mono text-[10px] text-emerald-600 uppercase tracking-[0.08em] dark:text-emerald-400">
          {event.provider}
        </span>
      </div>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex items-center justify-between gap-3 px-3 py-2"
        >
          <span className="min-w-0 truncate font-mono text-[12px]">
            <span className="text-muted-foreground">← </span>
            {event.source}
          </span>
          <span className="font-mono text-[13px] font-semibold text-emerald-600 tabular-nums dark:text-emerald-400">
            {event.amount}
          </span>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function SignalMap() {
  const reduceMotion = useReducedMotion();
  const { sources, destinations } = signalMap;

  return (
    <div className="relative mx-auto aspect-[1000/420] w-full max-w-5xl">
      <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 size-full overflow-visible" aria-hidden>
        {sources.map((node) => (
          <path
            key={node.label}
            d={sourceRoute(node.y)}
            fill="none"
            strokeWidth="4"
            strokeLinejoin="round"
            className="stroke-foreground/10"
          />
        ))}
        {destinations.map((node) => (
          <path
            key={node.label}
            d={destRoute(node.y)}
            fill="none"
            strokeWidth="4"
            strokeLinejoin="round"
            className="stroke-emerald-500/20"
          />
        ))}
        {[360, 420, 580, 640].map((x) => (
          <path key={x} d={`M${x} ${HUB.y - 7} V${HUB.y + 7}`} strokeWidth="1.5" className="stroke-foreground/30" />
        ))}
        {sources.map((node) => (
          <circle
            key={`j-${node.label}`}
            cx={SOURCE_BUS}
            cy={node.y}
            r="3.5"
            strokeWidth="1.5"
            className="fill-background stroke-foreground/40"
          />
        ))}
        {destinations.map((node) => (
          <circle
            key={`j-${node.label}`}
            cx={DEST_BUS}
            cy={node.y}
            r="3.5"
            strokeWidth="1.5"
            className="fill-background stroke-emerald-500/60"
          />
        ))}
        {!reduceMotion && (
          <>
            {sources.map((node, index) => (
              <Pulse key={`p-${node.label}`} d={sourceRoute(node.y)} begin={`${index * 0.45}s`} />
            ))}
            {destinations.map((node, index) => (
              <Pulse key={`p-${node.label}`} d={destRoute(node.y)} begin={`${1.4 + index * 0.6}s`} money />
            ))}
          </>
        )}
      </svg>

      <span
        className="absolute hidden -translate-x-1/2 -translate-y-1/2 rounded-[3px] border bg-background px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground uppercase tracking-[0.08em] sm:block"
        style={{ left: pct(SOURCE_BUS, W), top: pct(14, H) }}
      >
        {signalMap.sourcesLabel}
      </span>
      <span
        className="absolute hidden -translate-x-1/2 -translate-y-1/2 rounded-[3px] border border-emerald-500/40 bg-background px-2 py-0.5 font-mono text-[10.5px] text-emerald-700 uppercase tracking-[0.08em] sm:block dark:text-emerald-400"
        style={{ left: pct(DEST_BUS, W), top: pct(14, H) }}
      >
        {signalMap.destinationsLabel}
      </span>
      <span
        className="absolute hidden -translate-x-1/2 font-mono text-[10.5px] text-muted-foreground uppercase tracking-[0.08em] md:block"
        style={{ left: pct(400, W), top: pct(HUB.y + 14, H) }}
      >
        {signalMap.sourcesNote}
      </span>
      <span
        className="absolute hidden -translate-x-1/2 font-mono text-[10.5px] text-emerald-700 uppercase tracking-[0.08em] md:block dark:text-emerald-400"
        style={{ left: pct(600, W), top: pct(HUB.y + 14, H) }}
      >
        {signalMap.destinationsNote}
      </span>

      {sources.map((node, index) => (
        <motion.div
          key={node.label}
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.3 + index * 0.06, ease: "easeOut" }}
          className="absolute flex -translate-x-full -translate-y-1/2 items-center gap-2"
          style={{ left: pct(SOURCE_EDGE, W), top: pct(node.y, H) }}
        >
          <span className="hidden text-right md:block">
            <span className="block text-[12px] font-medium leading-tight">{node.label}</span>
            <span className="block font-mono text-[10.5px] text-muted-foreground tabular-nums">{node.value}</span>
          </span>
          <NodeIcon node={node} />
        </motion.div>
      ))}

      {destinations.map((node, index) => (
        <motion.div
          key={node.label}
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.5 + index * 0.06, ease: "easeOut" }}
          className="absolute flex -translate-y-1/2 items-center gap-2"
          style={{ left: pct(DEST_EDGE, W), top: pct(node.y, H) }}
        >
          <NodeIcon node={node} />
          <span className="hidden md:block">
            <span className="block text-[12px] font-medium leading-tight">{node.label}</span>
            <span className="block font-mono text-[10.5px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              {node.value}
            </span>
          </span>
        </motion.div>
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: pct(HUB.x, W), top: pct(HUB.y, H) }}
      >
        <div className="flex items-center gap-2.5 rounded-md border bg-card p-1.5 pr-3 shadow-[0_18px_40px_-20px_rgb(0_0_0/0.45)] sm:p-2 sm:pr-4">
          <LogoMark className="size-8 sm:size-10" />
          <span className="text-left">
            <span className="block text-[13px] font-semibold leading-tight sm:text-sm">{site.name}</span>
            <span className="flex items-center gap-1.5 font-mono text-[10px] text-muted-foreground uppercase tracking-[0.08em]">
              <LiveDot /> <span className="text-foreground tabular-nums">{account.onlineNow}</span> online
            </span>
          </span>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.9, ease: "easeOut" }}
        className="absolute hidden -translate-x-1/2 sm:block"
        style={{ left: pct(HUB.x, W), top: pct(300, H) }}
      >
        <AttributionTicker />
      </motion.div>
    </div>
  );
}
