"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Calendar, MessageCircle, Phone } from "lucide-react";

import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/layout";
import { Button } from "@/components/ui/button";
import { EASE_OUT_SOFT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const perks = [
  "Visita inicial sin compromiso",
  "Plan de tratamiento por escrito",
  "Estudio digital incluido",
  "Pago a plazos sin intereses",
];

const slots = [
  { day: "Lun 12", times: ["09:30", "11:00", "16:30"] },
  { day: "Mar 13", times: ["10:00", "12:30", "18:00"] },
  { day: "Mié 14", times: ["09:00", "13:30", "17:00"] },
];

export function AppointmentCTA() {
  return (
    <Section
      id="cita"
      tone="ink"
      spacing="default"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(60% 40% at 0% 0%, color-mix(in oklch, var(--teal-700) 35%, transparent) 0%, transparent 60%),
            radial-gradient(50% 50% at 100% 100%, color-mix(in oklch, var(--champagne-500) 25%, transparent) 0%, transparent 60%)
          `,
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-25 bg-grain"
      />

      <Container>
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-20">
          <div className="lg:col-span-6">
            <SectionHeading
              tone="ink"
              eyebrow="Reserva tu visita"
              title={
                <>
                  Empieza con una conversación{" "}
                  <em className="not-italic text-teal-300">sin compromiso.</em>
                </>
              }
              lead="Cuéntanos qué te trae a Lumina y reserva un encuentro de 60 minutos. Sin presupuestos opacos ni propuestas que no encajen contigo."
            />

            <PerksList />

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="rounded-full bg-ivory text-ink-900 transition-transform duration-300 ease-out hover:-translate-y-px hover:bg-ivory/90 active:translate-y-0 [a]:hover:bg-ivory/90"
                asChild
              >
                <a href="#cita">
                  Reservar primera visita
                  <ArrowUpRight data-icon="inline-end" />
                </a>
              </Button>
              <a
                href="https://wa.me/34900000000"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/15 bg-ivory/5 px-5 py-2.5 text-sm text-ivory/85 transition-all duration-300 ease-out hover:border-ivory/30 hover:bg-ivory/10"
              >
                <MessageCircle className="size-4" aria-hidden />
                WhatsApp directo
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ivory/65">
              <a
                href="tel:+34900000000"
                className="inline-flex items-center gap-2 transition-colors duration-300 ease-out hover:text-ivory"
              >
                <Phone className="size-3.5" aria-hidden />
                <span className="tabular-nums">+34 900 000 000</span>
              </a>
              <span
                aria-hidden
                className="hidden h-3 w-px bg-ivory/15 sm:inline-block"
              />
              <span>Lun – Vie · 9:00 – 21:00</span>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SchedulePreview />
          </div>
        </div>
      </Container>
    </Section>
  );
}

function PerksList() {
  const reduced = useReducedMotion();
  return (
    <ul className="mt-10 grid gap-3 sm:grid-cols-2">
      {perks.map((p, i) => (
        <motion.li
          key={p}
          initial={reduced ? false : { opacity: 0, y: 6 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{
            delay: 0.08 + i * 0.05,
            duration: 0.5,
            ease: EASE_OUT_SOFT,
          }}
          className="flex items-start gap-3 text-ivory/85"
        >
          <span
            aria-hidden
            className="mt-1.5 inline-flex size-2 shrink-0 rounded-full bg-teal-300"
          />
          <span>{p}</span>
        </motion.li>
      ))}
    </ul>
  );
}

function SchedulePreview() {
  const [selected, setSelected] = React.useState({ day: 1, time: 1 });
  const reduced = useReducedMotion();
  const wrapMotion = reduced
    ? { initial: false }
    : {
        initial: { opacity: 0, y: 22 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.75, ease: EASE_OUT_SOFT },
      };

  return (
    <motion.div
      {...wrapMotion}
      className="relative overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/[0.05] p-6 backdrop-blur-2xl sm:p-8"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-30"
        style={{
          background:
            "radial-gradient(70% 60% at 100% 0%, color-mix(in oklch, var(--teal-300) 40%, transparent), transparent 70%)",
        }}
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <Eyebrow tone="ink">Próximas disponibilidades</Eyebrow>
        <span className="inline-flex items-center gap-2 text-[0.7rem] uppercase tracking-eyebrow text-ivory/65">
          <Calendar className="size-3.5" aria-hidden />
          Marzo 2026
        </span>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:grid sm:grid-cols-3">
        {slots.map((slot, i) => {
          const isDayActive = selected.day === i;
          return (
            <div
              key={slot.day}
              className={cn(
                "rounded-2xl border p-4 transition-colors duration-500 ease-out",
                "flex items-center gap-4 sm:flex-col sm:items-stretch sm:gap-0",
                isDayActive
                  ? "border-ivory/40 bg-ivory/10"
                  : "border-ivory/10 bg-ivory/[0.03]",
              )}
            >
              <div className="flex shrink-0 flex-col leading-none">
                <span className="text-[0.7rem] uppercase tracking-eyebrow text-ivory/55">
                  {slot.day.split(" ")[0]}
                </span>
                <span className="mt-1 font-display text-2xl text-ivory tabular-nums">
                  {slot.day.split(" ")[1]}
                </span>
              </div>
              <div className="flex flex-1 flex-wrap items-center justify-end gap-1.5 sm:mt-3 sm:flex-col sm:items-stretch sm:gap-1.5">
                {slot.times.map((t, ti) => {
                  const isActive = isDayActive && selected.time === ti;
                  return (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setSelected({ day: i, time: ti })}
                      aria-pressed={isActive}
                      aria-label={`Reservar ${slot.day} a las ${t}`}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-xs tabular-nums whitespace-nowrap transition-colors duration-300 ease-out focus-visible:bg-ivory/15",
                        isActive
                          ? "bg-ivory text-ink-900 shadow-[0_4px_12px_-6px_rgba(255,255,255,0.4)]"
                          : "bg-transparent text-ivory/70 hover:bg-ivory/10",
                      )}
                    >
                      {t}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-6 sm:flex-row sm:items-center">
        <div className="flex flex-col">
          <span className="text-[0.7rem] uppercase tracking-eyebrow text-ivory/55">
            Selección
          </span>
          <span className="font-display text-base text-ivory">
            <span className="tabular-nums">
              {slots[selected.day].day} ·{" "}
              {slots[selected.day].times[selected.time]}h
            </span>{" "}
            <span className="text-ivory/70">· Estudio digital</span>
          </span>
        </div>
        <Button
          size="sm"
          className="rounded-full bg-teal-300 text-ink-900 transition-transform duration-300 ease-out hover:-translate-y-px hover:bg-teal-300/90 active:translate-y-0 [a]:hover:bg-teal-300/90"
          asChild
        >
          <a href="#">
            Confirmar
            <ArrowUpRight data-icon="inline-end" />
          </a>
        </Button>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-ivory/55">
        Esta vista es una previsualización. Tras reservar te confirmaremos
        disponibilidad en menos de 4 horas.
      </p>
    </motion.div>
  );
}
