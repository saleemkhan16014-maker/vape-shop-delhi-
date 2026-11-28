import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata = {
  metadataBase: new URL("https://www.vapeshopsindelhi.com"),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Vape Shop Delhi — Original Vapes, Pod Systems & Same-Day Delivery",
    template: "%s | Vape Shop Delhi",
  },
  description:
    "Best Vape Shop in Delhi NCR for 100% original disposable vapes, refillable pod systems, and nicotine salts. Enjoy express 2-hour same-day delivery across Delhi, Gurugram, and Noida.",
  keywords: [
    "vape shop delhi",
    "best vape shop in delhi",
    "online vape store delhi",
    "original vapes delhi",
    "same day vape delivery delhi",
    "disposable vapes delhi ncr",
    "pod systems delhi",
    "nicotine salts delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com",
    siteName: "Vape Shop Delhi",
    title: "Vape Shop Delhi — Original Vapes & Same-Day Delivery in Delhi NCR",
    description:
      "Shop 100% authentic disposable vapes, pod systems, and e-liquids in Delhi with fast same-day doorstep delivery.",
    images: [
      {
        url: "/banner/banner1.png",
        width: 1200,
        height: 630,
        alt: "Vape Shop Delhi - Original Vapes & Same-Day Delivery in Delhi NCR",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Vape Shop Delhi — Original Vapes & Same-Day Delivery",
    description:
      "100% QR-verified vapes, pod kits, and nic salts delivered across Delhi NCR.",
    images: ["/banner/banner1.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Vape Shop Delhi",
  url: "https://www.vapeshopsindelhi.com",
  telephone: "+91-74045-63603",
  description:
    "Online vape store in Delhi NCR offering 100% original disposable vapes, refillable pod systems, heated devices, and nicotine salts with same-day delivery.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "New Delhi",
    addressRegion: "DL",
    addressCountry: "IN",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "10:00",
    closes: "23:30",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "20",
  },
  areaServed: ["Delhi", "New Delhi", "Gurugram", "Noida", "Dwarka"],
  priceRange: "₹₹",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <StoreProvider>
          <AnnouncementBar />
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </StoreProvider>
      </body>
    </html>
  );
}
