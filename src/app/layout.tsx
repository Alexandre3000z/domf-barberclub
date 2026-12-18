import type { Metadata, Viewport } from "next";
import { siteUrl } from "@/lib/site-url";
import "@fontsource-variable/bodoni-moda/opsz.css";
import "@fontsource-variable/bodoni-moda/opsz-italic.css";
import "@fontsource-variable/manrope";
import "./globals.css";

const title = "Dom F Barber Club — Barbearia premium em Fortaleza";
const description =
  "Corte, barba, barboterapia e estética facial com hora marcada na Dom F Barber Club, na Rua Cônego Braveza, 526, Cidade dos Funcionários, em Fortaleza. Conheça os serviços e agende seu horário online.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Dom F Barber Club",
  },
  description,
  applicationName: "Dom F Barber Club",
  authors: [{ name: "Dom F Barber Club" }],
  creator: "Dom F Barber Club",
  category: "Beauty & Personal Care",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Dom F Barber Club",
    title: "Dom F Barber Club — Seu estilo fala por você.",
    description:
      "Barbearia premium em Fortaleza. Corte, barba e cuidado masculino com hora marcada. Agende seu horário online.",
    images: [
      {
        url: "/images/og-domf.jpg",
        width: 1200,
        height: 630,
        alt: "Dom F Barber Club — Seu estilo fala por você. Barbearia premium em Fortaleza.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dom F Barber Club — Seu estilo fala por você.",
    description:
      "Barbearia premium em Fortaleza. Corte, barba e cuidado masculino com hora marcada. Agende seu horário online.",
    images: ["/images/og-domf.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07140e",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
