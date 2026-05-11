import * as React from "react";
import { cn } from "@/lib/utils";
import { Container } from "./container";

type SectionTone = "default" | "muted" | "ink" | "aurora";
type SectionSpacing = "default" | "compact" | "tight" | "none";

const toneMap: Record<SectionTone, string> = {
  default: "bg-transparent text-foreground",
  muted: "bg-bone text-foreground",
  ink: "bg-ink-900 text-ivory",
  aurora: "bg-aurora text-foreground",
};

const spacingMap: Record<SectionSpacing, string> = {
  default: "py-(--section-y)",
  compact: "py-(--section-y-sm)",
  tight: "py-12 sm:py-16",
  none: "py-0",
};

type SectionProps = {
  as?: "section" | "div" | "article" | "header" | "footer";
  tone?: SectionTone;
  spacing?: SectionSpacing;
  containerWidth?: React.ComponentProps<typeof Container>["width"];
  bleedContainer?: boolean;
  className?: string;
  innerClassName?: string;
  id?: string;
  children?: React.ReactNode;
};

export function Section({
  as: Tag = "section",
  tone = "default",
  spacing = "default",
  containerWidth = "default",
  bleedContainer = false,
  className,
  innerClassName,
  id,
  children,
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "relative isolate w-full",
        toneMap[tone],
        spacingMap[spacing],
        className,
      )}
    >
      {bleedContainer ? (
        <div className={cn("w-full", innerClassName)}>{children}</div>
      ) : (
        <Container width={containerWidth} className={innerClassName}>
          {children}
        </Container>
      )}
    </Tag>
  );
}
