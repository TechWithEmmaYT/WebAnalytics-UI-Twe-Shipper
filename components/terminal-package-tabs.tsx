"use client";

import { useState, type KeyboardEvent } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Terminal, TerminalCommand, TerminalLine } from "@/components/ui/twe-ui/terminal";
import { cn } from "@/lib/utils";

const DEFAULT_COMMANDS = {
  pnpm: "pnpm dlx shadcn@latest add @twe/hero-minimal-centered",
  npm: "npx shadcn@latest add @twe/hero-minimal-centered",
  yarn: "yarn dlx shadcn@latest add @twe/hero-minimal-centered",
  bun: "bunx --bun shadcn@latest add @twe/hero-minimal-centered",
};

type Manager = keyof typeof DEFAULT_COMMANDS;

const MANAGERS = Object.keys(DEFAULT_COMMANDS) as Manager[];

function moveWithArrows(event: KeyboardEvent<HTMLElement>) {
  if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
  const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const index = tabs.indexOf(document.activeElement as HTMLButtonElement);
  const next = tabs[(index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
  next?.focus();
  next?.click();
}

export default function PackageTabs() {
  const [manager, setManager] = useState<Manager>("pnpm");
  const [isCopied, setIsCopied] = useState(false);

  async function copy() {
    await navigator.clipboard.writeText(DEFAULT_COMMANDS[manager]);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1600);
  }

  return (
    <section className="bg-muted/40 px-6 py-16">
      <Terminal title="Terminal" variant="light" sequence={false} className="mx-auto max-w-2xl shadow-lg">
        <div className="-mx-4 -mt-4 mb-3 flex items-center justify-between border-b border-border px-2 py-1.5">
          <div role="tablist" aria-label="Package manager" onKeyDown={moveWithArrows} className="flex gap-1 font-sans">
            {MANAGERS.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                aria-selected={manager === name}
                tabIndex={manager === name ? 0 : -1}
                onClick={() => setManager(name)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  manager === name ? "bg-muted text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {name}
              </button>
            ))}
          </div>
          <Button variant="ghost" size="icon" onClick={copy} aria-label="Copy command" className="size-7">
            {isCopied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
          </Button>
        </div>
        <TerminalCommand key={manager}>{DEFAULT_COMMANDS[manager]}</TerminalCommand>
        <TerminalLine tone="muted">Adds the block and the shadcn components it uses.</TerminalLine>
      </Terminal>
    </section>
  );
}
