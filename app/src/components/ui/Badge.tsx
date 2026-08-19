import { cn } from "@/lib/cn";
import type { HTMLAttributes } from "react";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "accent";
};

export function Badge({
  className,
  variant = "default",
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "text-label-sm inline-flex items-center rounded-full px-3 py-1 font-semibold",
        variant === "default" &&
          "bg-surface-secondary text-content-secondary border-border-subtle border",
        variant === "accent" && "bg-brand-50 text-brand-700",
        className,
      )}
      {...props}
    />
  );
}
