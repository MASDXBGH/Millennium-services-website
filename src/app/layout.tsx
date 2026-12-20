import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ConsultationProvider } from "@/components/providers/ConsultationProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ConsultationModal } from "@/components/modals/ConsultationModal";
import { HOME_SEO } from "@/data/seo";
import { LEADERSHIP, OFFICES, SITE_CONFIG } from "@/data/site-config";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: HOME_SEO.title,
    template: "%s | Millennium Advisory Services Dubai",
  },
  description: HOME_SEO.description,
  keywords: HOME_SEO.keywords,
  metadataBase: new URL(SITE_CONFIG.url),
  alternates: {
    canonical: HOME_SEO.canonicalPath,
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
  openGraph: {
    title: HOME_SEO.title,
    description: HOME_SEO.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    locale: "en_AE",
    type: "website",
    images: [
      {
        url: "/images/hero-dubai.jpg",
        width: 1600,
        height: 1067,
        alt: "Sheikh Zayed Road and Business Bay Dubai skyline — Millennium Advisory Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_SEO.title,
    description: HOME_SEO.description,
    images: ["/images/hero-dubai.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_CONFIG.url}/#organization`,
  name: SITE_CONFIG.brandName,
  alternateName: SITE_CONFIG.shortName,
  description: HOME_SEO.description,
  url: SITE_CONFIG.url,
  logo: `${SITE_CONFIG.url}/images/logo.png`,
  image: `${SITE_CONFIG.url}/images/hero-dubai.jpg`,
  email: SITE_CONFIG.email,
  telephone: SITE_CONFIG.phone,
  foundingDate: String(SITE_CONFIG.foundedYear),
  priceRange: "AED 1,120 - AED 65,000",
  founder: {
    "@type": "Person",
    name: LEADERSHIP[0].name,
    jobTitle: LEADERSHIP[0].role,
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office 205, Hilal Bin Taraf Building, Sheikh Zayed Road (Al Wasl / Business Bay area)",
    addressLocality: "Dubai",
    addressRegion: "Dubai",
    addressCountry: "AE",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 25.195,
    longitude: 55.266,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  areaServed: OFFICES.map((o) => o.country),
  department: OFFICES.map((o) => ({
    "@type": "LocalBusiness",
    name: `${SITE_CONFIG.shortName} - ${o.city}`,
    address: o.address,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Immigration, Education and Business Setup Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Study in Dubai and UAE Student Visas (Alpha, Titan, Daytona)" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "European Work Permits (Portugal, Poland, Albania)" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "UAE 10-Year Golden Visa, Portugal Residency and Canada PR" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Dubai Mainland, UAE Free Zone and Portugal Company Formation" } },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <body className="antialiased min-h-screen flex flex-col bg-surface-primary text-ink-primary">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <LanguageProvider>
          <ConsultationProvider>
            <SmoothScrollProvider>
              <SiteHeader />
              <main className="flex-1">{children}</main>
              <SiteFooter />
              <ConsultationModal />
            </SmoothScrollProvider>
          </ConsultationProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
