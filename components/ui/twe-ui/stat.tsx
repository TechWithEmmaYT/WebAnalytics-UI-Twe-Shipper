import type { ComponentProps } from "react";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

type StatColor = "default" | "success" | "info" | "warning" | "error";
type StatIndicatorVariant = "default" | "icon" | "badge" | "action";
type StatTrendDirection = "up" | "down" | "neutral";

const INDICATOR_VARIANTS: Record<StatIndicatorVariant, string> = {
  default: "[&_svg]:size-4",
  icon: "grid size-9 place-items-center rounded-lg [&_svg]:size-4",
  badge: "inline-flex h-5 items-center gap-1 rounded-md px-1.5 text-xs font-medium tabular-nums [&_svg]:size-3",
  action: "-mr-1.5 -mt-1.5",
};

const INDICATOR_COLORS: Record<StatColor, string> = {
  default: "text-muted-foreground data-[variant=badge]:bg-muted data-[variant=icon]:bg-muted",
  success:
    "text-emerald-600 data-[variant=badge]:bg-emerald-500/10 data-[variant=icon]:bg-emerald-500/10 dark:text-emerald-400",
  info: "text-sky-600 data-[variant=badge]:bg-sky-500/10 data-[variant=icon]:bg-sky-500/10 dark:text-sky-400",
  warning:
    "text-amber-600 data-[variant=badge]:bg-amber-500/10 data-[variant=icon]:bg-amber-500/10 dark:text-amber-400",
  error: "text-rose-600 data-[variant=badge]:bg-rose-500/10 data-[variant=icon]:bg-rose-500/10 dark:text-rose-400",
};

const TREND_COLORS: Record<StatTrendDirection, string> = {
  up: "text-emerald-600 dark:text-emerald-400",
  down: "text-rose-600 dark:text-rose-400",
  neutral: "text-muted-foreground",
};

function Stat({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="stat"
      className={cn(
        "grid grid-cols-[minmax(0,1fr)_auto] content-start items-start gap-x-4 gap-y-1 rounded-xl border bg-card p-4 text-card-foreground shadow-xs",
        className,
      )}
      {...props}
    />
  );
}

function StatLabel({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-label"
      className={cn("col-start-1 truncate text-sm font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

interface StatIndicatorProps extends ComponentProps<"div"> {
  variant?: StatIndicatorVariant;
  color?: StatColor;
}

function StatIndicator({ variant = "default", color = "default", className, ...props }: StatIndicatorProps) {
  return (
    <div
      data-slot="stat-indicator"
      data-variant={variant}
      data-color={color}
      className={cn(
        "col-start-2 row-span-2 row-start-1 justify-self-end",
        INDICATOR_VARIANTS[variant],
        variant !== "action" && INDICATOR_COLORS[color],
        className,
      )}
      {...props}
    />
  );
}

function StatValue({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="stat-value"
      className={cn("col-start-1 text-2xl font-semibold tracking-tight tabular-nums", className)}
      {...props}
    />
  );
}

interface StatTrendProps extends ComponentProps<"div"> {
  trend?: StatTrendDirection;
}

function StatTrend({ trend = "neutral", className, ...props }: StatTrendProps) {
  return (
    <div
      data-slot="stat-trend"
      data-trend={trend}
      className={cn(
        "col-span-2 inline-flex items-center gap-1 text-xs font-medium [&_svg]:size-3.5 [&_svg]:shrink-0",
        TREND_COLORS[trend],
        className,
      )}
      {...props}
    />
  );
}

function StatSeparator({ className, ...props }: ComponentProps<typeof Separator>) {
  return <Separator data-slot="stat-separator" className={cn("col-span-2 my-2", className)} {...props} />;
}

function StatDescription({ className, ...props }: ComponentProps<"p">) {
  return (
    <p data-slot="stat-description" className={cn("col-span-2 text-xs text-muted-foreground", className)} {...props} />
  );
}

export { Stat, StatDescription, StatIndicator, StatLabel, StatSeparator, StatTrend, StatValue };
export type { StatColor, StatIndicatorProps, StatIndicatorVariant, StatTrendDirection, StatTrendProps };
