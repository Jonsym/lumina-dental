import * as React from "react";
import { cn } from "@/lib/utils";

type ContainerWidth = "prose" | "narrow" | "default" | "wide" | "full";

const widthMap: Record<ContainerWidth, string> = {
  prose: "max-w-(--container-prose)",
  narrow: "max-w-(--container-narrow)",
  default: "max-w-(--container-max)",
  wide: "max-w-[88rem]",
  full: "max-w-none",
};

type ContainerProps<E extends React.ElementType = "div"> = {
  as?: E;
  width?: ContainerWidth;
  bleed?: boolean;
  className?: string;
  children?: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<E>, "as" | "className" | "children">;

export function Container<E extends React.ElementType = "div">({
  as,
  width = "default",
  bleed = false,
  className,
  children,
  ...props
}: ContainerProps<E>) {
  const Component = (as ?? "div") as React.ElementType;
  return (
    <Component
      className={cn(
        "mx-auto w-full",
        widthMap[width],
        !bleed && "px-(--container-px)",
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  );
}
