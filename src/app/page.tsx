import { ActivitiesShowcase } from "@/components/ActivitiesShowcase";
import { BenefitsSection } from "@/components/BenefitsSection";
import { DiscoveryMarquee } from "@/components/DiscoveryMarquee";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { OfferSection } from "@/components/OfferSection";
import { ProductPresentation } from "@/components/ProductPresentation";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[#1E1B4B] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
      >
        Pular para o conteúdo principal
      </a>

      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <DiscoveryMarquee />
        <ProductPresentation />
        <ActivitiesShowcase />
        <BenefitsSection />
        <OfferSection />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
