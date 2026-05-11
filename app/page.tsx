import {
  AppointmentCTA,
  FAQ,
  Hero,
  Philosophy,
  Services,
  SiteFooter,
  SiteHeader,
  Specialists,
  Testimonials,
  Transformations,
  TrustIndicators,
} from "@/components/sections";

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <TrustIndicators />
        <Services />
        <Philosophy />
        <Transformations />
        <Specialists />
        <Testimonials />
        <AppointmentCTA />
        <FAQ />
      </main>
      <SiteFooter />
    </>
  );
}
