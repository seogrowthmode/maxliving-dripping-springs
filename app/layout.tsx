import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GrainOverlay from "@/components/GrainOverlay";
import ScrollReveal from "@/components/ScrollReveal";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MaxLiving Chiropractic - Dripping Springs | Chiropractor Dripping Springs TX",
  description:
    "Dripping Springs family chiropractic & wellness. Dr. Courtney Lampkin specializes in prenatal, pediatric, and whole-family care through the MaxLiving 5 Essentials.",
  keywords:
    "chiropractor dripping springs, chiropractor dripping springs tx, prenatal chiropractor dripping springs, pediatric chiropractor dripping springs, family chiropractor dripping springs, maxliving dripping springs",
  openGraph: {
    title: "MaxLiving Chiropractic - Dripping Springs | Chiropractor Dripping Springs TX",
    description:
      "Dripping Springs family chiropractic & wellness. Dr. Courtney Lampkin specializes in prenatal, pediatric, and whole-family care through the MaxLiving 5 Essentials.",
    siteName: "MaxLiving Chiropractic - Dripping Springs",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MaxLiving Chiropractic - Dripping Springs",
    description:
      "Dripping Springs family chiropractic & wellness. Dr. Courtney Lampkin specializes in prenatal, pediatric, and whole-family care.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "Chiropractor",
    name: "MaxLiving Chiropractic - Dripping Springs",
    image: "",
    telephone: "(512) 503-3833",
    email: "info@maxlivingdrippingsprings.com",
    url: "https://www.maxlivingdrippingsprings.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: "2001 US-290, Suite 107",
      addressLocality: "Dripping Springs",
      addressRegion: "TX",
      postalCode: "78620",
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 30.1902,
      longitude: -98.0868,
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Monday", opens: "07:15", closes: "14:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Tuesday", opens: "15:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Wednesday", opens: "07:15", closes: "14:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Thursday", opens: "15:00", closes: "18:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "07:15", closes: "12:00" },
    ],
    areaServed: [
      { "@type": "City", name: "Dripping Springs" },
      { "@type": "City", name: "Austin" },
      { "@type": "City", name: "Bee Cave" },
      { "@type": "City", name: "Lakeway" },
      { "@type": "City", name: "Oak Hill" },
      { "@type": "City", name: "Wimberley" },
      { "@type": "City", name: "Buda" },
      { "@type": "City", name: "Kyle" },
    ],
    priceRange: "$$",
    sameAs: [
      "https://www.instagram.com/maxlivingdrippingsprings/",
      "https://www.facebook.com/maxlivingdrippingsprings/",
    ],
  };

  return (
    <html lang="en" className={inter.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="antialiased" style={{ fontFamily: "var(--font-inter), 'Inter', system-ui, sans-serif" }}>
        <GoogleAnalytics />
        <GrainOverlay />
        <Header />
        {children}
        <Footer />
        <ScrollReveal />
      </body>
    </html>
  );
}
