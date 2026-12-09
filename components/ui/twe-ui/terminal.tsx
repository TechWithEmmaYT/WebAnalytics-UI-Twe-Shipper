"use client";

import {
  Children,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

interface StepState {
  index: number;
  isShown: boolean;
  isActive: boolean;
  isInstant: boolean;
  advance: (index: number) => void;
}

const StepContext = createContext<StepState>({
  index: 0,
  isShown: true,
  isActive: false,
  isInstant: true,
  advance: () => {},
});

function useStep() {
  const { index, advance, ...state } = useContext(StepContext);
  const onDone = useCallback(() => advance(index), [advance, index]);
  return { ...state, onDone };
}

export interface TerminalProps extends ComponentProps<"div"> {
  title?: string;
  variant?: "dark" | "light";
  sequence?: boolean;
  loopDelay?: number;
  autoScroll?: boolean;
  bodyClassName?: string;
}

export function Terminal({
  title = "~/my-app — zsh",
  variant = "dark",
  sequence = true,
  loopDelay,
  autoScroll = false,
  className,
  bodyClassName,
  children,
  ...props
}: TerminalProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(rootRef, { once: true, amount: 0.3 });
  const reduceMotion = useReducedMotion();
  const isInstant = !sequence || Boolean(reduceMotion);
  const steps = Children.toArray(children);
  const [active, setActive] = useState(0);
  const isFinished = active >= steps.length;
  const advance = useCallback((index: number) => setActive((current) => (current === index ? index + 1 : current)), []);

  useEffect(() => {
    if (!isFinished || isInstant || loopDelay === undefined) return;
    const timer = setTimeout(() => setActive(0), loopDelay);
    return () => clearTimeout(timer);
  }, [isFinished, isInstant, loopDelay]);

  useEffect(() => {
    if (!autoScroll || !bodyRef.current) return;
    bodyRef.current.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [active, autoScroll]);

  return (
    <div
      ref={rootRef}
      className={cn(
        "overflow-hidden rounded-xl font-mono text-[13px] leading-6 shadow-2xl",
        variant === "dark"
          ? "bg-zinc-950 text-zinc-300 ring-1 ring-white/10"
          : "bg-card text-card-foreground ring-1 ring-border",
        className,
      )}
      {...props}
    >
      <div
        className={cn(
          "flex items-center gap-1.5 border-b px-4 py-3",
          variant === "dark" ? "border-white/10" : "border-border bg-muted/50",
        )}
      >
        <span className="size-2.5 rounded-full bg-red-400" />
        <span className="size-2.5 rounded-full bg-amber-400" />
        <span className="size-2.5 rounded-full bg-emerald-400" />
        <span
          className={cn(
            "ml-3 truncate font-sans text-xs",
            variant === "dark" ? "text-zinc-500" : "text-muted-foreground",
          )}
        >
          {title}
        </span>
      </div>
      <div ref={bodyRef} className={cn("flex flex-col overflow-y-auto p-4 [scrollbar-width:none]", bodyClassName)}>
        {steps.map((step, index) => (
          <StepContext.Provider
            key={index}
            value={{
              index,
              isShown: isInstant || (isInView && index <= active),
              isActive: !isInstant && isInView && index === active,
              isInstant,
              advance,
            }}
          >
            {step}
          </StepContext.Provider>
        ))}
      </div>
    </div>
  );
}

export interface TerminalCommandProps {
  children: string;
  prompt?: ReactNode;
  speed?: number;
  className?: string;
}

export function TerminalCommand({ children, prompt = "$", speed = 38, className }: TerminalCommandProps) {
  const { isShown, isActive, isInstant, onDone } = useStep();
  const [length, setLength] = useState(isInstant ? children.length : 0);
  const isTyping = isActive && length < children.length;

  useEffect(() => {
    if (isInstant) return setLength(children.length);
    if (!isShown) return setLength(0);
    if (!isActive) return;
    if (length >= children.length) {
      const timer = setTimeout(onDone, 350);
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(() => setLength((current) => current + 1), speed);
    return () => clearTimeout(timer);
  }, [isShown, isActive, isInstant, length, children.length, speed, onDone]);

  if (!isShown) return null;

  return (
    <p className={cn("flex gap-2 whitespace-pre-wrap break-all", className)}>
      <span className="shrink-0 select-none opacity-50">{prompt}</span>
      <span>
        {children.slice(0, length)}
        {(isTyping || (isActive && length >= children.length)) && (
          <span className="ml-px inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] animate-pulse bg-current" />
        )}
      </span>
    </p>
  );
}

const TONES = {
  default: "",
  muted: "opacity-55",
  success: "text-emerald-400",
  info: "text-sky-400",
  warning: "text-amber-400",
  error: "text-red-400",
};

export interface TerminalLineProps {
  children: ReactNode;
  tone?: keyof typeof TONES;
  delay?: number;
  className?: string;
}

export function TerminalLine({ children, tone = "default", delay = 220, className }: TerminalLineProps) {
  const { isShown, isActive, isInstant, onDone } = useStep();

  useEffect(() => {
    if (!isActive) return;
    const timer = setTimeout(onDone, delay);
    return () => clearTimeout(timer);
  }, [isActive, delay, onDone]);

  if (!isShown) return null;

  return (
    <motion.div
      initial={isInstant ? false : { opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className={cn("whitespace-pre-wrap", TONES[tone], className)}
    >
      {children}
    </motion.div>
  );
}

const SPINNER = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];

export interface TerminalSpinnerProps {
  children: ReactNode;
  done?: ReactNode;
  duration?: number;
  className?: string;
}

export function TerminalSpinner({ children, done, duration = 1400, className }: TerminalSpinnerProps) {
  const { isShown, isActive, isInstant, onDone } = useStep();
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!isActive) return;
    const spin = setInterval(() => setFrame((current) => (current + 1) % SPINNER.length), 80);
    const finish = setTimeout(onDone, duration);
    return () => {
      clearInterval(spin);
      clearTimeout(finish);
    };
  }, [isActive, duration, onDone]);

  if (!isShown) return null;
  const isSpinning = isActive && !isInstant;

  return (
    <div className={cn("flex gap-2", className)}>
      <span className={isSpinning ? "text-sky-400" : "text-emerald-400"}>{isSpinning ? SPINNER[frame] : "✓"}</span>
      <span>{isSpinning ? children : (done ?? children)}</span>
    </div>
  );
}
