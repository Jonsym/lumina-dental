"use client";

import * as React from "react";
import { motion } from "framer-motion";
import {
  CalendarCheck,
  Clock,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";

import {
  Container,
  Divider,
  Eyebrow,
  Wordmark,
} from "@/components/layout";
import { Button } from "@/components/ui/button";

const sitemap = {
  Clínica: [
    { label: "Filosofía", href: "#filosofia" },
    { label: "Equipo", href: "#equipo" },
    { label: "Instalaciones", href: "#" },
    { label: "Sostenibilidad", href: "#" },
  ],
  Tratamientos: [
    { label: "Estética dental", href: "#tratamientos" },
    { label: "Ortodoncia invisible", href: "#tratamientos" },
    { label: "Implantología", href: "#tratamientos" },
    { label: "Salud preventiva", href: "#tratamientos" },
  ],
  Pacientes: [
    { label: "Reservar visita", href: "#cita" },
    { label: "Financiación", href: "#" },
    { label: "Preguntas", href: "#preguntas" },
    { label: "Urgencias", href: "tel:+34900000000" },
  ],
};

export function SiteFooter() {
  return (
    <footer className="relative isolate overflow-hidden bg-ink-900 text-ivory">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-96"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, color-mix(in oklch, var(--teal-700) 35%, transparent), transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-20 bg-grain"
      />

      <Container className="pt-(--section-y) pb-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Wordmark tone="ink" size="lg" />
            <p className="mt-8 max-w-md font-display text-3xl leading-[1.1] text-ivory balance sm:text-4xl">
              Sonrisas cuidadas{" "}
              <em className="not-italic text-teal-300">con luz propia.</em>
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-ivory/65">
              Una clínica boutique para quienes valoran el detalle. Cita
              previa, horario extendido y atención personalizada en el
              corazón de Madrid.
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="rounded-full bg-ivory text-ink-900 transition-transform duration-300 ease-out hover:-translate-y-px hover:bg-ivory/90 active:translate-y-0 [a]:hover:bg-ivory/90"
                asChild
              >
                <a href="#cita">
                  <CalendarCheck data-icon="inline-start" />
                  Reservar primera visita
                </a>
              </Button>
              <a
                href="tel:+34900000000"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ivory/15 bg-ivory/5 px-5 py-2.5 text-sm text-ivory/85 transition-all duration-300 ease-out hover:border-ivory/30 hover:bg-ivory/10"
              >
                <Phone className="size-4" aria-hidden />
                <span className="tabular-nums">+34 900 000 000</span>
              </a>
            </div>
          </div>

          <div className="grid gap-12 sm:grid-cols-3 lg:col-span-4">
            {Object.entries(sitemap).map(([title, links]) => (
              <div key={title} className="flex flex-col gap-5">
                <Eyebrow tone="ink">{title}</Eyebrow>
                <ul className="flex flex-col gap-2.5">
                  {links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href}
                        className="text-ivory/70 transition-colors duration-300 ease-out hover:text-ivory"
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="lg:col-span-3">
            <NewsletterCard />
          </div>
        </div>

        <Divider variant="soft" className="my-14 bg-ivory/10" />

        <div className="grid gap-10 sm:grid-cols-3">
          <FooterDetail
            icon={MapPin}
            label="Visítanos"
            primary="Calle de la Luz, 12"
            secondary="28001 Madrid · España"
          />
          <FooterDetail
            icon={Clock}
            label="Horario"
            primary="Lun – Vie · 9:00 – 21:00"
            secondary="Sábados con cita previa"
          />
          <FooterDetail
            icon={Mail}
            label="Escríbenos"
            primary="hola@luminadental.es"
            secondary="Respondemos en menos de 24 h"
          />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 text-sm text-ivory/55 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Lumina Dental. Todos los derechos
            reservados.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <a href="#" className="transition-colors duration-300 ease-out hover:text-ivory">
              Aviso legal
            </a>
            <a href="#" className="transition-colors duration-300 ease-out hover:text-ivory">
              Privacidad
            </a>
            <a href="#" className="transition-colors duration-300 ease-out hover:text-ivory">
              Cookies
            </a>
            <a href="#" className="transition-colors duration-300 ease-out hover:text-ivory">
              Instagram
            </a>
            <a href="#" className="transition-colors duration-300 ease-out hover:text-ivory">
              LinkedIn
            </a>
          </div>
        </div>
      </Container>

      <BackdropWordmark />
    </footer>
  );
}

function FooterDetail({
  icon: Icon,
  label,
  primary,
  secondary,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  primary: string;
  secondary: string;
}) {
  return (
    <div className="flex items-start gap-4">
      <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-ivory/15 bg-ivory/5 text-teal-300">
        <Icon className="size-4" aria-hidden />
      </span>
      <div className="flex flex-col gap-0.5">
        <Eyebrow tone="ink" withDot={false}>
          {label}
        </Eyebrow>
        <span className="font-display text-lg text-ivory">{primary}</span>
        <span className="text-sm text-ivory/55">{secondary}</span>
      </div>
    </div>
  );
}

function NewsletterCard() {
  const [email, setEmail] = React.useState("");
  const [sent, setSent] = React.useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (email) setSent(true);
      }}
      className="flex h-full flex-col gap-5 rounded-3xl border border-ivory/10 bg-ivory/[0.04] p-6 backdrop-blur-xl"
    >
      <Eyebrow tone="ink">Carta Lumina</Eyebrow>
      <p className="font-display text-lg leading-snug text-ivory balance">
        Pequeñas notas sobre salud bucal y bienestar — sin ruido.
      </p>

      <div className="mt-auto flex flex-col gap-2">
        <label htmlFor="footer-newsletter" className="sr-only">
          Tu correo electrónico
        </label>
        <div className="flex items-center gap-2 rounded-full border border-ivory/15 bg-ink-900/40 p-1 pl-4 transition-all duration-300 ease-out focus-within:border-teal-300/60 focus-within:bg-ink-900/55 focus-within:shadow-[0_0_0_4px_color-mix(in_oklch,var(--teal-300)_22%,transparent)]">
          <input
            id="footer-newsletter"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@correo.es"
            className="flex-1 bg-transparent text-sm text-ivory placeholder:text-ivory/35 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Suscribirme"
            className="inline-flex size-9 items-center justify-center rounded-full bg-ivory text-ink-900 transition-transform duration-300 ease-out hover:scale-[1.05] active:scale-95"
          >
            <Send className="size-4" aria-hidden />
          </button>
        </div>
        <motion.p
          initial={false}
          animate={{ opacity: sent ? 1 : 0, y: sent ? 0 : -4 }}
          transition={{ duration: 0.3 }}
          className="text-xs text-teal-300"
          aria-live="polite"
        >
          ¡Gracias! Te hemos enviado una bienvenida.
        </motion.p>
        <p className="text-xs text-ivory/45">
          Una carta al mes. Cancelación en un clic.
        </p>
      </div>
    </form>
  );
}

function BackdropWordmark() {
  return (
    <div
      aria-hidden
      className="pointer-events-none relative -mt-16 select-none overflow-hidden sm:-mt-24"
    >
      <div className="flex items-baseline justify-center font-display leading-[0.85] tracking-tightest text-ivory/[0.05] text-[28vw] sm:text-[20vw] lg:text-[16vw] -mb-[6vw]">
        Lumina<span className="text-teal-300/15">.</span>
      </div>
    </div>
  );
}
