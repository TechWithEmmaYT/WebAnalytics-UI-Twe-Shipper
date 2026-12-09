"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Minus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { FrameRow } from "@/components/ui/twe-ui/frame-lines";
import { SegmentedControl } from "@/components/ui/twe-ui/segmented-control";
import { routes } from "@/lib/routes";
import { cn } from "@/lib/utils";
import { pricing } from "./data";
import { SectionHeading } from "./section-heading";

type Billing = "monthly" | "yearly";

export function Pricing({ showComparison = true, headingLevel = "h2" }: { showComparison?: boolean; headingLevel?: "h1" | "h2" }) {
  const [billing, setBilling] = useState<Billing>("yearly");

  return (
    <section id="pricing" className="scroll-mt-14">
      <FrameRow innerClassName="px-6 py-20 sm:py-24" marks="bottom">
        {headingLevel === "h1" ? (
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">{pricing.eyebrow}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-5xl">{pricing.title}</h1>
            <p className="mt-3 text-muted-foreground text-balance">{pricing.description}</p>
          </div>
        ) : (
          <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} description={pricing.description} />
        )}
        <div className="mt-8 flex justify-center">
          <SegmentedControl
            aria-label="Billing period"
            options={[
              { value: "monthly", label: "Monthly" },
              { value: "yearly", label: "Yearly · 2 months free" },
            ]}
            value={billing}
            onValueChange={setBilling}
          />
        </div>
      </FrameRow>

      <FrameRow>
        <div className="grid md:grid-cols-3">
          {pricing.plans.map((plan, index) => {
            const price = billing === "yearly" ? Math.round((plan.monthly * 10) / 12) : plan.monthly;
            return (
              <article
                key={plan.name}
                className={cn(
                  "relative flex flex-col border-b border-dashed p-6 sm:p-8 md:border-b-0",
                  index > 0 && "md:border-l",
                  plan.popular && "bg-card",
                )}
              >
                {plan.popular && <span aria-hidden className="absolute inset-x-0 top-0 h-0.5 bg-foreground" />}
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-mono text-[12px] font-medium uppercase tracking-[0.08em]">{plan.name}</h3>
                  {plan.popular && <Badge>Most popular</Badge>}
                </div>
                <p className="mt-2 text-[13px] text-muted-foreground">{plan.description}</p>
                <p className="mt-6 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight tabular-nums">${price}</span>
                  <span className="text-[13px] text-muted-foreground">/ month</span>
                </p>
                <p className="mt-1 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
                  {plan.events}
                  {billing === "yearly" && <> · billed ${price * 12}/yr</>}
                </p>
                <Link
                  href={routes.signUp}
                  className={cn(buttonVariants({ variant: plan.popular ? "default" : "outline" }), "mt-6 h-10 w-full")}
                >
                  {plan.cta}
                </Link>
                <ul className="mt-6 grid gap-2.5 text-[13px]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 size-3.5 shrink-0" strokeWidth={2.5} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </FrameRow>

      {showComparison && (
        <FrameRow>
          <Table className="min-w-[640px]">
            <TableHeader>
              <TableRow>
                <TableHead className="w-[34%] pl-6">Compare plans</TableHead>
                {pricing.plans.map((plan) => (
                  <TableHead key={plan.name} className="text-center">
                    {plan.name}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {pricing.comparison.map((row) => (
                <TableRow key={row.label}>
                  <TableCell className="pl-6 font-medium">{row.label}</TableCell>
                  {row.values.map((value, index) => (
                    <TableCell key={index} className="text-center">
                      {value === true ? (
                        <Check className="mx-auto size-4" aria-label="Included" />
                      ) : value === false ? (
                        <Minus className="mx-auto size-4 text-muted-foreground" aria-label="Not included" />
                      ) : (
                        value
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </FrameRow>
      )}

      <FrameRow innerClassName="px-6 py-5">
        <p className="text-center font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
          {pricing.footnote}
        </p>
      </FrameRow>
    </section>
  );
}
