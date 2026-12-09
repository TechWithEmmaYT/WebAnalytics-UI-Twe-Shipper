import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva("relative grid w-full grid-cols-[0_1fr] items-start gap-y-1 rounded-[6px] border border-dashed px-3.5 py-3 text-[13px] has-[>svg]:grid-cols-[1rem_1fr] has-[>svg]:gap-x-3 [&>svg]:size-4 [&>svg]:translate-y-px [&>svg]:text-current", {
  variants: {
    variant: {
      default: "border-foreground/25 bg-card text-card-foreground",
      info: "border-primary/50 bg-primary/[0.04] text-foreground [&>svg]:text-primary",
      success: "border-emerald-600/50 bg-emerald-500/[0.05] text-foreground [&>svg]:text-emerald-600",
      warning: "border-amber-500/60 bg-amber-500/[0.06] text-foreground [&>svg]:text-amber-600",
      destructive: "border-destructive/50 bg-destructive/[0.04] text-destructive",
    },
  },
  defaultVariants: { variant: "default" },
});

function Alert({ className, variant, ...props }: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>) {
  return <div data-slot="alert" role="alert" className={cn(alertVariants({ variant }), className)} {...props} />;
}

function AlertTitle({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-title" className={cn("col-start-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em]", className)} {...props} />;
}

function AlertDescription({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="alert-description" className={cn("col-start-2 grid justify-items-start gap-1 text-[13px] text-muted-foreground [&_p]:leading-relaxed", className)} {...props} />;
}

export { Alert, AlertDescription, AlertTitle };
