"use client";

import * as React from "react";
import { Dialog } from "radix-ui";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowUpRight, CalendarCheck, Menu, Phone, X } from "lucide-react";

import { Container, Wordmark } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { EASE_OUT_SOFT } from "@/lib/motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "#filosofia", label: "Filosofía" },
  { href: "#tratamientos", label: "Tratamientos" },
  { href: "#transformaciones", label: "Sonrisas" },
  { href: "#equipo", label: "Equipo" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#preguntas", label: "Preguntas" },
];

export function SiteHeader() {
  const [open, setOpen] = React.useState(false);
  const [elevated, setElevated] = React.useState(false);
  const { scrollY } = useScroll();

  const opacity = useTransform(scrollY, [0, 120], [0.5, 0.86]);
  const blur = useTransform(scrollY, [0, 120], [8, 14]);
  const bg = useTransform(
    opacity,
    (v) =>
      `color-mix(in oklch, var(--ivory) ${Math.round(v * 100)}%, transparent)`,
  );
  const backdrop = useTransform(blur, (v) => `saturate(150%) blur(${v}px)`);

  useMotionValueEvent(scrollY, "change", (v) => {
    setElevated(v > 12);
  });

  return (
    <header className="sticky top-0 z-50">
      <motion.div
        style={{
          backdropFilter: backdrop,
          WebkitBackdropFilter: backdrop,
          background: bg,
        }}
        className={cn(
          "transition-[border-color,box-shadow] duration-500 ease-out",
          elevated
            ? "border-b border-border/80 shadow-[0_1px_0_0_rgba(20,30,40,0.04)]"
            : "border-b border-transparent",
        )}
      >
        <Container className="flex h-(--spacing-header) items-center justify-between gap-6">
          <Wordmark href="#top" />

          <nav
            aria-label="Principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-sm text-stone-500 transition-colors duration-300 ease-out hover:text-ink-900"
              >
                {link.label}
                <span
                  aria-hidden
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-[width] duration-500 ease-out group-hover:w-full"
                />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="tel:+34900000000"
              aria-label="Llamar a Lumina Dental"
              className="hidden items-center gap-2 rounded-full px-3 py-1.5 text-sm text-stone-500 transition-colors duration-300 ease-out hover:bg-bone hover:text-ink-900 md:inline-flex"
            >
              <Phone aria-hidden className="size-3.5" />
              <span className="tabular-nums">+34 900 000 000</span>
            </a>
            <Button
              size="sm"
              className="hidden rounded-full px-4 transition-transform duration-300 ease-out hover:-translate-y-px active:translate-y-0 sm:inline-flex"
              asChild
            >
              <a href="#cita">
                <CalendarCheck data-icon="inline-start" />
                Reservar
              </a>
            </Button>

            <button
              type="button"
              aria-label="Abrir menú"
              aria-expanded={open}
              onClick={() => setOpen(true)}
              className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/70 text-ink-900 transition-all duration-300 ease-out hover:border-stone-300 hover:bg-bone active:scale-95 lg:hidden"
            >
              <Menu className="size-4" aria-hidden />
            </button>
          </div>
        </Container>
      </motion.div>

      <MobileMenu open={open} onOpenChange={setOpen} />
    </header>
  );
}

function MobileMenu({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <AnimatePresence>
        {open && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.32, ease: EASE_OUT_SOFT }}
                className="fixed inset-0 z-[60] bg-ink-900/35 backdrop-blur-sm"
              />
            </Dialog.Overlay>

            <Dialog.Content
              asChild
              aria-describedby={undefined}
              onOpenAutoFocus={(e) => e.preventDefault()}
            >
              <motion.div
                initial={{ y: -14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -10, opacity: 0 }}
                transition={{ duration: 0.42, ease: EASE_OUT_SOFT }}
                className="fixed inset-x-3 top-3 z-[70] origin-top rounded-3xl border border-border bg-ivory/96 p-6 shadow-lg backdrop-blur-2xl"
              >
                <Dialog.Title className="sr-only">Menú principal</Dialog.Title>

                <div className="flex items-center justify-between">
                  <Wordmark />
                  <Dialog.Close asChild>
                    <button
                      type="button"
                      aria-label="Cerrar menú"
                      className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-card/80 text-ink-900 transition-all duration-300 ease-out hover:bg-bone active:scale-95"
                    >
                      <X className="size-4" aria-hidden />
                    </button>
                  </Dialog.Close>
                </div>

                <nav aria-label="Móvil" className="mt-8">
                  <ul className="flex flex-col">
                    {navLinks.map((link, i) => (
                      <motion.li
                        key={link.href}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.06 + i * 0.04,
                          duration: 0.42,
                          ease: EASE_OUT_SOFT,
                        }}
                      >
                        <Dialog.Close asChild>
                          <a
                            href={link.href}
                            className="group flex items-center justify-between border-b border-border py-4 font-display text-2xl text-ink-900 transition-colors duration-300 ease-out hover:text-teal-700"
                          >
                            <span>{link.label}</span>
                            <ArrowUpRight
                              aria-hidden
                              className="size-5 text-stone-400 transition-all duration-500 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-700"
                            />
                          </a>
                        </Dialog.Close>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 + navLinks.length * 0.04,
                    duration: 0.42,
                    ease: EASE_OUT_SOFT,
                  }}
                  className="mt-8 flex flex-col gap-3"
                >
                  <Dialog.Close asChild>
                    <Button size="lg" className="rounded-full" asChild>
                      <a href="#cita">
                        <CalendarCheck data-icon="inline-start" />
                        Reservar primera visita
                      </a>
                    </Button>
                  </Dialog.Close>
                  <a
                    href="tel:+34900000000"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card/60 py-3 text-sm text-stone-500 transition-colors duration-300 ease-out hover:bg-bone hover:text-ink-900"
                  >
                    <Phone aria-hidden className="size-3.5" />
                    <span className="tabular-nums">+34 900 000 000</span>
                  </a>
                </motion.div>

                <p className="mt-8 text-center text-[0.7rem] uppercase tracking-eyebrow text-stone-400">
                  Calle de la Luz, 12 · Madrid
                </p>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
