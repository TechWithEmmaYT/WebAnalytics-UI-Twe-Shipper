"use client";

import { useEffect, useState } from "react";
import { Check, Plug } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { LiveDot } from "@/components/app/live-dot";
import { Badge } from "@/components/ui/badge";
import { FrameRow } from "@/components/ui/twe-ui/frame-lines";
import { Terminal, TerminalCommand, TerminalLine, TerminalSpinner } from "@/components/ui/twe-ui/terminal";
import { cn } from "@/lib/utils";
import { agents, hero, type AgentConversation } from "./data";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const count = new Intl.NumberFormat("en-US");

const AUTO_ADVANCE_MS = 8000;

function Conversation({ conversation }: { conversation: AgentConversation }) {
  const answerDelay = 0.35 + conversation.tools.length * 0.35;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="grid gap-3"
    >
      <p className="ml-auto max-w-[85%] rounded-md bg-foreground px-3 py-2 text-[13px] text-background">
        {conversation.message}
      </p>

      <ul className="grid gap-1">
        {conversation.tools.map((tool, index) => (
          <motion.li
            key={tool.name}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.35 + index * 0.35 }}
            className="flex min-w-0 items-center gap-2 font-mono text-[12px]"
          >
            <Check aria-hidden className="size-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <span className="font-semibold">plumbline</span>
            <span className="truncate text-muted-foreground">
              · {tool.name} ({tool.args})
            </span>
          </motion.li>
        ))}
      </ul>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: answerDelay }}
        className="rounded-md border bg-background p-4 text-[13px] leading-relaxed"
      >
        <p>{conversation.intro}</p>
        <ol className="mt-2 grid list-decimal gap-1.5 pl-5 marker:text-muted-foreground">
          {conversation.points.map((point) => (
            <li key={point.lead}>
              <strong className="font-semibold">{point.lead}</strong> {point.text}
              {point.code && (
                <>
                  {" "}
                  <code className="rounded-sm border bg-muted px-1 py-px font-mono text-[11.5px]">{point.code}</code>
                </>
              )}
            </li>
          ))}
        </ol>
        <p className="mt-3 text-muted-foreground">{conversation.note}</p>
      </motion.div>
    </motion.div>
  );
}

function ChatPane() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  const [pinned, setPinned] = useState(false);
  const { client, conversations } = agents;

  useEffect(() => {
    if (reduceMotion || pinned) return;
    const timer = window.setTimeout(() => setActive((value) => (value + 1) % conversations.length), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [active, pinned, reduceMotion, conversations.length]);

  return (
    <div className="flex min-w-0 flex-col gap-4 border-b border-dashed bg-muted/30 p-5 sm:p-6 lg:border-r lg:border-b-0">
      <div className="flex items-start justify-between gap-3 border-b border-dashed pb-4">
        <div className="flex items-center gap-3">
          <span className="grid size-9 shrink-0 place-items-center rounded-md border bg-background">
            <img src={client.iconSrc} alt="" width={18} height={18} className="size-[18px] object-contain" />
          </span>
          <div>
            <p className="text-[14px] font-semibold">{client.name}</p>
            <p className="flex items-center gap-1.5 text-[12px] text-muted-foreground">
              <LiveDot />
              {client.status}
            </p>
          </div>
        </div>
        <Badge variant="outline" className="gap-1 font-mono text-[11px] uppercase">
          <Plug aria-hidden className="size-3" />
          MCP
        </Badge>
      </div>

      <div role="group" aria-label="Example questions" className="flex flex-wrap gap-2">
        {conversations.map((conversation, index) => (
          <button
            key={conversation.suggestion}
            type="button"
            aria-pressed={index === active}
            onClick={() => {
              setActive(index);
              setPinned(true);
            }}
            className={cn(
              "rounded-md border px-2.5 py-1.5 text-[12.5px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              index === active
                ? "border-foreground bg-background text-foreground"
                : "bg-background/60 text-muted-foreground hover:text-foreground",
            )}
          >
            {conversation.suggestion}
          </button>
        ))}
      </div>

      <div className="min-h-[22rem]" aria-live="polite">
        <AnimatePresence mode="wait" initial={false}>
          <Conversation key={active} conversation={conversations[active]} />
        </AnimatePresence>
      </div>
    </div>
  );
}

function SourceRow({ cells, bar }: { cells: [string, string, string, string]; bar?: number }) {
  return (
    <span className="grid grid-cols-[1.25rem_minmax(0,1fr)_3.75rem_3.75rem] gap-x-3 sm:grid-cols-[1.25rem_minmax(0,1fr)_5rem_3.75rem_3.75rem]">
      <span className="opacity-50">{cells[0]}</span>
      <span className="truncate">{cells[1]}</span>
      <span className="hidden items-center sm:flex">
        {bar !== undefined && <span className="h-3 bg-emerald-400/80" style={{ width: `${Math.max(bar, 0.08) * 100}%` }} />}
      </span>
      <span className="text-right tabular-nums">{cells[2]}</span>
      <span className="text-right tabular-nums">{cells[3]}</span>
    </span>
  );
}

function TerminalPane() {
  const { terminal, worksWith, worksWithLabel } = agents;
  const rows = [...hero.sources].sort((a, b) => b.revenue - a.revenue).slice(0, 4);
  const top = rows[0]?.revenue ?? 1;

  return (
    <div className="flex min-w-0 flex-col">
      <Terminal
        title={terminal.title}
        loopDelay={6000}
        className="min-h-[26rem] flex-1 rounded-none text-[12.5px] shadow-none ring-0"
        bodyClassName="gap-0.5"
      >
        <TerminalCommand>{terminal.install}</TerminalCommand>
        <TerminalSpinner done="Connected to plumbline.so" duration={900}>
          Connecting to plumbline.so
        </TerminalSpinner>
        {terminal.installChecks.map((check) => (
          <TerminalLine key={check} tone="success">
            ✓ {check}
          </TerminalLine>
        ))}
        <TerminalCommand className="mt-4">{terminal.query}</TerminalCommand>
        <TerminalLine tone="muted">
          <SourceRow cells={["#", "referrer", "visitors", "revenue"]} />
        </TerminalLine>
        {rows.map((row, index) => (
          <TerminalLine key={row.name} delay={160}>
            <SourceRow
              cells={[String(index + 1), row.name, count.format(row.visitors), money.format(row.revenue)]}
              bar={row.revenue / top}
            />
          </TerminalLine>
        ))}
        <TerminalLine className="mt-4">
          <span className="opacity-50">$</span>{" "}
          <span className="inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-pulse bg-current" />
        </TerminalLine>
      </Terminal>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-dashed px-5 py-4 text-[13px] sm:px-6">
        <span className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">{worksWithLabel}</span>
        {worksWith.map((tool) => (
          <span key={tool.name} className="flex items-center gap-1.5">
            <img
              src={tool.src}
              alt=""
              width={16}
              height={16}
              className={cn("size-4 object-contain", tool.invertInDark && "dark:invert dark:hue-rotate-180")}
            />
            {tool.name}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Agents() {
  return (
    <>
      <FrameRow innerClassName="px-6 pt-16 pb-8">
        <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
          <span aria-hidden className="mr-2 text-foreground">
            ┼
          </span>
          {agents.eyebrow}
        </p>
        <h3 className="mt-3 max-w-xl text-2xl font-semibold tracking-[-0.03em] text-balance sm:text-3xl">
          {agents.title}
        </h3>
        <p className="mt-3 max-w-2xl text-[14px] text-muted-foreground">{agents.description}</p>
      </FrameRow>
      <FrameRow>
        <div className="grid border-b border-dashed lg:grid-cols-2">
          <ChatPane />
          <TerminalPane />
        </div>
      </FrameRow>
    </>
  );
}
