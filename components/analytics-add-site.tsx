"use client";

import { useState } from "react";
import { ArrowRight, Check, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/brand/logo";
import { routes } from "@/lib/routes";

const DEFAULT_TIMEZONE = "Europe/London";
const DEFAULT_STEPS = ["Add site", "Install script", "See your stats"];

const DEFAULT_PROMISES = [
  "No cookies, so no cookie banner",
  "Script under 1 KB, loads after your page",
  "Your data stays yours, delete it any time",
];

const toDomain = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .replace(/^www\./, "")
    .replace(/\/.*$/, "");

const isDomain = (value: string) => /^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(value);

export default function AnalyticsAddSite() {
  const router = useRouter();
  const [domain, setDomain] = useState("");
  const cleanDomain = toDomain(domain);
  const isValid = isDomain(cleanDomain);

  return (
    <div className="min-h-svh w-full bg-muted/40 px-4 py-8 sm:py-12">
      <div className="mx-auto max-w-xl">
        <div className="flex items-center justify-between">
          <Logo href={routes.home} />
          <ol className="hidden items-center gap-2 text-xs text-muted-foreground sm:flex">
            {DEFAULT_STEPS.map((step, index) => (
              <li key={step} className={cn("flex items-center gap-2", index === 0 && "font-medium text-foreground")}>
                {index > 0 && <span className="h-px w-4 bg-border" />}
                {step}
              </li>
            ))}
          </ol>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (isValid) router.push(`${routes.installScript}?domain=${encodeURIComponent(cleanDomain)}`);
          }}
          className="mt-8 rounded-3xl border bg-card p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_30px_80px_-40px_rgb(0_0_0/0.3)] sm:p-8"
        >
          <h1 className="text-2xl font-semibold tracking-tight">Add your website</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Just the domain. Subdomains and every page under it are counted together.
          </p>

          <div className="mt-8 grid gap-2">
            <Label htmlFor="site-domain">Domain</Label>
            <div className="flex h-11 items-center rounded-lg border bg-transparent text-sm shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
              <span className="flex h-full items-center gap-2 border-r bg-muted/50 px-3 text-muted-foreground">
                {isValid ? (
                  <img
                    src={`https://www.google.com/s2/favicons?domain=${cleanDomain}&sz=64`}
                    alt=""
                    width={16}
                    height={16}
                    className="size-4 rounded-sm"
                  />
                ) : (
                  <Globe className="size-4" />
                )}
                https://
              </span>
              <Input
                id="site-domain"
                value={domain}
                onChange={(event) => setDomain(event.target.value)}
                placeholder="northwind.app"
                autoComplete="url"
                spellCheck={false}
                className="h-full flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent"
              />
              {isValid && <Check className="mr-3 size-4 text-emerald-600 dark:text-emerald-400" />}
            </div>
            <p className="text-xs text-muted-foreground">
              {domain && !isValid ? "That doesn't look like a domain yet." : "Leave out https:// and www."}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between rounded-xl border bg-muted/40 px-4 py-3 text-sm">
            <span className="text-muted-foreground">Reports use your time zone</span>
            <span className="font-medium">{DEFAULT_TIMEZONE}</span>
          </div>

          <Button type="submit" size="lg" className="mt-8 w-full" disabled={!isValid}>
            Add site
            <ArrowRight />
          </Button>
        </form>

        <ul className="mt-6 grid gap-2 px-2 text-sm text-muted-foreground">
          {DEFAULT_PROMISES.map((promise) => (
            <li key={promise} className="flex items-center gap-2">
              <Check className="size-4 text-primary" />
              {promise}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
