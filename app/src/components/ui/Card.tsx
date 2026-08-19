import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "border-border-subtle bg-surface-elevated shadow-soft rounded-xl border",
        className,
      )}
      {...props}
    />
  );
}
