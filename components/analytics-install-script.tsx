"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, Copy, LoaderCircle } from "lucide-react";
import { SegmentedControl } from "@/components/ui/twe-ui/segmented-control";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";
import { Logo } from "@/components/brand/logo";
import { routes } from "@/lib/routes";
import { site } from "@/lib/site";

type Platform = "html" | "nextjs" | "wordpress" | "webflow";

const DEFAULT_DOMAIN = "northwind.app";
const DEFAULT_SCRIPT_SRC = site.scriptSrc;
const DEFAULT_BACK_HREF = "/sites/new";
const DEFAULT_STEPS = ["Add site", "Install script", "See your stats"];
const DEFAULT_FIRST_VISIT = { page: "/pricing", city: "Lisbon", country: "pt" };
const DEFAULT_WAIT_MS = 4500;

const DEFAULT_PLATFORMS: { value: Platform; label: string; hint: string }[] = [
  { value: "html", label: "HTML", hint: "Paste it inside the <head> of every page." },
  { value: "nextjs", label: "Next.js", hint: "Add it to app/layout.tsx, inside <head>." },
  { value: "wordpress", label: "WordPress", hint: "Appearance → Theme file editor → header.php, before </head>." },
  { value: "webflow", label: "Webflow", hint: "Site settings → Custom code → Head code, then publish." },
];

const getSnippet = (platform: Platform, domain: string) => {
  if (platform === "nextjs") {
    return `import Script from "next/script";\n\n<Script\n  defer\n  data-domain="${domain}"\n  src="${DEFAULT_SCRIPT_SRC}"\n/>`;
  }
  return `<script\n  defer\n  data-domain="${domain}"\n  src="${DEFAULT_SCRIPT_SRC}"\n></script>`;
};

export default function AnalyticsInstallScript() {
  const domain = useSearchParams().get("domain") || DEFAULT_DOMAIN;
  const [platform, setPlatform] = useState<Platform>("html");
  const [isCopied, setIsCopied] = useState(false);
  const [isReceived, setIsReceived] = useState(false);
  const snippet = getSnippet(platform, domain);
  const hint = DEFAULT_PLATFORMS.find((item) => item.value === platform)?.hint;

  useEffect(() => {
    const timer = window.setTimeout(() => setIsReceived(true), DEFAULT_WAIT_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const copy = () => {
    void navigator.clipboard?.writeText(snippet);
    setIsCopied(true);
    window.setTimeout(() => setIsCopied(false), 1600);
  };

  return (
    <div className="min-h-svh w-full bg-muted/40 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-xl">
        <div className="flex items-center justify-between">
          <Logo href={routes.home} />
          <ol className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
            {DEFAULT_STEPS.map((step, index) => (
              <li key={step} className={cn("flex items-center gap-2", index === 1 && "font-medium text-foreground")}>
                {index > 0 && <span className="h-px w-4 bg-border" />}
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 rounded-3xl border bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_30px_80px_-40px_rgb(0_0_0/0.3)]">
          <div className="p-6 sm:p-8">
            <h1 className="text-2xl font-semibold tracking-tight">Install the script</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              One line on your site for <span className="font-medium text-foreground">{domain}</span>. Pick
              where it runs.
            </p>

            <SegmentedControl
              aria-label="Platform"
              options={DEFAULT_PLATFORMS.map(({ value, label }) => ({ value, label }))}
              value={platform}
              onValueChange={setPlatform}
              className="mt-6 w-full [&>*]:flex-1"
            />

            <div className="relative mt-4 overflow-hidden rounded-xl border bg-muted/50">
              <pre className="overflow-x-auto p-4 pr-24 font-mono text-[13px] leading-relaxed">
                <code>{snippet}</code>
              </pre>
              <Button variant="outline" size="sm" onClick={copy} className="absolute top-3 right-3 w-20 bg-background">
                {isCopied ? <Check /> : <Copy />}
                {isCopied ? "Copied" : "Copy"}
              </Button>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{hint}</p>
          </div>

          <div
            role="status"
            className={cn(
              "flex items-center gap-3 border-t px-6 py-4 text-sm transition-colors sm:px-8",
              isReceived && "bg-emerald-500/5",
            )}
          >
            {isReceived ? (
              <>
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                  <Check className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-medium">It works. First visit just came in.</span>
                  <span className="flex items-center gap-1.5 text-muted-foreground">
                    <img
                      src={`https://flagcdn.com/${DEFAULT_FIRST_VISIT.country}.svg`}
                      alt=""
                      width={16}
                      height={12}
                      className="h-3 w-4 rounded-[2px] object-cover"
                    />
                    {DEFAULT_FIRST_VISIT.city} on <span className="font-mono text-xs">{DEFAULT_FIRST_VISIT.page}</span>
                  </span>
                </span>
              </>
            ) : (
              <>
                <LoaderCircle className="size-5 shrink-0 animate-spin text-muted-foreground" />
                <span className="flex-1 text-muted-foreground">
                  Waiting for the first visit. Open your site in a new tab.
                </span>
              </>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <Link href={DEFAULT_BACK_HREF} className={buttonVariants({ variant: "ghost" })}>
            Back
          </Link>
          <Link href={routes.dashboard} className={buttonVariants({ variant: isReceived ? "default" : "outline" })}>
            {isReceived ? "Go to dashboard" : "Skip for now"}
            <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  );
}
