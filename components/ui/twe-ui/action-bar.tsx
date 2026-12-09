"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentProps,
  type FocusEvent,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Side = "top" | "bottom";
type Align = "start" | "center" | "end";

interface ActionBarContextValue {
  onOpenChange?: (open: boolean) => void;
}

const ActionBarContext = createContext<ActionBarContextValue>({});

const ITEM_SELECTOR = "[data-action-bar-item]:not(:disabled)";

const ALIGN_CLASSES: Record<Align, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
};

export interface ActionBarProps extends Omit<ComponentProps<typeof motion.div>, "children"> {
  open: boolean;
  onOpenChange?: (open: boolean) => void;
  side?: Side;
  align?: Align;
  sideOffset?: number;
  portal?: boolean;
  children?: ReactNode;
}

function ActionBar({
  open,
  onOpenChange,
  side = "bottom",
  align = "center",
  sideOffset = 24,
  portal = true,
  className,
  children,
  onKeyDown,
  ...props
}: ActionBarProps) {
  const reduceMotion = useReducedMotion();
  const [isMounted, setIsMounted] = useState(false);
  const offset = side === "bottom" ? 16 : -16;

  useEffect(() => setIsMounted(true), []);

  const onBarKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented || event.key !== "Escape") return;
    if (!event.currentTarget.contains(event.target as Node)) return;
    event.preventDefault();
    onOpenChange?.(false);
  };

  const bar = (
    <div
      className={cn(
        "pointer-events-none fixed inset-x-0 z-50 flex px-4",
        side === "bottom" ? "bottom-0" : "top-0",
        ALIGN_CLASSES[align],
      )}
      style={side === "bottom" ? { paddingBottom: sideOffset } : { paddingTop: sideOffset }}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            role="toolbar"
            aria-orientation="horizontal"
            aria-label="Selection actions"
            data-side={side}
            data-align={align}
            data-orientation="horizontal"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: offset, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: offset, scale: 0.96 }}
            transition={reduceMotion ? { duration: 0.12 } : { type: "spring", stiffness: 460, damping: 34 }}
            onKeyDown={onBarKeyDown}
            className={cn(
              "pointer-events-auto flex max-w-full items-center gap-1 overflow-x-auto rounded-2xl bg-neutral-950 p-1.5 text-neutral-50 shadow-[0_24px_48px_-16px_rgb(0_0_0/0.55),0_4px_12px_-4px_rgb(0_0_0/0.3)] ring-1 ring-white/10 [scrollbar-width:none]",
              className,
            )}
            {...props}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  return (
    <ActionBarContext.Provider value={{ onOpenChange }}>
      {portal ? isMounted && createPortal(bar, document.body) : bar}
    </ActionBarContext.Provider>
  );
}

function ActionBarSelection({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-live="polite"
      className={cn("whitespace-nowrap px-2.5 text-sm font-medium tabular-nums", className)}
      {...props}
    />
  );
}

function ActionBarSeparator({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      role="separator"
      aria-orientation="vertical"
      className={cn("mx-1 h-5 w-px shrink-0 bg-white/15", className)}
      {...props}
    />
  );
}

function ActionBarGroup({ className, onKeyDown, onFocus, ...props }: ComponentProps<"div">) {
  const [activeIndex, setActiveIndex] = useState(0);

  const getItems = (group: HTMLElement) => Array.from(group.querySelectorAll<HTMLElement>(ITEM_SELECTOR));

  const syncTabStops = (group: HTMLElement | null, index: number) => {
    if (!group) return;
    const items = getItems(group);
    const safeIndex = Math.min(index, items.length - 1);
    items.forEach((item, itemIndex) => item.setAttribute("tabindex", itemIndex === safeIndex ? "0" : "-1"));
  };

  const onGroupKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (event.defaultPrevented) return;
    const items = getItems(event.currentTarget);
    const index = items.indexOf(document.activeElement as HTMLElement);
    if (index === -1) return;
    const next =
      event.key === "ArrowRight"
        ? (index + 1) % items.length
        : event.key === "ArrowLeft"
          ? (index - 1 + items.length) % items.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? items.length - 1
              : -1;
    if (next === -1) return;
    event.preventDefault();
    items[next]?.focus();
  };

  const onGroupFocus = (event: FocusEvent<HTMLDivElement>) => {
    onFocus?.(event);
    const index = getItems(event.currentTarget).indexOf(event.target as HTMLElement);
    if (index === -1) return;
    setActiveIndex(index);
    syncTabStops(event.currentTarget, index);
  };

  return (
    <div
      role="group"
      data-action-bar-group=""
      data-orientation="horizontal"
      ref={(group) => syncTabStops(group, activeIndex)}
      onKeyDown={onGroupKeyDown}
      onFocus={onGroupFocus}
      className={cn("flex items-center gap-0.5", className)}
      {...props}
    />
  );
}

interface ActionBarItemProps extends ComponentProps<typeof Button> {
  destructive?: boolean;
}

function ActionBarItem({ className, destructive, ...props }: ActionBarItemProps) {
  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      data-action-bar-item=""
      className={cn(
        "h-8 shrink-0 gap-1.5 rounded-lg px-2.5 text-neutral-50 hover:bg-white/10 hover:text-neutral-50 focus-visible:ring-white/40 disabled:opacity-40 aria-expanded:bg-white/10 dark:hover:bg-white/10",
        destructive && "text-rose-400 hover:bg-rose-500/15 hover:text-rose-300 dark:hover:bg-rose-500/15",
        className,
      )}
      {...props}
    />
  );
}

function ActionBarClose({ className, children, onClick, ...props }: ComponentProps<typeof Button>) {
  const { onOpenChange } = useContext(ActionBarContext);
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label="Clear selection"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) onOpenChange?.(false);
      }}
      className={cn(
        "size-8 shrink-0 rounded-lg text-neutral-400 hover:bg-white/10 hover:text-neutral-50 focus-visible:ring-white/40 dark:hover:bg-white/10",
        className,
      )}
      {...props}
    >
      {children ?? <X />}
    </Button>
  );
}

export { ActionBar, ActionBarClose, ActionBarGroup, ActionBarItem, ActionBarSelection, ActionBarSeparator };
export type { ActionBarItemProps };
