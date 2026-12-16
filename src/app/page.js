import HeroSlider from "@/components/HeroSlider";
import TrustHighlights from "@/components/TrustHighlights";
import BrandShowcaseSection from "@/components/BrandShowcaseSection";
import CatalogSection from "@/components/CatalogSection";
import AboutSection from "@/components/AboutSection";
import DelhiLocationsSection from "@/components/DelhiLocationsSection";
import ReviewsSection from "@/components/ReviewsSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import VapeGuideSection from "@/components/VapeGuideSection";
import FaqSection from "@/components/FaqSection";
import { CATALOG_ITEMS } from "@/data/catalog";

export const metadata = {
  alternates: {
    canonical: "/",
  },
  title: {
    absolute: "Vape Shop Delhi | Original Vapes & 2-Hr Delivery NCR",
  },
  description:
    "Best Vape Shop in Delhi NCR for 100% QR-verified ELFBAR, IGET, Lost Mary, IQOS & pod kits. 45-120 min discreet same-day delivery with COD & UPI.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/",
    siteName: "Vape Shop Delhi",
    title: "Vape Shop Delhi | Original Vapes & 2-Hr Delivery NCR",
    description:
      "Order 100% QR-verified disposable vapes, pod systems, IQOS & nic salts at Vape Shop Delhi with 45-120 min discreet delivery and COD.",
    images: [
      {
        url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
        width: 1200,
        height: 630,
        alt: "Vape Shop Delhi - Original Vapes & Same-Day Delivery in Delhi NCR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vape Shop Delhi | Original Vapes & 2-Hr Delivery NCR",
    description:
      "100% QR-verified ELFBAR, IGET, Lost Mary, IQOS & pod kits delivered across Delhi NCR in 45-120 mins with COD & UPI.",
    images: ["/banner/vape-shop-delhi-original-vapes-banner.webp"],
  },
};

const homePageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://www.vapeshopsindelhi.com/#webpage",
  name: "Vape Shop Delhi | Original Vapes & 2-Hr Delivery NCR",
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
      <VapeGuideSection />
      <FaqSection />
    </div>
  );
}
