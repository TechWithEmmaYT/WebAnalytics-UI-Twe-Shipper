import * as React from "react";
import { cn } from "@/lib/utils";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return <input type={type} data-slot="input" className={cn("flex h-8 w-full min-w-0 rounded-[6px] border border-border bg-background px-2.5 py-1 font-mono text-[13px] transition-[color,box-shadow,border-color] outline-none placeholder:text-muted-foreground/70 selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-xs file:font-medium hover:border-foreground/25 focus-visible:border-foreground/60 focus-visible:ring-[3px] focus-visible:ring-foreground/10 aria-invalid:border-destructive aria-invalid:ring-destructive/15 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60", className)} {...props} />;
}

export { Input };
