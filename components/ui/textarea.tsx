import * as React from "react";
import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return <textarea data-slot="textarea" className={cn("field-sizing-content flex min-h-20 w-full rounded-[6px] border border-border bg-background px-2.5 py-2 font-mono text-[13px] transition-[color,box-shadow,border-color] outline-none placeholder:text-muted-foreground/70 hover:border-foreground/25 focus-visible:border-foreground/60 focus-visible:ring-[3px] focus-visible:ring-foreground/10 aria-invalid:border-destructive aria-invalid:ring-destructive/15 disabled:cursor-not-allowed disabled:bg-muted disabled:opacity-60", className)} {...props} />;
}

export { Textarea };
