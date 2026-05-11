"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
  type Variants,
} from "framer-motion";

import {
  DURATION,
  EASE_OUT_SOFT,
  STAGGER_DEFAULT,
  VIEWPORT_AMOUNT,
} from "@/lib/motion";

const directionOffsets = {
  up: { x: 0, y: 16 },
  down: { x: 0, y: -16 },
  left: { x: 16, y: 0 },
  right: { x: -16, y: 0 },
  none: { x: 0, y: 0 },
} as const;

type Direction = keyof typeof directionOffsets;

type RevealProps = Omit<HTMLMotionProps<"div">, "variants"> & {
  as?: "div" | "section" | "article" | "li" | "header" | "footer" | "span";
  direction?: Direction;
  delay?: number;
  duration?: number;
  amount?: number;
  once?: boolean;
};

export function Reveal({
  as = "div",
  direction = "up",
  delay = 0,
  duration = DURATION.soft,
  amount = VIEWPORT_AMOUNT,
  once = true,
  children,
  ...props
}: RevealProps) {
  const reduced = useReducedMotion();
  const offset = directionOffsets[direction];
  const Component = motion[as] as typeof motion.div;

  if (reduced) {
    return <Component {...props}>{children}</Component>;
  }

  return (
    <Component
      initial={{ opacity: 0, x: offset.x, y: offset.y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: EASE_OUT_SOFT }}
      {...props}
    >
      {children}
    </Component>
  );
}

type StaggerProps = Omit<HTMLMotionProps<"div">, "variants"> & {
  as?: "div" | "ul" | "ol" | "section" | "header" | "footer";
  delay?: number;
  stagger?: number;
  amount?: number;
  once?: boolean;
};

export function Stagger({
  as = "div",
  delay = 0,
  stagger = STAGGER_DEFAULT,
  amount = VIEWPORT_AMOUNT * 0.8,
  once = true,
  children,
  ...props
}: StaggerProps) {
  const reduced = useReducedMotion();
  const Component = motion[as] as typeof motion.div;

  const variants: Variants = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: delay,
        staggerChildren: reduced ? 0 : stagger,
      },
    },
  };

  return (
    <Component
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      variants={variants}
      {...props}
    >
      {children}
    </Component>
  );
}

type StaggerItemProps = Omit<HTMLMotionProps<"div">, "variants"> & {
  as?: "div" | "li" | "article" | "section" | "span";
  direction?: Direction;
  duration?: number;
};

export function StaggerItem({
  as = "div",
  direction = "up",
  duration = DURATION.base,
  children,
  ...props
}: StaggerItemProps) {
  const reduced = useReducedMotion();
  const offset = directionOffsets[direction];
  const Component = motion[as] as typeof motion.div;

  const variants: Variants = {
    hidden: reduced
      ? { opacity: 1 }
      : { opacity: 0, x: offset.x, y: offset.y },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration, ease: EASE_OUT_SOFT },
    },
  };

  return (
    <Component variants={variants} {...props}>
      {children}
    </Component>
  );
}
