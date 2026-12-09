"use client";

import { useEffect, useRef, useState, type ComponentProps, type KeyboardEvent } from "react";
import { motion, useAnimationFrame, useMotionValue, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface MarqueeProps extends ComponentProps<"div"> {
  speed?: number;
  reverse?: boolean;
  vertical?: boolean;
  hoverSpeed?: number;
  pauseOnKeyboard?: boolean;
  autoFill?: boolean;
  fade?: boolean;
}

const FADE_MASK = {
  horizontal: "[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]",
  vertical: "[mask-image:linear-gradient(to_bottom,transparent,black_12%,black_88%,transparent)]",
};

function Marquee({
  speed = 40,
  reverse = false,
  vertical = false,
  hoverSpeed = 1,
  pauseOnKeyboard = false,
  autoFill = false,
  fade = false,
  className,
  children,
  onKeyDown,
  ...props
}: MarqueeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const isHovered = useRef(false);
  const [isPaused, setIsPaused] = useState(false);
  const [copies, setCopies] = useState(2);
  const offset = useMotionValue(0);
  const shouldReduceMotion = useReducedMotion();

  const measure = (element: HTMLElement | null) => (vertical ? element?.offsetHeight : element?.offsetWidth) ?? 0;

  useEffect(() => {
    if (!autoFill) return;
    const observer = new ResizeObserver(() => {
      const copyLength = measure(copyRef.current);
      if (copyLength) setCopies(Math.max(2, Math.ceil(measure(rootRef.current) / copyLength) + 1));
    });
    if (rootRef.current) observer.observe(rootRef.current);
    if (copyRef.current) observer.observe(copyRef.current);
    return () => observer.disconnect();
  }, [autoFill, vertical]);

  useAnimationFrame((_, delta) => {
    const loopLength = measure(copyRef.current);
    if (!loopLength || shouldReduceMotion || isPaused) return;

    const step = speed * (delta / 1000) * (isHovered.current ? hoverSpeed : 1);
    const next = offset.get() + (reverse ? step : -step);
    offset.set(next <= -loopLength ? next + loopLength : next > 0 ? next - loopLength : next);
  });

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    if (!pauseOnKeyboard || event.key !== " ") return;
    event.preventDefault();
    setIsPaused((value) => !value);
  };

  return (
    <div
      ref={rootRef}
      data-slot="marquee"
      data-orientation={vertical ? "vertical" : "horizontal"}
      data-paused={isPaused || undefined}
      tabIndex={pauseOnKeyboard ? 0 : undefined}
      onKeyDown={handleKeyDown}
      onPointerEnter={() => (isHovered.current = true)}
      onPointerLeave={() => (isHovered.current = false)}
      className={cn(
        "flex overflow-hidden [--marquee-gap:1rem]",
        vertical && "flex-col",
        fade && FADE_MASK[vertical ? "vertical" : "horizontal"],
        pauseOnKeyboard && "rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50",
        className,
      )}
      {...props}
    >
      <motion.div
        data-slot="marquee-track"
        style={vertical ? { y: offset } : { x: offset }}
        className={cn("flex shrink-0", vertical ? "flex-col" : "w-max")}
      >
        {Array.from({ length: copies }, (_, copy) => (
          <div
            key={copy}
            ref={copy === 0 ? copyRef : undefined}
            aria-hidden={copy > 0 || undefined}
            className={cn(
              "flex shrink-0 gap-(--marquee-gap)",
              vertical ? "flex-col pb-(--marquee-gap)" : "pr-(--marquee-gap)",
            )}
          >
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export { Marquee, type MarqueeProps };
