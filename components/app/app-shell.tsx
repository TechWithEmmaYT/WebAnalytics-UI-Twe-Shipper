"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  ChevronsUpDown,
  CreditCard,
  KeyRound,
  LogOut,
  Plus,
  UserRound,
} from "lucide-react";
import { LogoMark } from "@/components/brand/logo";
import { LiveDot } from "@/components/app/live-dot";
import { DashboardProvider, useDashboard } from "@/components/app/dashboard-context";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { ThemeSwitchButton } from "@/components/ui/theme-toggle";
import { ActionMenu, type ActionMenuItem } from "@/components/ui/twe-ui/action-menu";
import { account, ranges, sites, workspace } from "@/lib/data/account";
import { accountTabs, analyticsRoutes, analyticsTabs, isActiveHref } from "@/lib/nav";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";

function SiteSwitcher() {
  const router = useRouter();
  const { site, setSite } = useDashboard();

  const items: ActionMenuItem[] = [
    { type: "label", label: "Sites" },
    ...sites.map((item) => ({
      label: item.domain,
      media: <img src={item.faviconSrc} alt="" width={16} height={16} className="size-4 rounded-sm" />,
      checked: item.domain === site.domain,
      onSelect: () => setSite(item),
    })),
    { type: "separator" },
    { label: "Add a site", icon: Plus, onSelect: () => router.push(routes.addSite) },
  ];

  return (
    <ActionMenu label="Sites" items={items} align="start" className="min-w-60">
      {(trigger) => (
        <Button {...trigger} variant="ghost" size="sm" className="gap-2 px-2 font-semibold">
          <img src={site.faviconSrc} alt="" width={18} height={18} className="size-[18px] rounded-sm" />
          <span className="max-w-32 truncate sm:max-w-44">{site.domain}</span>
          <ChevronsUpDown className="text-muted-foreground" />
        </Button>
      )}
    </ActionMenu>
  );
}

function UserMenu() {
  const router = useRouter();
  const items: ActionMenuItem[] = [
    { type: "label", label: account.user.email },
    { label: "Account settings", icon: UserRound, onSelect: () => router.push(routes.settings) },
    { label: "Billing", icon: CreditCard, onSelect: () => router.push(routes.billing) },
    { label: "API keys", icon: KeyRound, onSelect: () => router.push(routes.apiKeys) },
    { type: "separator" },
    { label: "Sign out", icon: LogOut, onSelect: () => router.push(routes.signIn) },
  ];

  return (
    <ActionMenu label="Account" items={items} align="end" className="min-w-56">
      {(trigger) => (
        <button
          {...trigger}
          aria-label="Account menu"
          className="rounded-full outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Avatar className="size-8">
            <AvatarImage src={account.user.photoSrc} alt={account.user.name} />
            <AvatarFallback>{account.user.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </button>
      )}
    </ActionMenu>
  );
}

function TrialBar() {
  return (
    <div className="border-b bg-background">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-1.5 sm:px-6">
        <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
          {account.plan} trial · <span className="text-foreground tabular-nums">{account.trialDaysLeft} days</span>{" "}
          left
        </p>
        <Link
          href={routes.pricing}
          className="inline-flex items-center gap-1 text-xs font-medium underline-offset-4 hover:underline"
        >
          Pick a plan <ArrowRight className="size-3" />
        </Link>
      </div>
    </div>
  );
}

function AppHeader() {
  const pathname = usePathname();
  const { range, setRange } = useDashboard();
  const isAccount = pathname.startsWith(routes.settings);
  const tabs = isAccount ? accountTabs : analyticsTabs;
  const showRange = analyticsRoutes.includes(pathname);

  const rangeItems: ActionMenuItem[] = ranges.map((item) => ({
    label: item,
    checked: item === range,
    onSelect: () => setRange(item),
  }));

  return (
    <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4 sm:px-6">
        <Link href={routes.dashboard} aria-label="Dashboard home" className="shrink-0">
          <LogoMark />
        </Link>
        <span aria-hidden className="text-lg font-light text-border">
          /
        </span>
        {isAccount ? (
          <Link href={routes.dashboard} className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "gap-2 px-2")}>
            <ArrowLeft className="text-muted-foreground" />
            <span className="font-semibold">{workspace.name}</span>
            <span className="hidden text-muted-foreground sm:inline">· Account</span>
          </Link>
        ) : (
          <SiteSwitcher />
        )}
        {!isAccount && (
          <Link
            href={routes.realtime}
            className="hidden items-center gap-2 rounded-md border bg-background px-2 py-1 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em] transition-colors hover:text-foreground sm:flex"
          >
            <LiveDot />
            <span className="font-medium text-foreground tabular-nums">{account.onlineNow}</span> online
          </Link>
        )}
        <div className="ml-auto flex items-center gap-1.5">
          {showRange && (
            <ActionMenu label="Date range" items={rangeItems} align="end" className="min-w-44">
              {(trigger) => (
                <Button {...trigger} variant="outline" size="sm" className="gap-2">
                  <CalendarDays className="text-muted-foreground" />
                  <span className="hidden sm:inline">{range}</span>
                  <span className="sm:hidden">{range.replace("Last ", "")}</span>
                </Button>
              )}
            </ActionMenu>
          )}
          <ThemeSwitchButton />
          <UserMenu />
        </div>
      </div>
      <nav
        aria-label={isAccount ? "Account" : "Analytics"}
        className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-2 sm:px-4"
      >
        {tabs.map((tab) => (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={isActiveHref(pathname, tab) ? "page" : undefined}
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "relative mb-1.5 shrink-0 text-muted-foreground aria-[current=page]:text-foreground",
              "after:absolute after:inset-x-2 after:-bottom-1.5 after:h-0.5 aria-[current=page]:after:bg-foreground",
            )}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <DashboardProvider>
      <div className="min-h-svh bg-muted/40">
        <TrialBar />
        <AppHeader />
        {children}
      </div>
    </DashboardProvider>
  );
}
