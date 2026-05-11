import {
  ArrowUpRight,
  GraduationCap,
  Languages,
  Stethoscope,
} from "lucide-react";

import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/layout";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { cn } from "@/lib/utils";


type Specialist = {
  name: string;
  role: string;
  initials: string;
  gradient: string;
  bio: string;
  formation: string;
  languages: string[];
  specialties: string[];
};

const specialists: Specialist[] = [
  {
    name: "Dra. Elena Cebrián",
    role: "Directora médica · Estética dental",
    initials: "EC",
    gradient: "from-teal-300 to-teal-700",
    bio: "Más de 18 años acompañando sonrisas. Su mirada estética es serena y meticulosa: cada carilla, una decisión consciente.",
    formation: "DDS · NYU College of Dentistry",
    languages: ["Español", "Inglés", "Italiano"],
    specialties: ["Carillas", "Diseño digital", "Blanqueamiento"],
  },
  {
    name: "Dr. Mateo Ruiz",
    role: "Implantología y cirugía guiada",
    initials: "MR",
    gradient: "from-champagne-200 to-champagne-500",
    bio: "Especialista en cirugía oral mínimamente invasiva. Trabaja con planificación 3D y carga inmediata cuando el caso lo permite.",
    formation: "Máster en Implantología · UCM",
    languages: ["Español", "Inglés"],
    specialties: ["Implantes", "Regeneración ósea", "Cirugía guiada"],
  },
  {
    name: "Dra. Lucía Carbó",
    role: "Ortodoncia invisible",
    initials: "LC",
    gradient: "from-mist to-stone-400",
    bio: "Diamond Provider de Invisalign. Diseña planes con un ritmo amable, respetando el perfil natural de cada paciente.",
    formation: "Especialista en Ortodoncia · UIC",
    languages: ["Español", "Catalán", "Francés"],
    specialties: ["Invisalign", "Spark", "Apnea del sueño"],
  },
  {
    name: "Dr. Arturo Sastre",
    role: "Endodoncia microscópica",
    initials: "AS",
    gradient: "from-ink-700 to-teal-700",
    bio: "Trabaja con microscopio Zeiss y anestesia computarizada. Su objetivo: salvar piezas que otros darían por perdidas.",
    formation: "Máster en Endodoncia · Universidad de Sevilla",
    languages: ["Español", "Inglés"],
    specialties: ["Microendodoncia", "Retratamientos", "Cirugía apical"],
  },
];

export function Specialists() {
  return (
    <Section
      id="equipo"
      tone="muted"
      spacing="default"
      className="relative overflow-hidden"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="El equipo"
                title={
                  <>
                    Especialistas que escuchan{" "}
                    <em className="not-italic text-teal-700">primero.</em>
                  </>
                }
                lead="Un grupo pequeño, deliberadamente. Cada paciente es atendido por el especialista adecuado, sin rotaciones ni cesiones."
              />
            </Reveal>
          </div>
          <div className="hidden lg:col-span-5 lg:block">
            <Reveal direction="up" delay={0.1}>
              <p className="text-stone-500 leading-relaxed">
                Compartimos formación continua con clínicas de referencia en
                Nueva York, Milán y Barcelona.
              </p>
              <a
                href="#cita"
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-ink-900 transition-colors hover:text-teal-700"
              >
                Conoce al equipo completo
                <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 -mx-(--container-px) sm:mx-0 sm:mt-14">
          <Stagger
            as="ul"
            stagger={0.08}
            delay={0.1}
            className={cn(
              "scrollbar-none flex snap-x snap-mandatory gap-4 overflow-x-auto px-(--container-px) pb-4 scroll-px-(--container-px)",
              "sm:grid sm:grid-cols-2 sm:gap-8 sm:overflow-visible sm:px-0 sm:pb-0 sm:snap-none",
            )}
          >
            {specialists.map((s) => (
              <StaggerItem
                as="li"
                key={s.name}
                className="flex shrink-0 basis-[88%] snap-start sm:basis-auto sm:shrink"
              >
                <SpecialistCard specialist={s} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}

function SpecialistCard({ specialist }: { specialist: Specialist }) {
  return (
    <article className="group relative flex h-full flex-col gap-6 overflow-hidden rounded-3xl border border-border bg-card p-6 shadow-sm transition-all duration-500 ease-out hover:-translate-y-0.5 hover:border-stone-300/70 hover:shadow-md sm:p-8">
      <div className="flex items-start gap-5">
        <div
          aria-hidden
          className={cn(
            "relative flex size-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br text-ivory shadow-md ring-4 ring-ivory transition-transform duration-500 ease-out group-hover:scale-[1.03]",
            specialist.gradient,
          )}
        >
          <span className="font-display text-2xl tracking-tight">
            {specialist.initials}
          </span>
          <span
            aria-hidden
            className="absolute inset-0 rounded-full shadow-[inset_0_2px_0_0_rgba(255,255,255,0.35)]"
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Eyebrow tone="accent">{specialist.role}</Eyebrow>
          <h3 className="font-display text-xl leading-tight text-ink-900 balance sm:text-2xl">
            {specialist.name}
          </h3>
        </div>
      </div>

      <p className="leading-relaxed text-stone-500 pretty">{specialist.bio}</p>

      <div className="grid gap-3 border-y border-border py-5 sm:grid-cols-2">
        <Detail
          icon={GraduationCap}
          label="Formación"
          value={specialist.formation}
        />
        <Detail
          icon={Languages}
          label="Idiomas"
          value={specialist.languages.join(" · ")}
        />
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1.5 text-[0.7rem] uppercase tracking-eyebrow text-stone-400">
          <Stethoscope className="size-3" aria-hidden />
          Áreas
        </span>
        {specialist.specialties.map((s) => (
          <span
            key={s}
            className="rounded-full border border-border bg-bone/60 px-3 py-1 text-xs text-stone-500"
          >
            {s}
          </span>
        ))}
      </div>
    </article>
  );
}

function Detail({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="mt-0.5 size-4 text-teal-700" aria-hidden />
      <div className="flex flex-col">
        <span className="text-[0.65rem] uppercase tracking-eyebrow text-stone-400">
          {label}
        </span>
        <span className="text-sm text-ink-900">{value}</span>
      </div>
    </div>
  );
}
