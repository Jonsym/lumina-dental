import * as React from "react";
import { cn } from "@/lib/utils";

type DividerProps = {
  orientation?: "horizontal" | "vertical";
  variant?: "hairline" | "soft" | "fade";
  className?: string;
  children?: React.ReactNode;
};

export function Divider({
  orientation = "horizontal",
  variant = "fade",
  className,
  children,
}: DividerProps) {
  if (children) {
    return (
      <div
        role="separator"
        aria-orientation="horizontal"
        className={cn(
          "flex w-full items-center gap-4 text-stone-400",
          className,
        )}
      >
        <span
          aria-hidden
          className="h-px flex-1 bg-gradient-to-r from-transparent via-border-strong to-transparent"
        />
        <span className="text-[0.72rem] font-medium uppercase tracking-eyebrow">
          {children}
        </span>
        <span
          aria-hidden
          className="h-px flex-1 bg-gradient-to-r from-border-strong via-border-strong to-transparent"
        />
      </div>
    );
  }

  if (orientation === "vertical") {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={cn(
          "inline-block h-full w-px self-stretch",
          variant === "fade"
            ? "bg-gradient-to-b from-transparent via-border-strong to-transparent"
            : variant === "soft"
              ? "bg-border"
              : "bg-border-strong",
          className,
        )}
      />
    );
  }

  return (
    <hr
      className={cn(
        "h-px w-full border-0",
        variant === "fade"
          ? "bg-gradient-to-r from-transparent via-border-strong to-transparent"
          : variant === "soft"
            ? "bg-border"
            : "bg-border-strong",
        className,
      )}
    />
  );
}
