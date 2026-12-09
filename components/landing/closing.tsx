"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "motion/react";
import { LiveDot } from "@/components/app/live-dot";
import { PaymentFeed } from "@/components/app/payment-feed";
import { buttonVariants } from "@/components/ui/button";
import { FrameCorners, FrameGrid, FrameRow } from "@/components/ui/twe-ui/frame-lines";
import { cn } from "@/lib/utils";
import { closing, primaryAction, secondaryAction } from "./data";

export function Closing() {
  return (
    <section className="dark bg-background text-foreground">
      <FrameRow innerClassName="grid items-center gap-12 overflow-hidden px-6 py-24 sm:py-32 lg:grid-cols-[minmax(0,1fr)_26rem] lg:px-12">
        <FrameGrid size={48} dots fade="edges" className="text-border" />
        <FrameCorners className="inset-4" />
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <span className="inline-flex items-center gap-2 rounded-md border bg-card px-2.5 py-1 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
            <LiveDot /> {closing.status}
          </span>
          <h2 className="mt-6 max-w-xl text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
            {closing.title}
          </h2>
          <p className="mt-5 max-w-md text-muted-foreground text-balance">{closing.description}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={primaryAction.href} className={cn(buttonVariants({ size: "lg" }), "group h-11 px-6")}>
              {primaryAction.label}
              <ArrowRight className="transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={secondaryAction.href}
              className={cn(buttonVariants({ variant: "outline", size: "lg" }), "h-11 px-6")}
            >
              {secondaryAction.label}
            </Link>
          </div>
          <p className="mt-5 font-mono text-[11px] text-muted-foreground uppercase tracking-[0.08em]">
            {closing.reassurance}
          </p>
        </motion.div>
        <PaymentFeed visible={6} className="relative hidden sm:block" />
      </FrameRow>
    </section>
  );
}
