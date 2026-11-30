import HeroSlider from "@/components/HeroSlider";
import TrustHighlights from "@/components/TrustHighlights";
import CatalogSection from "@/components/CatalogSection";
import AboutSection from "@/components/AboutSection";
import ReviewsSection from "@/components/ReviewsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import FaqSection from "@/components/FaqSection";

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Vape Shop Delhi — Original Vapes, Pod Systems & Same-Day Delivery",
  url: "https://www.vapeshopsindelhi.com/",
  description:
    "Vape Shop Delhi is Delhi NCR's trusted online vape store for 100% authentic disposable vapes, pod systems, IQOS, and nicotine salts with 2-hour same-day delivery.",
  inLanguage: "en-IN",
  isPartOf: {
    "@type": "WebSite",
    name: "Vape Shop Delhi",
    url: "https://www.vapeshopsindelhi.com/",
  },
};

export default function HomePage() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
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
