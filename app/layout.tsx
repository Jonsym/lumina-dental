import type { Metadata, Viewport } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz", "SOFT"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://luminadental.es"),
  title: {
    default: "Lumina Dental · Odontología premium",
    template: "%s · Lumina Dental",
  },
  description:
    "Clínica dental boutique con un enfoque sereno y meticuloso. Odontología estética, salud bucal y experiencia integral.",
  applicationName: "Lumina Dental",
  generator: "Next.js",
  keywords: [
    "clínica dental",
    "odontología estética",
    "dentista premium",
    "salud bucal",
    "ortodoncia invisible",
    "implantes dentales",
  ],
  authors: [{ name: "Lumina Dental" }],
  creator: "Lumina Dental",
  publisher: "Lumina Dental",
  alternates: {
    canonical: "/",
    languages: { "es-ES": "/" },
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/",
    siteName: "Lumina Dental",
    title: "Lumina Dental · Odontología premium",
    description:
      "Una experiencia dental serena, precisa y elegante. Diseñada para tu confianza.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumina Dental",
    description:
      "Clínica dental boutique. Estética, salud y precisión en cada detalle.",
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf6" },
    { media: "(prefers-color-scheme: dark)", color: "#0e1419" },
  ],
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${fraunces.variable} antialiased`}
    >
      <body className="min-h-svh flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
