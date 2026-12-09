import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

const buttonVariants = cva("relative inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-[6px] text-[13px] font-medium transition-[color,background-color,border-color,box-shadow] outline-none select-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-1 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-3.5", {
  variants: {
    variant: {
      default: "bg-primary text-primary-foreground hover:bg-primary/90",
      secondary: "border border-border bg-muted text-foreground hover:bg-foreground/[0.08]",
      outline: "border border-border bg-background text-foreground shadow-[0_1px_0_rgb(0_0_0/0.04)] hover:border-foreground/30 hover:bg-muted/60",
      ghost: "text-muted-foreground hover:bg-muted hover:text-foreground",
      link: "h-auto px-0 font-mono text-[12px] uppercase tracking-[0.06em] text-foreground underline-offset-4 hover:underline",
      destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/30",
    },
    size: {
      xs: "h-6 gap-1 rounded-[4px] px-2 text-xs",
      sm: "h-7 gap-1 rounded-[5px] px-2.5 text-xs",
      default: "h-8 px-3",
      lg: "h-9 px-4 text-sm",
      icon: "size-8",
      "icon-sm": "size-7 rounded-[5px]",
      "icon-lg": "size-9",
    },
  },
  defaultVariants: { variant: "default", size: "default" },
});

interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  isLoading?: boolean;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  isLoading = false,
  disabled,
  children,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? "default"}
      aria-busy={isLoading || undefined}
      disabled={disabled || isLoading}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    >
      {isLoading && <Loader2 className="animate-spin" />}
      {children}
    </Comp>
  );
}

export { Button, buttonVariants };
