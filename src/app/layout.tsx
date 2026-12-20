import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/providers/LanguageProvider";
import { ConsultationProvider } from "@/components/providers/ConsultationProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ConsultationModal } from "@/components/modals/ConsultationModal";
import { OFFICES, SITE_CONFIG } from "@/data/site-config";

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
  title: "Millennium Advisory Services | Immigration, Education & Business Setup in Dubai",
  description:
    "Operating since 2011 from Sheikh Zayed Road, Dubai. Accredited UAE study packages (Alpha, Titan, Daytona), European work permits, Golden Visa, Canada PR, and company formation.",
  metadataBase: new URL(SITE_CONFIG.url),
  openGraph: {
    title: "Millennium Advisory Services",
    description:
      "Global mobility built on legal precision. Five offices across Dubai, New Delhi, Lisbon, Toronto, and Tirana.",
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.brandName,
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: SITE_CONFIG.brandName,
  url: SITE_CONFIG.url,
  email: SITE_CONFIG.email,
  telephone: SITE_CONFIG.phone,
  foundingDate: String(SITE_CONFIG.foundedYear),
  address: {
    "@type": "PostalAddress",
    streetAddress: "Office 205, Hilal Bin Taraf Building, Al Wasl, Business Bay",
    addressLocality: "Dubai",
    addressCountry: "AE",
  },
  openingHours: "Mo-Sa 10:00-19:00",
  areaServed: OFFICES.map((o) => o.country),
  department: OFFICES.map((o) => ({
    "@type": "LocalBusiness",
    name: `${SITE_CONFIG.shortName} - ${o.city}`,
    address: o.address,
  })),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Advisory Services",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Education and Student Visas" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Work Permits and Career Placement" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residency and UAE Golden Visa" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Business Setup and Company Formation" } },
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
