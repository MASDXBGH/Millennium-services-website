import { HeroSection } from "@/components/home/HeroSection";
import { PathwayFinder } from "@/components/home/PathwayFinder";
import { CorridorTicker } from "@/components/home/CorridorTicker";
import { ServicesGrid } from "@/components/home/ServicesGrid";
import { UaePackagesSection } from "@/components/home/UaePackagesSection";
import { GlobalCorridorMap } from "@/components/home/GlobalCorridorMap";
import { AdvisoryProcess } from "@/components/home/AdvisoryProcess";
import { LeadershipSection } from "@/components/home/LeadershipSection";
import { ClientOutcomesSection } from "@/components/home/ClientOutcomesSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PathwayFinder />
      <CorridorTicker />
      <ServicesGrid />
      <UaePackagesSection />
      <GlobalCorridorMap />
      <AdvisoryProcess />
      <LeadershipSection />
      <ClientOutcomesSection />
    </>
  );
}
