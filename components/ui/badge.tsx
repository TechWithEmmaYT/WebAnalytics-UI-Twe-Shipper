import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva("inline-flex w-fit shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[3px] border px-1.5 py-px font-mono text-[10.5px] font-medium uppercase tracking-[0.06em] [&>svg]:size-3 [&>svg]:pointer-events-none", {
  variants: {
    variant: {
      default: "border-foreground bg-foreground text-background",
      secondary: "border-border bg-muted text-foreground",
      outline: "border-border text-muted-foreground",
      brand: "border-primary/40 bg-primary/[0.06] text-primary",
      success: "border-emerald-600/40 bg-emerald-500/[0.07] text-emerald-700 dark:text-emerald-400",
      warning: "border-amber-500/50 bg-amber-500/[0.08] text-amber-700 dark:text-amber-400",
      destructive: "border-destructive/40 bg-destructive/[0.06] text-destructive",
    },
  },
  defaultVariants: { variant: "default" },
});

interface BadgeProps extends React.ComponentProps<"span">, VariantProps<typeof badgeVariants> {
  asChild?: boolean;
  hasDot?: boolean;
}

function Badge({ className, variant, asChild = false, hasDot = false, children, ...props }: BadgeProps) {
  const Comp = asChild ? Slot : "span";
  return (
    <Comp
      data-slot="badge"
      data-variant={variant ?? "default"}
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    >
      {hasDot && <span aria-hidden className="size-1.5 rounded-full bg-current" />}
      {children}
    </Comp>
  );
}

export { Badge, badgeVariants };
