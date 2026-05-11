"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarCheck, Sparkles, Star } from "lucide-react";

import { EASE_OUT_SOFT } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function HeroComposition({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  const fig = reduced
    ? { initial: false }
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.8, ease: EASE_OUT_SOFT },
      };

  return (
    <div
      className={cn(
        "relative isolate aspect-[4/5] w-full sm:aspect-[3/4] lg:aspect-[5/6]",
        className,
      )}
    >
      <motion.figure
        {...fig}
        className="absolute inset-0 overflow-hidden rounded-[2rem] border border-border bg-card shadow-md sm:rounded-[2.5rem]"
      >
        {/* gradient wash */}
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(120% 80% at 100% 0%, color-mix(in oklch, var(--teal-300) 60%, transparent) 0%, transparent 65%),
              radial-gradient(90% 70% at 0% 100%, color-mix(in oklch, var(--champagne-400) 70%, transparent) 0%, transparent 60%),
              linear-gradient(180deg, var(--bone) 0%, var(--porcelain) 100%)
            `,
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 mix-blend-overlay opacity-45 bg-grain"
        />

        {/* decorative concentric rings */}
        <div
          aria-hidden
          className="absolute -right-16 -top-16 h-72 w-72 rounded-full border border-ivory/35"
        />
        <div
          aria-hidden
          className="absolute -right-32 top-4 h-[26rem] w-[26rem] rounded-full border border-ivory/25"
        />
        <div
          aria-hidden
          className="absolute -bottom-40 -left-20 h-[28rem] w-[28rem] rounded-full border border-ivory/20"
        />

        {/* content — minimal: tiny wordmark up top, centered headline, year at the bottom-right */}
        <div className="relative z-10 flex h-full flex-col p-6 sm:p-9 lg:p-10">
          <span className="text-[0.68rem] uppercase tracking-eyebrow text-ink-900/55">
            Lumina
          </span>

          <div className="flex flex-1 items-center">
            <p className="font-display leading-[0.92] tracking-tightest text-ink-900 text-[3.5rem] sm:text-[4.75rem] lg:text-[5.25rem]">
              <span className="block">Salud</span>
              <span className="block italic text-teal-700">&amp; luz.</span>
            </p>
          </div>

          <div className="flex items-baseline justify-end">
            <span className="font-display text-sm italic text-ink-900/55">
              MMXXVI · Madrid
            </span>
          </div>
        </div>
      </motion.figure>

      {/* Floating callouts — anchored on opposite diagonals so they never cross the headline */}
      <FloatingCard
        className="absolute -top-3 right-2 w-[52%] max-w-[15rem] sm:-right-4 sm:-top-5 sm:w-[50%] lg:w-[56%]"
        delay={0.28}
      >
        <div className="flex items-start gap-3">
          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100">
            <CalendarCheck className="size-4" aria-hidden />
          </span>
          <div className="flex flex-col gap-0.5">
            <span className="text-[0.66rem] uppercase tracking-eyebrow text-stone-400">
              Próxima cita
            </span>
            <p className="font-display text-[0.95rem] text-ink-900">
              Jueves · 09:30 h
            </p>
            <p className="text-xs text-stone-500">Estudio · 45 min</p>
          </div>
        </div>
      </FloatingCard>

      <FloatingCard
        className="absolute -bottom-4 left-2 w-[60%] max-w-[17rem] sm:-bottom-6 sm:-left-4 sm:w-[58%] lg:w-[62%]"
        delay={0.42}
      >
        <div className="flex items-center gap-3">
          <Avatars />
          <div className="flex flex-col gap-0.5">
            <span className="text-[0.66rem] uppercase tracking-eyebrow text-stone-400">
              Pacientes Lumina
            </span>
            <p className="flex items-center gap-1.5 font-display text-[0.95rem] text-ink-900">
              <Star
                className="size-3.5 fill-champagne-400 text-champagne-400"
                aria-hidden
              />
              <span className="tabular-nums">4,9 / 5</span>
              <span aria-hidden className="text-stone-300">·</span>
              <span className="text-sm text-stone-500 tabular-nums">612</span>
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-stone-500">
              <Sparkles className="size-3 text-champagne-500" aria-hidden />
              Experiencia serena
            </p>
          </div>
        </div>
      </FloatingCard>
    </div>
  );
}

function FloatingCard({
  className,
  delay = 0.4,
  children,
}: {
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const reduced = useReducedMotion();
  const motionProps = reduced
    ? { initial: false }
    : {
        initial: { opacity: 0, y: 14, scale: 0.97 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { delay, duration: 0.65, ease: EASE_OUT_SOFT },
      };
  return (
    <motion.div
      {...motionProps}
      className={cn(
        "rounded-2xl border border-border bg-ivory/85 p-3.5 shadow-md backdrop-blur-xl sm:p-4",
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

function Avatars() {
  const palette = [
    "from-teal-300 to-teal-700",
    "from-champagne-200 to-champagne-500",
    "from-stone-200 to-stone-400",
  ];
  return (
    <div className="flex -space-x-2" aria-hidden>
      {palette.map((g, i) => (
        <span
          key={i}
          className={cn(
            "inline-flex size-8 items-center justify-center rounded-full border-2 border-ivory bg-gradient-to-br text-[0.6rem] font-medium uppercase tracking-wide text-ivory",
            g,
          )}
        >
          {["MR", "LC", "AS"][i]}
        </span>
      ))}
    </div>
  );
}
