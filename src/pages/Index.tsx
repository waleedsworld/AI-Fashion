
import { HeroSection } from "@/components/hero-section"
import { HeroSectionB } from "@/components/hero-section-b"
import { FeaturesSection } from "@/components/features-section"
import { OutfitShowcase } from "@/components/outfit-showcase"
import { CTASection } from "@/components/cta-section"
import { useVariant } from "@/hooks/use-variant"

const Index = () => {
  const variant = useVariant()
  return (
    <div className="min-h-screen w-full bg-background font-sans">
      {/* Content only — the page-level <main> landmark is provided by App.tsx.
          A second <main> here would create a duplicate landmark. */}
      {variant === "b" ? <HeroSectionB /> : <HeroSection />}
      <FeaturesSection />
      <OutfitShowcase />
      <CTASection />
    </div>
  );
};

export default Index;
