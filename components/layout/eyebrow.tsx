import * as React from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = {
  as?: "span" | "p" | "div";
  withDot?: boolean;
  tone?: "default" | "ink" | "accent";
  className?: string;
  children: React.ReactNode;
};

const toneMap = {
  default: "text-stone-500",
  ink: "text-ivory/70",
  accent: "text-teal-700",
} as const;

export function Eyebrow({
  as: Tag = "span",
  withDot = true,
  tone = "default",
  className,
  children,
}: EyebrowProps) {
  return (
    <Tag
      className={cn(
        "inline-flex items-center gap-2 text-[0.72rem] font-medium uppercase",
        "tracking-eyebrow",
        toneMap[tone],
        className,
      )}
    >
      {withDot && (
        <span
          aria-hidden
          className="inline-block size-1 rounded-full bg-current opacity-60"
        />
      )}
      <span>{children}</span>
    </Tag>
  );
}
