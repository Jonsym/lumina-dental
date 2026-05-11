import * as React from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "./eyebrow";

type Align = "start" | "center";

type SectionHeadingProps = {
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: Align;
  level?: 1 | 2 | 3;
  size?: "default" | "display" | "compact";
  tone?: "default" | "ink";
  className?: string;
  titleClassName?: string;
  leadClassName?: string;
};

const titleSizeMap = {
  display: "text-display",
  default: "text-4xl sm:text-5xl",
  compact: "text-3xl sm:text-4xl",
} as const;

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "start",
  level = 2,
  size = "default",
  tone = "default",
  className,
  titleClassName,
  leadClassName,
}: SectionHeadingProps) {
  const Heading = (`h${level}` as unknown) as keyof React.JSX.IntrinsicElements;
  const isCenter = align === "center";

  return (
    <div
      className={cn(
        "flex flex-col gap-5",
        isCenter ? "items-center text-center" : "items-start text-left",
        isCenter ? "mx-auto max-w-2xl" : "max-w-2xl",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow tone={tone === "ink" ? "ink" : "accent"}>{eyebrow}</Eyebrow>
      )}
      <Heading
        className={cn(
          "font-display font-normal balance",
          titleSizeMap[size],
          tone === "ink" ? "text-ivory" : "text-ink-900",
          titleClassName,
        )}
      >
        {title}
      </Heading>
      {lead && (
        <p
          className={cn(
            "text-lg leading-relaxed pretty",
            tone === "ink" ? "text-ivory/75" : "text-stone-500",
            isCenter ? "max-w-prose" : "max-w-prose",
            leadClassName,
          )}
        >
          {lead}
        </p>
      )}
    </div>
  );
}
