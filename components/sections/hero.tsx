"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, PlayCircle, Star } from "lucide-react";

import { Container, Eyebrow, Section } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { HeroComposition } from "@/components/illustrations/hero-composition";
import { EASE_OUT_SOFT } from "@/lib/motion";

const heroProof = [
  { value: "12", label: "Años cuidando sonrisas" },
  { value: "1.840", label: "Pacientes Lumina" },
  { value: "4,9★", label: "Valoración media" },
  { value: "100%", label: "Tratamientos a medida" },
];

export function Hero() {
  const reduced = useReducedMotion();
  const enter = (delay: number, distance = 14) =>
    reduced
      ? { initial: false, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: distance },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.7, ease: EASE_OUT_SOFT },
        };

  return (
    <Section
      as="header"
      id="top"
      spacing="default"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-x-0 -top-40 -z-10 h-[34rem] bg-aurora opacity-80 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-30 bg-grain"
      />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="flex flex-col gap-7 lg:col-span-7 lg:gap-8">
            <motion.div {...enter(0, 8)}>
              <Eyebrow tone="accent">
                Clínica dental boutique · Madrid
              </Eyebrow>
            </motion.div>

            <motion.h1
              {...enter(0.05, 18)}
              className="font-display text-display ink-gradient max-w-[18ch] balance"
            >
              Una sonrisa cuidada{" "}
              <em className="not-italic font-display text-teal-700">
                con luz propia.
              </em>
            </motion.h1>

            <motion.p
              {...enter(0.12)}
              className="max-w-xl text-balance text-lg leading-relaxed text-stone-500 sm:text-xl sm:leading-[1.55]"
            >
              En Lumina entendemos cada sonrisa como una obra única. Tiempo,
              tecnología y un criterio estético sereno se unen para devolver a
              tu salud bucal una luz natural y duradera.
            </motion.p>

            <motion.div
              {...enter(0.18)}
              className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-3"
            >
              <Button
                size="lg"
                className="rounded-full px-6 transition-transform duration-300 ease-out hover:-translate-y-px active:translate-y-0"
                asChild
              >
                <a href="#cita">
                  Reserva tu primera visita
                  <ArrowUpRight data-icon="inline-end" />
                </a>
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="rounded-full px-5 text-ink-900 hover:bg-bone"
                asChild
              >
                <a href="#filosofia">
                  <PlayCircle
                    data-icon="inline-start"
                    className="text-teal-700"
                  />
                  Conoce la experiencia
                </a>
              </Button>
            </motion.div>

            <motion.div
              {...enter(0.26)}
              className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-stone-500"
            >
              <div className="flex items-center gap-1.5" aria-label="4,9 sobre 5 estrellas">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className="size-3.5 fill-champagne-400 text-champagne-400"
                    aria-hidden
                  />
                ))}
              </div>
              <span className="flex items-center gap-2">
                <span className="font-medium text-ink-900 tabular-nums">4,9 / 5</span>
                <span aria-hidden className="inline-block h-3 w-px bg-border-strong/60" />
                <span className="tabular-nums">612 reseñas Google</span>
              </span>
            </motion.div>

            <motion.dl
              {...enter(0.34, 16)}
              className="mt-2 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:mt-4 sm:grid-cols-4"
            >
              {heroProof.map((item) => (
                <div
                  key={item.label}
                  className="flex flex-col gap-1.5 bg-card/85 p-4 backdrop-blur-sm sm:p-5"
                >
                  <dt className="text-[0.66rem] uppercase tracking-eyebrow text-stone-400">
                    {item.label}
                  </dt>
                  <dd className="font-display text-xl text-ink-900 sm:text-2xl tabular-nums">
                    {item.value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <div className="relative lg:col-span-5">
            <HeroComposition className="mx-auto max-w-[26rem] lg:max-w-none" />
          </div>
        </div>
      </Container>
    </Section>
  );
}
