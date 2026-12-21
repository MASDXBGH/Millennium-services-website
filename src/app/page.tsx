import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { PathwayFinder } from "@/components/home/PathwayFinder";
import { CorridorTicker } from "@/components/home/CorridorTicker";
import { MetricsStrip } from "@/components/home/MetricsStrip";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { UaePackagesSection } from "@/components/home/UaePackagesSection";
import { GlobalCorridorMap } from "@/components/home/GlobalCorridorMap";
import { AdvisoryProcess } from "@/components/home/AdvisoryProcess";
import { LeadershipSection } from "@/components/home/LeadershipSection";
import { ClientOutcomesSection } from "@/components/home/ClientOutcomesSection";
import { GoogleReviewsSection } from "@/components/home/GoogleReviewsSection";
import { FaqSection } from "@/components/home/FaqSection";
import { buildFaqJsonLd, HOME_FAQS, HOME_SEO } from "@/data/seo";

export const metadata: Metadata = {
  title: { absolute: HOME_SEO.title },
  description: HOME_SEO.description,
  keywords: HOME_SEO.keywords,
  alternates: { canonical: HOME_SEO.canonicalPath },
};

const homeFaqJsonLd = buildFaqJsonLd(HOME_FAQS);

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeFaqJsonLd) }}
      />
      <HeroSection />
      <PathwayFinder />
      <CorridorTicker />
      <MetricsStrip />
      <ServicesGrid />
      <UaePackagesSection />
      <GlobalCorridorMap />
      <AdvisoryProcess />
      <LeadershipSection />
      <ClientOutcomesSection />
      <GoogleReviewsSection />
      <FaqSection
        title="Frequently asked questions"
        lead="Clear answers on Dubai office hours, UAE study packages, Golden Visa eligibility, and European work permits."
        items={HOME_FAQS}
      />
    </>
  );
}
