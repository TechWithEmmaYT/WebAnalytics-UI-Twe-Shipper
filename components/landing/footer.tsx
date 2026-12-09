import Link from "next/link";
import { cacheLife } from "next/cache";
import { LiveDot } from "@/components/app/live-dot";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { site } from "@/lib/site";
import { footer } from "./data";

async function getYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();

  return (
    <footer className="w-full overflow-hidden bg-background">
      <div className="mx-auto max-w-6xl border-x border-dashed">
        <div className="grid border-b border-dashed lg:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div className="border-b border-dashed p-8 lg:border-r lg:border-b-0">
            <Logo />
            <p className="mt-4 max-w-xs text-[13px] text-muted-foreground">{footer.description}</p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-md border px-2.5 py-1.5 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
              <LiveDot /> {footer.status}
            </span>
          </div>
          {footer.columns.map((column) => (
            <div
              key={column.title}
              className="border-b border-dashed p-8 last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0"
            >
              <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">{column.title}</p>
              <ul className="mt-5 space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[13px] underline-offset-4 hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-center justify-between gap-4 px-8 py-6 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em] sm:flex-row">
          <p>
            © {year} {site.name} · {site.version}
          </p>
          <ThemeToggle />
        </div>

        <p
          aria-hidden
          className="-mb-[0.22em] select-none text-center text-[clamp(4rem,18vw,15rem)] leading-none font-semibold tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_var(--color-border)] [mask-image:linear-gradient(to_bottom,black_40%,transparent)]"
        >
          {site.name.toLowerCase()}
        </p>
      </div>
    </footer>
  );
}
