import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cn } from "@/lib/utils";

interface AvatarProps extends React.ComponentProps<typeof AvatarPrimitive.Root> {
  size?: "sm" | "default" | "lg";
}

function Avatar({ className, size = "default", ...props }: AvatarProps) {
  return <AvatarPrimitive.Root data-slot="avatar" data-size={size} className={cn("relative flex size-8 shrink-0 overflow-hidden rounded-[5px] ring-1 ring-border data-[size=lg]:size-10 data-[size=sm]:size-6 data-[size=sm]:rounded-[4px]", className)} {...props} />;
}

function AvatarImage({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Image>) {
  return <AvatarPrimitive.Image data-slot="avatar-image" className={cn("aspect-square size-full object-cover", className)} {...props} />;
}

function AvatarFallback({ className, ...props }: React.ComponentProps<typeof AvatarPrimitive.Fallback>) {
  return (
    <AvatarPrimitive.Fallback data-slot="avatar-fallback" className={cn("flex size-full items-center justify-center bg-muted font-mono text-[11px] font-medium uppercase text-muted-foreground", className)} {...props} />
  );
}

export { Avatar, AvatarFallback, AvatarImage };
