import {
  CalendarHeart,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

import { Container, Section } from "@/components/layout";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const indicators = [
  {
    icon: CalendarHeart,
    label: "Atención sin prisas",
    sub: "Visitas de hasta 60 minutos",
  },
  {
    icon: ScanLine,
    label: "Diagnóstico digital 4D",
    sub: "iTero · Tomografía CBCT",
  },
  {
    icon: ShieldCheck,
    label: "Esterilización clínica",
    sub: "Trazabilidad completa",
  },
  {
    icon: Sparkles,
    label: "Materiales premium",
    sub: "Cerámicas y titanio grado V",
  },
  {
    icon: Wallet,
    label: "Pago a plazos",
    sub: "Hasta 24 meses sin intereses",
  },
];

export function TrustIndicators() {
  return (
    <Section
      spacing="compact"
      className="border-y border-border bg-bone/55"
    >
      <Container>
        <Reveal>
          <p className="text-center text-[0.7rem] uppercase tracking-eyebrow text-stone-400">
            Una experiencia construida sobre el detalle
          </p>
        </Reveal>

        <Stagger
          as="ul"
          stagger={0.06}
          delay={0.08}
          className="mt-10 grid grid-cols-2 gap-y-8 gap-x-6 sm:mt-12 sm:grid-cols-3 sm:gap-x-10 lg:grid-cols-5"
        >
          {indicators.map(({ icon: Icon, ...item }) => (
            <StaggerItem
              as="li"
              key={item.label}
              className="group flex flex-col items-start gap-3"
            >
              <span className="inline-flex size-10 items-center justify-center rounded-full bg-ivory text-teal-700 ring-1 ring-inset ring-border transition-all duration-500 ease-out group-hover:ring-teal-300/70 group-hover:shadow-[0_4px_12px_-6px_rgba(48,120,130,0.25)]">
                <Icon className="size-4" aria-hidden />
              </span>
              <div className="flex flex-col gap-0.5">
                <span className="font-display text-[0.98rem] text-ink-900 sm:text-base">
                  {item.label}
                </span>
                <span className="text-xs leading-relaxed text-stone-500">
                  {item.sub}
                </span>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Container>
    </Section>
  );
}
