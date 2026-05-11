"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, Quote } from "lucide-react";

import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/layout";
import { Reveal } from "@/components/motion";
import { EASE_OUT_SOFT } from "@/lib/motion";

const principles = [
  "Visitas pausadas, sin solapamientos.",
  "Plan de tratamiento explicado antes de cada paso.",
  "Materiales y proveedores europeos certificados.",
  "Seguimiento personalizado durante todo el año.",
];

export function Philosophy() {
  return (
    <Section
      id="filosofia"
      tone="muted"
      spacing="default"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -left-32 top-1/2 -z-10 h-96 w-96 -translate-y-1/2 rounded-full bg-champagne-200/35 blur-3xl"
      />

      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                eyebrow="Nuestra filosofía"
                title={
                  <>
                    Pequeños gestos,{" "}
                    <em className="not-italic text-teal-700">
                      grandes detalles.
                    </em>
                  </>
                }
                lead="Creemos en una odontología discreta y precisa, donde cada decisión clínica respeta la armonía natural de tu rostro. Sin prisas, sin atajos, sin protocolos genéricos."
              />
            </Reveal>

            <Reveal delay={0.08} className="mt-10">
              <ul className="flex flex-col divide-y divide-border border-y border-border">
                {principles.map((p, i) => (
                  <li
                    key={p}
                    className="flex items-start gap-4 py-4 sm:py-5"
                  >
                    <span className="mt-1 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100">
                      <Check className="size-3.5" aria-hidden />
                    </span>
                    <span className="font-display text-lg text-ink-900 sm:text-[1.15rem]">
                      {p}
                    </span>
                    <span className="ml-auto pt-1 font-mono text-[0.7rem] text-stone-300 tabular-nums">
                      0{i + 1}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <PhilosophyComposition />
          </div>
        </div>
      </Container>
    </Section>
  );
}

function PhilosophyComposition() {
  const reduced = useReducedMotion();
  const reveal = reduced
    ? { initial: false }
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.75, ease: EASE_OUT_SOFT },
      };

  return (
    <motion.div {...reveal} className="relative flex flex-col gap-5 sm:gap-6">
      <figure className="relative overflow-hidden rounded-[2rem] border border-border bg-ivory shadow-md sm:rounded-[2.5rem]">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, var(--ivory) 0%, var(--bone) 60%, var(--porcelain) 100%)",
          }}
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-45 bg-grain"
        />

        <div className="relative flex flex-col gap-8 p-7 sm:gap-10 sm:p-10 lg:p-12">
          <div className="flex items-start gap-3">
            <Quote
              aria-hidden
              className="mt-1 size-7 shrink-0 text-teal-700"
              strokeWidth={1.4}
            />
            <p className="font-display text-2xl leading-snug text-ink-900 balance sm:text-[1.75rem] lg:text-3xl">
              “La verdadera estética dental se nota cuando nadie sospecha que
              has estado en el dentista.”
            </p>
          </div>

          <figcaption className="flex items-start gap-4 border-t border-border/70 pt-6 sm:gap-5">
            <span
              aria-hidden
              className="relative inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-300 to-teal-700 text-ivory shadow-md ring-2 ring-ivory sm:size-14"
            >
              <span className="font-display text-base tracking-tight sm:text-lg">
                EC
              </span>
              <span
                aria-hidden
                className="absolute inset-0 rounded-full shadow-[inset_0_2px_0_0_rgba(255,255,255,0.35)]"
              />
            </span>
            <div className="flex flex-col gap-1.5">
              <Eyebrow tone="accent">Dra. Elena Cebrián</Eyebrow>
              <p className="font-display text-base leading-snug text-ink-900 balance sm:text-lg">
                Directora médica · 18 años de práctica clínica
              </p>
              <p className="text-xs leading-relaxed text-stone-500">
                Formación continuada en NYU College of Dentistry y Universidad
                Complutense de Madrid.
              </p>
            </div>
          </figcaption>
        </div>
      </figure>

      <dl className="flex flex-col gap-2.5 sm:grid sm:grid-cols-3 sm:gap-4">
        <Stat label="Visita media" value="60 min" />
        <Stat label="Plan a medida" value="100%" />
        <Stat label="Seguimiento" value="12 meses" />
      </dl>
    </motion.div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-card/80 px-5 py-3.5 backdrop-blur-sm sm:p-5">
      <div className="flex items-baseline justify-between gap-4 sm:flex-col sm:items-center sm:gap-1.5 sm:text-center">
        <dt className="whitespace-nowrap text-[0.66rem] uppercase tracking-eyebrow text-stone-400">
          {label}
        </dt>
        <dd className="whitespace-nowrap font-display text-xl text-ink-900 tabular-nums sm:text-2xl">
          {value}
        </dd>
      </div>
    </div>
  );
}
