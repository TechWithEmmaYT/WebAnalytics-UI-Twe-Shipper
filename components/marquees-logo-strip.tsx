"use client";

import { useState, type ReactNode } from "react";
import { Marquee } from "@/components/ui/twe-ui/marquee";
import { cn } from "@/lib/utils";

export interface Logo {
  name: string;
  src: string;
  width: number;
  height: number;
  fallbackSrc?: string;
  isDark?: boolean;
}

export interface LogoStripProps {
  logos?: Logo[];
  title?: ReactNode;
  className?: string;
}

const svgLogo = (slug: string, domain: string) => ({
  src: `https://cdn.svglogos.dev/logos/${slug}.svg`,
  fallbackSrc: `https://www.google.com/s2/favicons?domain=${domain}&sz=128`,
});

const DEFAULT_LOGOS: Logo[] = [
  { name: "Vercel", ...svgLogo("vercel", "vercel.com"), width: 96, height: 20, isDark: true },
  { name: "Stripe", ...svgLogo("stripe", "stripe.com"), width: 64, height: 27 },
  { name: "Linear", ...svgLogo("linear", "linear.app"), width: 88, height: 22, isDark: true },
  { name: "Supabase", ...svgLogo("supabase", "supabase.com"), width: 104, height: 20, isDark: true },
  { name: "Notion", ...svgLogo("notion", "notion.so"), width: 78, height: 27, isDark: true },
  { name: "Cloudflare", ...svgLogo("cloudflare", "cloudflare.com"), width: 110, height: 16, isDark: true },
  { name: "GitHub", ...svgLogo("github", "github.com"), width: 80, height: 22, isDark: true },
];

const DEFAULT_TITLE = (
  <>
    Powering the best teams,
    <br />
    from startups to enterprise
  </>
);

function LogoImage({ logo }: { logo: Logo }) {
  const [hasFailed, setHasFailed] = useState(false);
  const useFallback = hasFailed && logo.fallbackSrc;

  return (
    <img
      src={useFallback ? logo.fallbackSrc : logo.src}
      alt={logo.name}
      width={useFallback ? logo.height : logo.width}
      height={logo.height}
      loading="lazy"
      onError={() => setHasFailed(true)}
      className={cn("h-auto max-w-none opacity-70", logo.isDark && "dark:invert")}
    />
  );
}

function BlurEdge({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute inset-y-0 w-24 backdrop-blur-[2px]",
        side === "left"
          ? "left-0 [mask-image:linear-gradient(to_right,black,transparent)]"
          : "right-0 [mask-image:linear-gradient(to_left,black,transparent)]",
      )}
    />
  );
}

export default function LogoStrip({ logos = DEFAULT_LOGOS, title = DEFAULT_TITLE, className }: LogoStripProps) {
  return (
    <section className={cn("w-full bg-background py-20", className)}>
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-6 md:flex-row">
        <p className="shrink-0 text-center text-sm text-muted-foreground md:w-56 md:border-r md:pr-8 md:text-right">
          {title}
        </p>
        <div className="relative w-full min-w-0">
          <Marquee speed={36} hoverSpeed={0.25} autoFill fade className="py-4 [--marquee-gap:3.5rem]">
            {logos.map((logo) => (
              <div key={logo.name} className="flex h-8 items-center">
                <LogoImage logo={logo} />
              </div>
            ))}
          </Marquee>
          <BlurEdge side="left" />
          <BlurEdge side="right" />
        </div>
      </div>
    </section>
  );
}
