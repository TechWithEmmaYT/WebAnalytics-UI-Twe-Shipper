import type { ReactNode } from "react";
import { NumberTicker } from "@/components/ui/twe-ui/number-ticker";
import { cn } from "@/lib/utils";

export interface Stat {
  label: string;
  description: string;
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
}

export interface GridStatsProps {
  stats?: Stat[];
  title?: ReactNode;
  description?: ReactNode;
  className?: string;
}

const DEFAULT_STATS: Stat[] = [
  {
    label: "Faster launches",
    description: "From idea to live page, on average.",
    value: 3.2,
    decimals: 1,
    suffix: "x",
  },
  { label: "Hours saved", description: "Per project, compared with building from scratch.", value: 40, suffix: "h" },
  { label: "Blocks", description: "Sections, pages and app screens to pick from.", value: 180, suffix: "+" },
  {
    label: "Paid out",
    description: "To builders who sell what they make.",
    value: 1.2,
    decimals: 1,
    prefix: "$",
    suffix: "M",
  },
  { label: "Lighthouse score", description: "Median performance score of shipped pages.", value: 98 },
  { label: "Countries", description: "Where people launch with it every week.", value: 72 },
];

const DEFAULT_TITLE = "Numbers that speak for themselves";
const DEFAULT_DESCRIPTION = "What changes when your team stops rebuilding the same sections.";

function PlusMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 12 12" className={cn("absolute size-3 text-foreground/40", className)}>
      <path d="M6 0v12M0 6h12" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

export default function GridStats({
  stats = DEFAULT_STATS,
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  className,
}: GridStatsProps) {
  return (
    <section className={cn("relative w-full overflow-hidden bg-background py-24", className)}>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
      />
      <div className="relative mx-auto max-w-5xl px-6">
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">{title}</h2>
          <p className="mt-3 text-muted-foreground">{description}</p>
        </div>
        <dl className="relative mt-12 grid border-t border-l bg-background/60 backdrop-blur-[1px] sm:grid-cols-2 lg:grid-cols-3">
          <PlusMark className="-top-1.5 -left-1.5" />
          <PlusMark className="-right-1.5 -bottom-1.5" />
          {stats.map((stat) => (
            <div key={stat.label} className="border-r border-b p-8">
              <dd className="text-4xl font-semibold tracking-tighter">
                <NumberTicker value={stat.value} decimals={stat.decimals} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
              <dt className="mt-4 text-sm font-medium">{stat.label}</dt>
              <p className="mt-1 text-sm text-muted-foreground">{stat.description}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
