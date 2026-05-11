import type { Easing, Transition } from "framer-motion";

export const EASE_OUT_SOFT: Easing = [0.22, 1, 0.36, 1];
export const EASE_OUT_EXPO: Easing = [0.16, 1, 0.3, 1];
export const EASE_IN_OUT_SOFT: Easing = [0.65, 0, 0.35, 1];

export const DURATION = {
  quick: 0.22,
  base: 0.42,
  soft: 0.6,
  slow: 0.85,
} as const;

export const transition = {
  quick: { duration: DURATION.quick, ease: EASE_OUT_SOFT },
  base: { duration: DURATION.base, ease: EASE_OUT_SOFT },
  soft: { duration: DURATION.soft, ease: EASE_OUT_SOFT },
  slow: { duration: DURATION.slow, ease: EASE_OUT_SOFT },
} satisfies Record<string, Transition>;

export const STAGGER_DEFAULT = 0.07;
export const VIEWPORT_AMOUNT = 0.25;
