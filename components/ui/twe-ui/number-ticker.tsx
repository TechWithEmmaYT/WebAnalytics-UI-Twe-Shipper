"use client";

import { useEffect, useRef, type ComponentProps } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/lib/utils";

interface NumberTickerProps extends Omit<ComponentProps<"span">, "children"> {
  value: number;
  startValue?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  delay?: number;
  locale?: string;
}

function NumberTicker({
  value,
  startValue = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  delay = 0,
  locale = "en-US",
  className,
  ...props
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const shouldReduceMotion = useReducedMotion();
  const motionValue = useMotionValue(startValue);
  const spring = useSpring(motionValue, { stiffness: 60, damping: 20 });

  const format = (number: number) =>
    `${prefix}${number.toLocaleString(locale, { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;

  useEffect(() => {
    if (!isInView) return;
    if (shouldReduceMotion) {
      spring.jump(value);
      return;
    }
    const timer = setTimeout(() => motionValue.set(value), delay * 1000);
    return () => clearTimeout(timer);
  }, [isInView, shouldReduceMotion, value, delay, motionValue, spring]);

  useEffect(
    () =>
      spring.on("change", (latest) => {
        if (ref.current) ref.current.textContent = format(latest);
      }),
    [spring, decimals, prefix, suffix, locale],
  );

  return (
    <span ref={ref} data-slot="number-ticker" className={cn("inline-block tabular-nums", className)} {...props}>
      {format(startValue)}
    </span>
  );
}

export { NumberTicker, type NumberTickerProps };
