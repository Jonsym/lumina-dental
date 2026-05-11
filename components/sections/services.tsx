import * as React from "react";
import {
  ArrowUpRight,
  Brackets,
  Gem,
  Microscope,
  ShieldPlus,
  Sparkles,
  Sprout,
} from "lucide-react";

import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/layout";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { cn } from "@/lib/utils";

type Service = {
  index: string;
  icon: React.ComponentType<{ className?: string }>;
  eyebrow: string;
  title: string;
  body: string;
  bullets: string[];
};

const services: Service[] = [
  {
    index: "01",
    icon: Sparkles,
    eyebrow: "Estética dental",
    title: "Diseño de sonrisa",
    body:
      "Carillas de porcelana ultrafinas, blanqueamiento profesional y un estudio digital previo para previsualizar el resultado antes de empezar.",
    bullets: ["Carillas Lumineers", "Blanqueamiento LED", "Estudio digital"],
  },
  {
    index: "02",
    icon: Brackets,
    eyebrow: "Ortodoncia invisible",
    title: "Alineadores transparentes",
    body:
      "Tratamientos Invisalign® y Spark™ con seguimiento mensual y escaneo iTero para resultados precisos sin brackets.",
    bullets: ["Invisalign®", "Spark™", "Seguimiento mensual"],
  },
  {
    index: "03",
    icon: ShieldPlus,
    eyebrow: "Implantología",
    title: "Implantes guiados",
    body:
      "Implantes de titanio con cirugía guiada por ordenador para una colocación mínimamente invasiva y predecible.",
    bullets: ["Implantes Straumann®", "Cirugía guiada", "Carga inmediata"],
  },
  {
    index: "04",
    icon: Sprout,
    eyebrow: "Salud preventiva",
    title: "Higiene y periodoncia",
    body:
      "Programa de mantenimiento que combina higienes profundas, asesoría nutricional y revisión periódica.",
    bullets: ["Higiene profesional", "Periodoncia", "Programa anual"],
  },
  {
    index: "05",
    icon: Microscope,
    eyebrow: "Endodoncia",
    title: "Endodoncia microscópica",
    body:
      "Tratamientos de conducto realizados bajo microscopio dental con anestesia computarizada para máxima precisión.",
    bullets: ["Microscopio Zeiss", "Anestesia digital", "Sesiones únicas"],
  },
  {
    index: "06",
    icon: Gem,
    eyebrow: "Odontopediatría",
    title: "Cuidado infantil",
    body:
      "Una primera visita amable y educativa. Acompañamos a los más pequeños con paciencia y materiales pensados para ellos.",
    bullets: ["Primera visita", "Selladores", "Hábitos saludables"],
  },
];

export function Services() {
  return (
    <Section id="tratamientos" spacing="default">
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="Tratamientos"
                title={
                  <>
                    Una carta de cuidados{" "}
                    <em className="not-italic text-teal-700">precisos.</em>
                  </>
                }
                lead="Cada disciplina se aborda con su propio especialista y su propio ritmo. Estos son los pilares clínicos de Lumina."
              />
            </Reveal>
          </div>
          <div className="hidden lg:col-span-5 lg:block">
            <Reveal direction="up" delay={0.08}>
              <p className="max-w-md text-stone-500 leading-relaxed">
                Te acompañamos desde la primera consulta hasta el seguimiento
                anual con un plan a medida. Consulta nuestra carta completa o
                pregúntanos por algo específico.
              </p>
              <a
                href="#cita"
                className="group mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink-900 transition-colors duration-300 ease-out hover:text-teal-700"
              >
                Ver carta completa
                <ArrowUpRight
                  className="size-4 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            </Reveal>
          </div>
        </div>

        <Stagger
          as="ul"
          stagger={0.06}
          delay={0.08}
          className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-border bg-border sm:mt-16 sm:grid-cols-2 lg:grid-cols-3"
        >
          {services.map((s) => (
            <StaggerItem as="li" key={s.index}>
              <ServiceCard service={s} />
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}

function ServiceCard({ service }: { service: Service }) {
  const Icon = service.icon;
  return (
    <a
      href="#cita"
      className={cn(
        "group relative flex h-full flex-col gap-6 bg-card p-7 transition-colors duration-500 ease-out sm:p-9",
        "hover:bg-ivory",
      )}
    >
      <div className="flex items-start justify-between">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 ring-1 ring-inset ring-teal-100 transition-all duration-500 ease-out group-hover:bg-ivory group-hover:ring-teal-300">
          <Icon className="size-5" aria-hidden />
        </span>
        <span className="font-display text-xl text-stone-300 tabular-nums transition-colors duration-500 ease-out group-hover:text-teal-700">
          {service.index}
        </span>
      </div>

      <div className="flex flex-col gap-4">
        <Eyebrow tone="accent">{service.eyebrow}</Eyebrow>
        <h3 className="font-display text-2xl text-ink-900 balance">
          {service.title}
        </h3>
        <p className="leading-relaxed text-stone-500 pretty">{service.body}</p>
      </div>

      <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
        {service.bullets.map((b) => (
          <li
            key={b}
            className="rounded-full border border-border bg-bone/60 px-3 py-1 text-xs text-stone-500 transition-colors duration-500 ease-out group-hover:bg-card group-hover:text-ink-900"
          >
            {b}
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-border pt-5 text-sm">
        <span className="text-stone-500 transition-colors duration-500 ease-out group-hover:text-ink-900">
          Más información
        </span>
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-bone text-ink-900 transition-all duration-500 ease-out group-hover:bg-ink-900 group-hover:text-ivory">
          <ArrowUpRight
            className="size-4 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden
          />
        </span>
      </div>
    </a>
  );
}
