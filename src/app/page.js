import HeroSlider from "@/components/HeroSlider";
import TrustHighlights from "@/components/TrustHighlights";
import CatalogSection from "@/components/CatalogSection";
import AboutSection from "@/components/AboutSection";
import ReviewsSection from "@/components/ReviewsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import FaqSection from "@/components/FaqSection";

export default function HomePage() {
  return (
    <div className="bg-white">
      <HeroSlider />
      <TrustHighlights />
      <CatalogSection />
      <AboutSection />
      <ReviewsSection />
      <WhyChooseUs />
      <FaqSection />
    </div>
  );
}
