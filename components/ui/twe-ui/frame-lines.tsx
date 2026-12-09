import type { ComponentProps, CSSProperties } from "react";
import { cn } from "@/lib/utils";

type FrameMarks = "top" | "bottom" | "both";
type FrameFade = "none" | "center" | "bottom" | "edges";

const FADES: Record<FrameFade, string | undefined> = {
  none: undefined,
  center: "radial-gradient(ellipse 60% 60% at 50% 50%, black, transparent)",
  bottom: "linear-gradient(to bottom, black 30%, transparent)",
  edges: "linear-gradient(to right, transparent, black 20%, black 80%, transparent)",
};

const HATCH_ANGLES = { diagonal: "135deg", horizontal: "180deg", vertical: "90deg" } as const;

export interface FrameRowProps extends ComponentProps<"div"> {
  innerClassName?: string;
  marks?: FrameMarks;
  top?: boolean;
  dashed?: boolean;
}

function FrameMark({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("pointer-events-none absolute z-10 size-3.5 text-muted-foreground/70", className)}>
      <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-current" />
      <span className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-current" />
    </span>
  );
}

export function FrameRow({
  className,
  innerClassName,
  marks,
  top = false,
  dashed = false,
  children,
  ...props
}: FrameRowProps) {
  return (
    <div
      className={cn("relative border-b border-border", top && "border-t", dashed && "border-dashed", className)}
      {...props}
    >
      <div
        className={cn(
          "relative mx-auto w-full max-w-6xl border-x border-border",
          dashed && "border-dashed",
          innerClassName,
        )}
      >
        {children}
        {(marks === "top" || marks === "both") && (
          <>
            <FrameMark className="-left-[7px] -top-[7px]" />
            <FrameMark className="-right-[7px] -top-[7px]" />
          </>
        )}
        {(marks === "bottom" || marks === "both") && (
          <>
            <FrameMark className="-bottom-[7px] -left-[7px]" />
            <FrameMark className="-bottom-[7px] -right-[7px]" />
          </>
        )}
      </div>
    </div>
  );
}

export interface FrameHatchProps extends Omit<FrameRowProps, "children"> {
  orientation?: keyof typeof HATCH_ANGLES;
  gap?: number;
}

export function FrameHatch({ orientation = "diagonal", gap = 9, innerClassName, ...props }: FrameHatchProps) {
  return (
    <FrameRow innerClassName={cn("h-10 sm:h-14", innerClassName)} {...props}>
      <FrameScales orientation={orientation} gap={gap} />
    </FrameRow>
  );
}

export interface FrameScalesProps {
  orientation?: keyof typeof HATCH_ANGLES;
  gap?: number;
  fade?: FrameFade;
  className?: string;
}

export function FrameScales({ orientation = "diagonal", gap = 9, fade = "none", className }: FrameScalesProps) {
  return (
    <FramePattern
      fade={fade}
      className={className}
      style={{
        backgroundImage: `repeating-linear-gradient(${HATCH_ANGLES[orientation]}, currentColor 0 1px, transparent 1px ${gap}px)`,
      }}
    />
  );
}

export function FrameCorners({ className }: { className?: string }) {
  const tick = "absolute size-2.5 border-foreground/50";

  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 z-10", className)}>
      <span className={cn(tick, "-left-px -top-px border-l border-t")} />
      <span className={cn(tick, "-right-px -top-px border-r border-t")} />
      <span className={cn(tick, "-bottom-px -left-px border-b border-l")} />
      <span className={cn(tick, "-bottom-px -right-px border-b border-r")} />
    </span>
  );
}

export function FrameCells({ className, children, ...props }: ComponentProps<"div">) {
  return (
    <div className="overflow-hidden">
      <div className={cn("-mb-px -mr-px grid *:border-b *:border-r *:border-border", className)} {...props}>
        {children}
      </div>
    </div>
  );
}

function FramePattern({
  fade = "none",
  className,
  style,
}: {
  fade?: FrameFade;
  className?: string;
  style: CSSProperties;
}) {
  const mask = FADES[fade];

  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute inset-0 text-border", className)}
      style={{ ...style, maskImage: mask, WebkitMaskImage: mask }}
    />
  );
}

export interface FrameDotsProps {
  size?: number;
  fade?: FrameFade;
  className?: string;
}

export function FrameDots({ size = 16, fade = "none", className }: FrameDotsProps) {
  return (
    <FramePattern
      fade={fade}
      className={className}
      style={{
        backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)",
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}

export interface FrameGridProps {
  size?: number;
  dots?: boolean;
  fade?: FrameFade;
  className?: string;
}

export function FrameGrid({ size = 48, dots = false, fade = "none", className }: FrameGridProps) {
  const lines =
    "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)";
  const crossings = "radial-gradient(circle at 0.5px 0.5px, currentColor 2px, transparent 2.5px)";

  return (
    <FramePattern
      fade={fade}
      className={className}
      style={{
        backgroundImage: dots ? `${crossings}, ${lines}` : lines,
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}

export function FrameHalftone({ className }: { className?: string }) {
  const layer = (radius: number, reach: number) => {
    const mask = `linear-gradient(to right, black, transparent ${reach}%, transparent ${100 - reach}%, black)`;
    return {
      backgroundImage: `radial-gradient(currentColor ${radius}px, transparent ${radius + 0.2}px)`,
      backgroundSize: "8px 8px",
      maskImage: mask,
      WebkitMaskImage: mask,
    };
  };

  return (
    <span aria-hidden className={cn("pointer-events-none absolute inset-0 text-border", className)}>
      <span className="absolute inset-0" style={layer(0.6, 28)} />
      <span className="absolute inset-0" style={layer(1.1, 18)} />
      <span className="absolute inset-0" style={layer(1.7, 9)} />
    </span>
  );
}
