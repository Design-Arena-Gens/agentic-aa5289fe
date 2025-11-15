import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope"
});

export const metadata: Metadata = {
  title: "EazyLink • Connecter l'industrie à l'innovation",
  description:
    "Plateforme digitale pour orchestrer l'ensemble de vos opérations industrielles : IoT, maintenance, supply chain et performance énergétique.",
  metadataBase: new URL("https://www.eazylink.fr"),
  openGraph: {
    title: "EazyLink • Connecter l'industrie à l'innovation",
    description:
      "Digitalisez vos opérations industrielles grâce à une plateforme unifiée conçue pour les ETI et grands groupes.",
    url: "https://www.eazylink.fr",
    siteName: "EazyLink",
    locale: "fr_FR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "EazyLink • Connecter l'industrie à l'innovation",
    description:
      "Digitalisez vos opérations industrielles grâce à une plateforme unifiée conçue pour les entreprises industrielles.",
    site: "@eazylink",
    creator: "@eazylink"
  },
  icons: {
    icon: "/favicon.ico"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${manrope.variable}`}>
      <body>{children}</body>
    </html>
  );
}
