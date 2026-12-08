import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { AREAS_SERVED, EMAIL, PHONE, SITE_NAME, SITE_URL, jsonLd } from "./site";
import { TELEGRAM_URL } from "./components/telegram";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Longevity & Metabolic Health in Plano, TX | HODA Wellness Group",
    template: "%s | HODA Wellness Group",
  },
  description:
    "Personalized health optimization programs for adults 40+ combining nutrition, strength training, metabolic testing with CGM, and stress regulation. Serving Plano, Frisco and North Dallas.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: SITE_NAME,
  alternateName: "HODA — Health Optimization for Durable Aging",
  url: SITE_URL,
  logo: `${SITE_URL}/LogoHodaHorizontalGreen.png`,
  image: `${SITE_URL}/opengraph-image.jpg`,
  description:
    "Integrated health optimization and durable aging programs: nutrition, metabolic health and CGM, strength and movement, and nervous system regulation, delivered by a Nurse Practitioner, Registered Dietitian and certified trainer.",
  telephone: PHONE,
  email: EMAIL,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Plano",
    addressRegion: "TX",
    addressCountry: "US",
  },
  areaServed: AREAS_SERVED.map((name) => ({ "@type": "City", name: `${name}, TX` })),
  knowsAbout: [
    "Metabolic health",
    "Continuous glucose monitoring",
    "Nutrition coaching",
    "Strength training for healthy aging",
    "GLP-1 medication support",
    "Stress and nervous system regulation",
    "Longevity",
  ],
  sameAs: [TELEGRAM_URL],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLd(businessJsonLd)} />
        {children}
      </body>
    </html>
  );
}
