"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowLeftRight, Calendar, Clock, MoveHorizontal } from "lucide-react";

import {
  Container,
  Eyebrow,
  Section,
  SectionHeading,
} from "@/components/layout";
import { Reveal } from "@/components/motion";
import { EASE_OUT_SOFT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Transformation = {
  id: string;
  category: string;
  title: string;
  body: string;
  duration: string;
  sessions: string;
  beforeImage: string;
  afterImage: string;
  beforeAlt: string;
  afterAlt: string;
};

const transformations: Transformation[] = [
  {
    id: "carillas",
    category: "Estética dental",
    title: "Diseño de sonrisa con carillas Lumineers",
    body:
      "Carillas ultrafinas de porcelana sin tallar el esmalte. Resultado armónico estudiado en simulación digital previa.",
    duration: "3 semanas",
    sessions: "4 sesiones",
    beforeImage:
      "https://picsum.photos/seed/lumina-carillas-antes/1200/1500",
    afterImage:
      "https://picsum.photos/seed/lumina-carillas-despues/1200/1500",
    beforeAlt: "Sonrisa antes del tratamiento de carillas",
    afterAlt: "Sonrisa después del tratamiento de carillas",
  },
  {
    id: "invisalign",
    category: "Ortodoncia invisible",
    title: "Alineación con Invisalign comprehensive",
    body:
      "Plan de 14 meses con escaneo iTero mensual. Corrección de apiñamiento severo sin alterar el perfil facial.",
    duration: "14 meses",
    sessions: "Revisiones cada 6 sem.",
    beforeImage:
      "https://picsum.photos/seed/lumina-invisalign-antes/1200/1500",
    afterImage:
      "https://picsum.photos/seed/lumina-invisalign-despues/1200/1500",
    beforeAlt: "Dentadura antes del tratamiento de ortodoncia invisible",
    afterAlt: "Dentadura después del tratamiento de ortodoncia invisible",
  },
  {
    id: "implantes",
    category: "Implantología",
    title: "Rehabilitación con implantes premium",
    body:
      "Sustitución de premolar superior con implante Straumann y corona de zirconio. Cirugía guiada por ordenador.",
    duration: "4 meses",
    sessions: "2 cirugías",
    beforeImage:
      "https://picsum.photos/seed/lumina-implantes-antes/1200/1500",
    afterImage:
      "https://picsum.photos/seed/lumina-implantes-despues/1200/1500",
    beforeAlt: "Pieza dental ausente antes del implante",
    afterAlt: "Implante y corona de zirconio colocados",
  },
];

export function Transformations() {
  const [active, setActive] = React.useState(transformations[0].id);
  const item = transformations.find((t) => t.id === active)!;

  return (
    <Section
      id="transformaciones"
      spacing="default"
      className="relative overflow-hidden"
    >
      <div
        aria-hidden
        className="absolute right-0 top-1/2 -z-10 h-[28rem] w-[28rem] -translate-y-1/2 translate-x-1/3 rounded-full bg-teal-50/80 blur-3xl"
      />

      <Container>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="Sonrisas Lumina"
                title={
                  <>
                    Transformaciones discretas,{" "}
                    <em className="not-italic text-teal-700">
                      resultados elegantes.
                    </em>
                  </>
                }
                lead="Selección curada de casos reales — fotografía propia y estudio digital previo. Desliza para ver el antes y el después."
              />
            </Reveal>
          </div>

          <div className="hidden lg:col-span-5 lg:flex lg:justify-end">
            <Reveal direction="up" delay={0.1}>
              <div className="flex items-center gap-3 text-sm text-stone-500">
                <span className="inline-flex size-9 items-center justify-center rounded-full border border-border bg-card">
                  <MoveHorizontal className="size-4" aria-hidden />
                </span>
                <span>Arrastra el divisor</span>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 flex flex-col gap-4 lg:order-1 lg:col-span-4">
            <Eyebrow tone="accent">Selecciona un caso</Eyebrow>
            <ul className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card/60 backdrop-blur-sm">
              {transformations.map((t, i) => {
                const isActive = t.id === active;
                return (
                  <li
                    key={t.id}
                    className={cn(i > 0 && "border-t border-border")}
                  >
                    <button
                      type="button"
                      onClick={() => setActive(t.id)}
                      aria-pressed={isActive}
                      className={cn(
                        "group relative flex w-full items-start gap-4 p-5 text-left transition-colors duration-500 ease-out sm:p-6",
                        isActive ? "bg-ivory" : "hover:bg-bone/60",
                      )}
                    >
                      <span
                        className={cn(
                          "mt-1.5 inline-flex size-2 shrink-0 rounded-full transition-all duration-500 ease-out",
                          isActive
                            ? "bg-teal-700 ring-4 ring-teal-100"
                            : "bg-stone-300",
                        )}
                        aria-hidden
                      />
                      <div className="flex flex-col gap-1">
                        <span className="text-[0.7rem] uppercase tracking-eyebrow text-stone-400">
                          {t.category}
                        </span>
                        <span
                          className={cn(
                            "font-display text-base leading-snug balance transition-colors duration-500 ease-out sm:text-lg",
                            isActive ? "text-ink-900" : "text-ink-800/80",
                          )}
                        >
                          {t.title}
                        </span>
                      </div>
                    </button>
                  </li>
                );
              })}
            </ul>

            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.32, ease: EASE_OUT_SOFT }}
                className="rounded-3xl border border-border bg-card p-6 sm:p-7"
              >
                <p className="leading-relaxed text-stone-500">{item.body}</p>
                <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border">
                  <Meta
                    icon={Calendar}
                    label="Duración"
                    value={item.duration}
                  />
                  <Meta
                    icon={Clock}
                    label="Sesiones"
                    value={item.sessions}
                  />
                </dl>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.4, ease: EASE_OUT_SOFT }}
              >
                <BeforeAfter item={item} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Meta({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 bg-card p-4">
      <Icon className="mt-0.5 size-4 text-teal-700" aria-hidden />
      <div className="flex flex-col">
        <span className="text-[0.66rem] uppercase tracking-eyebrow text-stone-400">
          {label}
        </span>
        <span className="font-display text-base text-ink-900">{value}</span>
      </div>
    </div>
  );
}

function BeforeAfter({ item }: { item: Transformation }) {
  const [pos, setPos] = React.useState(50);
  const [dragging, setDragging] = React.useState(false);
  const [focused, setFocused] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const draggingRef = React.useRef(false);
  const reduced = useReducedMotion();

  const update = React.useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.min(100, Math.max(0, ratio)));
  }, []);

  React.useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (draggingRef.current) {
        e.preventDefault();
        update(e.clientX);
      }
    };
    const onUp = () => {
      if (draggingRef.current) {
        draggingRef.current = false;
        setDragging(false);
      }
    };
    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [update]);

  return (
    <div
      ref={containerRef}
      className={cn(
        "group relative aspect-[4/5] w-full touch-pan-y select-none overflow-hidden rounded-[2rem] border border-border bg-ivory shadow-lg sm:aspect-[5/4] sm:rounded-[2.5rem]",
        dragging ? "cursor-grabbing" : "cursor-ew-resize",
      )}
      onPointerDown={(e) => {
        draggingRef.current = true;
        setDragging(true);
        (e.currentTarget as Element).setPointerCapture?.(e.pointerId);
        update(e.clientX);
      }}
    >
      {/* Antes layer */}
      <Image
        src={item.beforeImage}
        alt={item.beforeAlt}
        fill
        sizes="(min-width: 1024px) 60vw, 100vw"
        priority={item.id === "carillas"}
        className="object-cover"
        draggable={false}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink-900/15 via-ink-900/0 to-stone-300/10"
      />

      {/* Después layer (clipped via inset) */}
      <div
        className="absolute inset-0"
        style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
        aria-hidden
      >
        <Image
          src={item.afterImage}
          alt=""
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover"
          draggable={false}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-bl from-teal-300/15 via-teal-300/0 to-champagne-200/10"
        />
      </div>

      {/* Divider */}
      <div
        className={cn(
          "pointer-events-none absolute inset-y-0 z-10",
          !dragging && !reduced && "transition-[left] duration-300 ease-out",
        )}
        style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
        aria-hidden
      >
        <div className="relative h-full w-px bg-ivory shadow-[0_0_0_1px_rgba(0,0,0,0.18)]">
          <span
            className={cn(
              "absolute left-1/2 top-1/2 inline-flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-ivory text-ink-900 shadow-md ring-ivory/60 transition-all duration-300 ease-out",
              dragging
                ? "scale-[1.06] ring-4"
                : focused
                  ? "ring-4 ring-teal-300/60"
                  : "ring-4 group-hover:scale-[1.03]",
            )}
          >
            <ArrowLeftRight className="size-4" aria-hidden />
          </span>
        </div>
      </div>

      {/* Hidden accessible range */}
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={Math.round(pos)}
        onChange={(e) => setPos(Number(e.target.value))}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        aria-label={`Comparar antes y después · ${item.title}`}
        className="absolute inset-x-0 bottom-0 z-20 h-11 w-full cursor-ew-resize appearance-none bg-transparent opacity-0"
      />

      {/* Corner badges */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-3 top-3 z-10 sm:left-5 sm:top-5"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-ivory/85 px-3 py-1 text-[0.66rem] uppercase tracking-eyebrow text-ink-900/75 backdrop-blur">
          <span className="size-1.5 rounded-full bg-stone-400" aria-hidden />
          Antes
        </span>
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute right-3 top-3 z-10 sm:right-5 sm:top-5"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-ivory/85 px-3 py-1 text-[0.66rem] uppercase tracking-eyebrow text-ink-900/75 backdrop-blur">
          <span className="size-1.5 rounded-full bg-teal-700" aria-hidden />
          Después
        </span>
      </div>

      {/* Mobile hint — fades out on first interaction */}
      <MobileDragHint dragging={dragging || pos !== 50} />
    </div>
  );
}

function MobileDragHint({ dragging }: { dragging: boolean }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: dragging ? 0 : 1, y: dragging ? 6 : 0 }}
      transition={{ duration: 0.3, ease: EASE_OUT_SOFT }}
      className="pointer-events-none absolute inset-x-0 bottom-4 z-10 mx-auto flex w-fit items-center gap-2 rounded-full border border-border bg-ivory/85 px-3.5 py-1.5 text-[0.66rem] uppercase tracking-eyebrow text-ink-900/70 shadow-sm backdrop-blur sm:hidden"
    >
      <MoveHorizontal className="size-3.5" aria-hidden />
      Arrastra para comparar
    </motion.span>
  );
}
