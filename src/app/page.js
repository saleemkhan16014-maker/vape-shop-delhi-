import HeroSlider from "@/components/HeroSlider";
import TrustHighlights from "@/components/TrustHighlights";
import BrandShowcaseSection from "@/components/BrandShowcaseSection";
import CatalogSection from "@/components/CatalogSection";
import AboutSection from "@/components/AboutSection";
import DelhiLocationsSection from "@/components/DelhiLocationsSection";
import ReviewsSection from "@/components/ReviewsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import FaqSection from "@/components/FaqSection";
import { CATALOG_ITEMS } from "@/data/catalog";

export const metadata = {
  alternates: {
    canonical: "/",
  },
  title: {
    absolute: "Vape Shop Delhi — Original Vapes, Pods & 2-Hr Delivery [COD]",
  },
  description:
    "Vape Shop Delhi (#1 in Delhi NCR): Order 100% QR-verified ELFBAR, IGET, Lost Mary, IQOS & Caliburn pod kits. Fast 45–120 min discreet doorstep delivery with Cash on Delivery & UPI.",
};

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.vapeshopsindelhi.com/#webpage",
  name: "Vape Shop Delhi — Original Vapes, Pod Systems & Same-Day Delivery",
  url: "https://www.vapeshopsindelhi.com/",
  description:
    "Vape Shop Delhi is Delhi NCR's trusted online vape store for 100% authentic disposable vapes, pod systems, IQOS, and nicotine salts with 2-hour same-day delivery.",
  inLanguage: "en-IN",
  isPartOf: {
    "@id": "https://www.vapeshopsindelhi.com/#website",
  },
  about: {
    "@id": "https://www.vapeshopsindelhi.com/#store",
  },
};

const featuredListSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Best Selling Vapes at Vape Shop Delhi",
  numberOfItems: 10,
  itemListElement: CATALOG_ITEMS.slice(0, 10).map((item, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    name: item.name,
    url: `https://www.vapeshopsindelhi.com/vapes/${item.slug}`,
  })),
};

export default function HomePage() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homePageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(featuredListSchema) }}
      />
      <HeroSlider />
      <TrustHighlights />
      <BrandShowcaseSection />
      <CatalogSection />
      <AboutSection />
      <DelhiLocationsSection />
      <ReviewsSection />
      <WhyChooseUs />
      <FaqSection />
    </div>
  );
}
