"use client";

import * as React from "react";
import { Accordion } from "radix-ui";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";

import {
  Container,
  Section,
  SectionHeading,
} from "@/components/layout";
import { Reveal } from "@/components/motion";
import { EASE_OUT_SOFT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "¿Qué incluye la primera visita?",
    a: "Una conversación pausada con el especialista que mejor se ajuste a tu caso, una revisión clínica completa, fotografías intraorales y un escaneo digital. Al final, te entregamos un plan personalizado por escrito, sin compromiso.",
  },
  {
    q: "¿Trabajan con mutuas o seguros dentales?",
    a: "Lumina es una clínica privada e independiente. Si lo deseas, te facilitamos la documentación necesaria para que solicites el reembolso a tu seguro privado.",
  },
  {
    q: "¿Puedo financiar mi tratamiento?",
    a: "Sí. Ofrecemos financiación propia y en colaboración con entidades europeas: hasta 24 meses sin intereses y planes a más largo plazo en condiciones competitivas.",
  },
  {
    q: "¿Cuánto dura el diseño de una sonrisa con carillas?",
    a: "Aproximadamente tres semanas. Empezamos con un estudio digital y una simulación previa que validas antes de empezar; después colocamos las carillas en dos sesiones consecutivas.",
  },
  {
    q: "¿Atienden a niños?",
    a: "Sí. Nuestra unidad de odontopediatría acompaña a los pacientes desde los tres años con un enfoque amable y educativo, en un entorno cuidado para hacerles sentir cómodos.",
  },
  {
    q: "¿Dónde está la clínica y cómo llego?",
    a: "Calle de la Luz, 12 (Madrid). A cinco minutos a pie de las estaciones de metro Núñez de Balboa y Velázquez. Disponemos de parking concertado para nuestros pacientes.",
  },
  {
    q: "¿Cómo gestionan las urgencias?",
    a: "Reservamos huecos diarios para atender urgencias el mismo día. Si nos contactas antes de las 11:00, podemos atenderte por la tarde. Llámanos o escríbenos por WhatsApp.",
  },
];

export function FAQ() {
  const [value, setValue] = React.useState<string | undefined>(faqs[0].q);

  return (
    <Section id="preguntas" spacing="default">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <SectionHeading
                eyebrow="Preguntas habituales"
                title={
                  <>
                    Lo esencial,{" "}
                    <em className="not-italic text-teal-700">
                      sin letra pequeña.
                    </em>
                  </>
                }
                lead="Lo más útil suele ser lo que se explica con calma. Si tienes una pregunta que no aparece aquí, escríbenos: respondemos en menos de un día."
              />
            </Reveal>

            <Reveal direction="up" delay={0.08} className="mt-10">
              <div className="rounded-3xl border border-border bg-bone/60 p-5 sm:p-6">
                <p className="text-sm text-stone-500">
                  ¿No encuentras tu pregunta?
                </p>
                <a
                  href="mailto:hola@luminadental.es"
                  className="mt-2 inline-flex items-center gap-2 font-display text-lg text-ink-900 underline decoration-stone-300 underline-offset-4 transition-colors duration-300 ease-out hover:text-teal-700 hover:decoration-teal-300"
                >
                  hola@luminadental.es
                </a>
                <p className="mt-3 text-xs text-stone-500">
                  Respuesta en menos de 24 horas laborables.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Accordion.Root
              type="single"
              collapsible
              value={value}
              onValueChange={(v) => setValue(v || undefined)}
              className="flex flex-col divide-y divide-border border-y border-border"
            >
              {faqs.map((faq) => (
                <FAQItem
                  key={faq.q}
                  question={faq.q}
                  answer={faq.a}
                  open={value === faq.q}
                />
              ))}
            </Accordion.Root>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function FAQItem({
  question,
  answer,
  open,
}: {
  question: string;
  answer: string;
  open: boolean;
}) {
  return (
    <Accordion.Item value={question}>
      <Accordion.Header>
        <Accordion.Trigger
          className={cn(
            "group/trigger flex w-full items-start justify-between gap-6 py-6 text-left transition-colors duration-300 ease-out",
            "outline-none",
            "focus-visible:bg-bone/40 focus-visible:-mx-3 focus-visible:px-3 focus-visible:rounded-lg",
          )}
        >
          <span
            className={cn(
              "font-display text-lg leading-snug balance transition-colors duration-300 ease-out sm:text-xl",
              open ? "text-ink-900" : "text-ink-900 group-hover/trigger:text-teal-700",
            )}
          >
            {question}
          </span>
          <span
            aria-hidden
            className={cn(
              "mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ease-out",
              open
                ? "rotate-45 border-teal-700 bg-teal-700 text-ivory shadow-[0_6px_16px_-8px_rgba(48,120,130,0.45)]"
                : "border-border bg-card text-ink-900 group-hover/trigger:border-stone-300",
            )}
          >
            <Plus className="size-4" aria-hidden />
          </span>
        </Accordion.Trigger>
      </Accordion.Header>

      <Accordion.Content forceMount asChild>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.42, ease: EASE_OUT_SOFT }}
              className="overflow-hidden"
            >
              <p className="max-w-2xl pb-7 leading-relaxed text-stone-500 pretty">
                {answer}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </Accordion.Content>
    </Accordion.Item>
  );
}
