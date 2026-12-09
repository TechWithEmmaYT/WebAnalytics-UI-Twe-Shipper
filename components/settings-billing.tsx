"use client";

import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Check,
  CreditCard,
  Download,
  KeyRound,
  Mail,
  MapPin,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { SettingsLayout } from "@/components/settings/settings-shell";
import { billingContact, billingInvoices, billingPlan, billingUsage } from "@/lib/data/billing";
import { routes } from "@/lib/routes";
import { account, workspace } from "@/lib/data/account";

interface UsageMeter {
  label: string;
  used: number;
  limit: number;
  unit?: string;
}

interface Invoice {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "Paid" | "Refunded";
}


const DEFAULT_PLAN = billingPlan;

const DEFAULT_USAGE: UsageMeter[] = billingUsage;

const DEFAULT_CARD = {
  brand: "Visa",
  last4: "4242",
  expires: "08/2028",
  logoSrc: "https://cdn.svglogos.dev/logos/visa.svg",
};

const DEFAULT_BILLING_CONTACT = billingContact;

const DEFAULT_INVOICES: Invoice[] = billingInvoices.slice(0, 5);

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 });

function useNotice() {
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 2400);
    return () => window.clearTimeout(timer);
  }, [notice]);

  return [notice, setNotice] as const;
}

function SettingsCard({
  title,
  description,
  footer,
  className,
  children,
}: {
  title: string;
  description?: string;
  footer?: ReactNode;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <section className={cn("overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs", className)}>
      <div className="p-5 sm:p-6">
        <h2 className="font-semibold">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
        {children && <div className="mt-5 empty:mt-0">{children}</div>}
      </div>
      {footer && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/40 px-5 py-3 sm:px-6">
          {footer}
        </div>
      )}
    </section>
  );
}

function NoticeToast({ message }: { message: string | null }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-4">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            role="status"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="flex items-center gap-2 rounded-full border bg-popover px-4 py-2 text-sm text-popover-foreground shadow-lg"
          >
            <Check className="size-4 text-emerald-500" /> {message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function DetailRow({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 py-3.5 first:pt-0 last:pb-0">
      <Icon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
      <div className="min-w-0 flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <div className="mt-0.5 text-sm">{children}</div>
      </div>
    </div>
  );
}

export default function BillingSettings() {
  const [billingInterval, setBillingInterval] = useState<"month" | "year">("month");
  const [notice, setNotice] = useNotice();

  const monthly = DEFAULT_PLAN.price;
  const yearly = monthly * 12 * (1 - DEFAULT_PLAN.yearlyDiscount / 100);
  const nextInvoice = billingInterval === "month" ? monthly : yearly;

  return (
    <SettingsLayout active="billing">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Billing</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your plan, usage, payment details and invoices.</p>
      </div>

      <section className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs">
        <div className="flex flex-col gap-6 p-5 sm:flex-row sm:items-start sm:justify-between sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold">{DEFAULT_PLAN.name} plan</h2>
              <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-400">
                Active
              </Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              {DEFAULT_PLAN.events} a month, billed {billingInterval}ly.
            </p>
            <p className="mt-5 text-3xl font-semibold tracking-tight tabular-nums">
              {currency.format(nextInvoice)}
              <span className="ml-1 text-sm font-normal text-muted-foreground">/ {billingInterval}</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Next invoice on {DEFAULT_PLAN.renewsOn}.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:items-end">
            <Link href={routes.pricing} className={buttonVariants()}>
              Upgrade to {DEFAULT_PLAN.nextPlan} <ArrowUpRight />
            </Link>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setNotice("We'll keep your data for 90 days if you cancel")}
            >
              Cancel plan
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-muted/40 px-5 py-3 sm:px-6">
          <p className="text-sm">
            {billingInterval === "month" ? (
              <>
                Pay yearly and save <span className="font-medium">{currency.format(monthly * 12 - yearly)}</span> a
                year.
              </>
            ) : (
              <>You're saving {DEFAULT_PLAN.yearlyDiscount}% with yearly billing.</>
            )}
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              const nextInterval = billingInterval === "month" ? "year" : "month";
              setBillingInterval(nextInterval);
              setNotice(`Switched to ${nextInterval}ly billing from ${DEFAULT_PLAN.renewsOn}`);
            }}
          >
            Switch to {billingInterval === "month" ? "yearly" : "monthly"}
          </Button>
        </div>
      </section>

      <SettingsCard
        title="Usage"
        description={`This billing period, until ${DEFAULT_PLAN.renewsOn}.`}
        footer={
          <>
            <p className="text-xs text-muted-foreground">We email you at 80% and 100% of every limit.</p>
            <Link href={routes.invoices} className={cn(buttonVariants({ variant: "link", size: "sm" }), "h-auto px-0")}>
              Compare plans <ArrowUpRight />
            </Link>
          </>
        }
      >
        <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {DEFAULT_USAGE.map((meter) => {
            const percent = Math.min(100, (meter.used / meter.limit) * 100);
            const isHigh = percent >= 80;
            return (
              <div key={meter.label}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium">{meter.label}</span>
                  <span
                    className={cn("tabular-nums text-muted-foreground", isHigh && "text-amber-600 dark:text-amber-400")}
                  >
                    {Math.round(percent)}%
                  </span>
                </div>
                <Progress
                  value={percent}
                  aria-label={`${meter.label} used`}
                  className={cn("mt-2 h-1.5", isHigh && "[&>*]:bg-amber-500")}
                />
                <p className="mt-1.5 text-xs text-muted-foreground tabular-nums">
                  {number.format(meter.used)} of {number.format(meter.limit)}
                  {meter.unit ? ` ${meter.unit}` : ""}
                </p>
              </div>
            );
          })}
        </div>
      </SettingsCard>

      <SettingsCard title="Payment details">
        <div className="grid gap-6 md:grid-cols-[17rem_minmax(0,1fr)]">
          <div className="flex flex-col gap-3">
            <div className="relative flex aspect-[1.586] flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-neutral-800 to-neutral-950 p-4 text-white shadow-md ring-1 ring-black/10">
              <div className="flex items-start justify-between">
                <span className="text-xs text-white/60">{workspace.name}</span>
                <span className="rounded bg-white px-1.5 py-1">
                  <img
                    src={DEFAULT_CARD.logoSrc}
                    alt={DEFAULT_CARD.brand}
                    width={36}
                    height={12}
                    className="h-3 w-auto"
                  />
                </span>
              </div>
              <div>
                <p className="font-mono text-base tracking-widest">•••• •••• •••• {DEFAULT_CARD.last4}</p>
                <div className="mt-2 flex justify-between text-xs text-white/60">
                  <span>{account.user.name}</span>
                  <span className="tabular-nums">{DEFAULT_CARD.expires}</span>
                </div>
              </div>
            </div>
            <Button variant="outline" size="sm" onClick={() => setNotice("Opening secure card form...")}>
              <CreditCard /> Update card
            </Button>
          </div>
          <div className="divide-y">
            <DetailRow icon={Mail} label="Invoices go to">
              {DEFAULT_BILLING_CONTACT.email}
            </DetailRow>
            <DetailRow icon={MapPin} label="Billing address">
              {DEFAULT_BILLING_CONTACT.address}
            </DetailRow>
            <DetailRow icon={ShieldCheck} label="Tax ID">
              {DEFAULT_BILLING_CONTACT.taxId}
            </DetailRow>
            <div className="pt-3.5">
              <Button variant="ghost" size="sm" className="-ml-3" onClick={() => setNotice("Billing details saved")}>
                Edit billing details
              </Button>
            </div>
          </div>
        </div>
      </SettingsCard>

      <section className="overflow-hidden rounded-2xl border bg-card text-card-foreground shadow-xs">
        <div className="flex items-center justify-between gap-3 p-5 sm:p-6">
          <div>
            <h2 className="font-semibold">Invoices</h2>
            <p className="mt-1 text-sm text-muted-foreground">Download a PDF for your records.</p>
          </div>
          <Button variant="outline" size="sm" onClick={() => setNotice("We'll email you every invoice as a ZIP")}>
            <Download /> Download all
          </Button>
        </div>
        <div className="relative overflow-x-auto">
          <table className="w-full min-w-[34rem] text-sm">
            <thead>
              <tr className="border-y bg-muted/40 text-left text-xs text-muted-foreground">
                <th className="px-5 py-2 font-medium sm:px-6">Date</th>
                <th className="px-3 py-2 font-medium">Description</th>
                <th className="px-3 py-2 font-medium">Status</th>
                <th className="px-3 py-2 text-right font-medium">Amount</th>
                <th className="w-14 px-5 py-2 sm:px-6">
                  <span className="sr-only">Download</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {DEFAULT_INVOICES.map((invoice) => (
                <tr key={invoice.id} className="transition-colors hover:bg-muted/30">
                  <td className="px-5 py-3 whitespace-nowrap sm:px-6">
                    <p className="font-medium">{invoice.date}</p>
                    <p className="font-mono text-xs text-muted-foreground">{invoice.id}</p>
                  </td>
                  <td className="px-3 py-3 text-muted-foreground">{invoice.description}</td>
                  <td className="px-3 py-3">
                    {invoice.status === "Paid" ? (
                      <Badge variant="outline" className="border-emerald-500/30 text-emerald-700 dark:text-emerald-400">
                        <Check /> Paid
                      </Badge>
                    ) : (
                      <Badge variant="secondary">Refunded</Badge>
                    )}
                  </td>
                  <td
                    className={cn(
                      "px-3 py-3 text-right font-medium tabular-nums",
                      invoice.status === "Refunded" && "text-muted-foreground line-through",
                    )}
                  >
                    {currency.format(invoice.amount)}
                  </td>
                  <td className="px-5 py-3 text-right sm:px-6">
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Download invoice ${invoice.id}`}
                      onClick={() => setNotice(`${invoice.id}.pdf downloaded`)}
                      className="size-8 text-muted-foreground"
                    >
                      <Download />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <NoticeToast message={notice} />
    </SettingsLayout>
  );
}
