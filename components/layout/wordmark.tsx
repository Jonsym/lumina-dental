import * as React from "react";
import { cn } from "@/lib/utils";

type WordmarkProps = {
  as?: "span" | "div" | "a";
  href?: string;
  size?: "sm" | "md" | "lg";
  tone?: "default" | "ink";
  className?: string;
};

const sizeMap = {
  sm: "text-base",
  md: "text-lg",
  lg: "text-xl",
} as const;

export function Wordmark({
  as: Tag = "span",
  href,
  size = "md",
  tone = "default",
  className,
}: WordmarkProps) {
  const Component = href ? "a" : Tag;
  const props = href ? { href } : {};
  return (
    <Component
      {...props}
      className={cn(
        "inline-flex items-center gap-2 font-display font-normal",
        sizeMap[size],
        tone === "ink" ? "text-ivory" : "text-ink-900",
        className,
      )}
      aria-label="Lumina Dental"
    >
      <span
        aria-hidden
        className={cn(
          "relative inline-flex size-7 items-center justify-center rounded-full",
          "border border-border-strong/70 bg-gradient-to-br",
          tone === "ink"
            ? "from-ivory/15 to-ivory/5"
            : "from-white to-porcelain",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "size-2.5 rounded-full",
            tone === "ink" ? "bg-ivory" : "bg-teal-700",
          )}
        />
        <span
          aria-hidden
          className={cn(
            "absolute inset-0 rounded-full",
            "shadow-[inset_0_1px_0_0_rgba(255,255,255,0.6)]",
          )}
        />
      </span>
      <span className="tracking-tight">
        Lumina<span className="text-teal-700">.</span>
      </span>
    </Component>
  );
}
