import type { ComponentProps } from "react";
import Link from "next/link";
import { site } from "@/lib/site";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

export function LogoMark({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      className={cn("grid size-7 shrink-0 place-items-center rounded-md bg-primary text-primary-foreground", className)}
      {...props}
    >
      <svg viewBox="0 0 24 24" className="size-[62%]" fill="none">
        <path d="M12 2v6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
        <path d="M12 8.5 17 14.2 12 22 7 14.2z" fill="currentColor" />
        <path d="M7 14.2h10" stroke="var(--color-primary)" strokeWidth="1.25" />
      </svg>
    </span>
  );
}

export interface LogoProps extends Omit<ComponentProps<"a">, "children" | "href"> {
  href?: string;
  showName?: boolean;
  markClassName?: string;
}

export function Logo({ href = routes.home, showName = true, className, markClassName, ...props }: LogoProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2 text-sm font-semibold tracking-tight", className)}
      {...props}
    >
      <LogoMark className={markClassName} />
      {showName ? site.name : <span className="sr-only">{site.name}</span>}
    </Link>
  );
}
