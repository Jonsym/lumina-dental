import { Quote, Star } from "lucide-react";

import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/layout";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { cn } from "@/lib/utils";

type Testimonial = {
  quote: string;
  name: string;
  context: string;
  initials: string;
  gradient: string;
};

const testimonials: Testimonial[] = [
  {
    quote:
      "Esperaba un dentista; encontré una experiencia. La doctora dedicó casi una hora a entender qué quería antes de proponer absolutamente nada.",
    name: "María Robledo",
    context: "Diseño de sonrisa · Mayo 2026",
    initials: "MR",
    gradient: "from-teal-300 to-teal-700",
  },
  {
    quote:
      "He pasado por tres clínicas antes de Lumina. Esta es la única donde sentí que importaba más mi tranquilidad que el tratamiento.",
    name: "Lucía Ferrer",
    context: "Invisalign · Marzo 2026",
    initials: "LF",
    gradient: "from-champagne-200 to-champagne-500",
  },
  {
    quote:
      "El detalle es absurdo: música elegida, café de especialidad, una manta de lino. Y, sobre todo, un trabajo clínico impecable.",
    name: "Andrés Solano",
    context: "Implante unitario · Abril 2026",
    initials: "AS",
    gradient: "from-mist to-stone-400",
  },
];

export function Testimonials() {
  return (
    <Section
      id="opiniones"
      spacing="default"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute -left-32 -top-24 -z-10 h-80 w-80 rounded-full bg-champagne-200/35 blur-3xl"
      />
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="Opiniones"
                title={
                  <>
                    Lo que dicen quienes ya{" "}
                    <em className="not-italic text-teal-700">
                      sonríen Lumina.
                    </em>
                  </>
                }
                lead="Recomendaciones reales de pacientes verificados, recogidas tras concluir cada tratamiento."
              />
            </Reveal>
          </div>
          <div className="lg:col-span-5">
            <Reveal direction="up" delay={0.1}>
              <div className="flex flex-wrap items-center gap-6 rounded-3xl border border-border bg-card/60 p-5 backdrop-blur-sm">
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="size-4 fill-champagne-400 text-champagne-400"
                      aria-hidden
                    />
                  ))}
                </div>
                <div className="flex flex-col">
                  <span className="font-display text-xl text-ink-900">
                    4,9 / 5
                  </span>
                  <span className="text-[0.7rem] uppercase tracking-eyebrow text-stone-400">
                    612 reseñas en Google
                  </span>
                </div>
                <a
                  href="#"
                  className="ml-auto text-sm font-medium text-ink-900 underline decoration-stone-300 underline-offset-4 transition-colors hover:text-teal-700 hover:decoration-teal-700"
                >
                  Ver todas
                </a>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 -mx-(--container-px) md:mx-0 md:mt-14">
          <Stagger
            as="ul"
            stagger={0.08}
            delay={0.1}
            className={cn(
              "scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--container-px) pb-4 scroll-px-(--container-px)",
              "md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 md:pb-0 md:snap-none lg:grid-cols-3",
            )}
          >
            {testimonials.map((t) => (
              <StaggerItem
                as="li"
                key={t.name}
                className="flex shrink-0 basis-[88%] snap-start md:basis-auto md:shrink"
              >
                <TestimonialCard testimonial={t} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-sm transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-stone-300/70 hover:shadow-md sm:p-8">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[11rem] leading-none text-teal-50/90 transition-colors duration-500 ease-out group-hover:text-teal-100"
      >
        “
      </div>

      <Quote
        aria-hidden
        className="size-6 text-teal-700"
        strokeWidth={1.5}
      />

      <blockquote className="font-display text-lg leading-snug text-ink-900 balance sm:text-xl">
        “{testimonial.quote}”
      </blockquote>

      <div
        className="mt-auto flex items-center gap-1.5"
        aria-label="5 sobre 5 estrellas"
      >
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className="size-3.5 fill-champagne-400 text-champagne-400"
            aria-hidden
          />
        ))}
      </div>

      <figcaption className="flex items-center gap-3 border-t border-border pt-5">
        <span
          aria-hidden
          className={cn(
            "inline-flex size-10 items-center justify-center rounded-full bg-gradient-to-br text-ivory ring-2 ring-ivory",
            testimonial.gradient,
          )}
        >
          <span className="font-display text-sm tracking-tight">
            {testimonial.initials}
          </span>
        </span>
        <div className="flex flex-col">
          <span className="font-display text-base text-ink-900">
            {testimonial.name}
          </span>
          <Eyebrow tone="default" withDot={false}>
            {testimonial.context}
          </Eyebrow>
        </div>
      </figcaption>
    </figure>
  );
}
