import "./globals.css";
import { Suspense } from "react";
import Script from "next/script";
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
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  title: {
    default: "Vape Shop Delhi | Original Vapes & 2-Hr Delivery NCR",
    template: "%s | Vape Shop Delhi",
  },
  description:
    "Best Vape Shop in Delhi NCR for 100% QR-verified ELFBAR, IGET, Lost Mary, IQOS & pod kits. 45-120 min discreet same-day delivery with COD & UPI.",
  keywords: [
    "vape shop delhi",
    "best vape shop in delhi",
    "vape shop in delhi",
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
    url: "https://www.vapeshopsindelhi.com/",
    siteName: "Vape Shop Delhi",
    title: "Vape Shop Delhi | Original Vapes & 2-Hr Delivery NCR",
    description:
      "Shop 100% authentic disposable vapes, pod systems, and e-liquids in Delhi with 45-120 min discreet same-day doorstep delivery.",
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
      "100% QR-verified vapes, pod kits, and nic salts delivered across Delhi NCR in 45-120 mins with COD.",
    images: ["/banner/vape-shop-delhi-original-vapes-banner.webp"],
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
  "@graph": [
    {
      "@type": "Store",
      "@id": "https://www.vapeshopsindelhi.com/#store",
      name: "Vape Shop Delhi",
      alternateName: ["Best Vape Shop in Delhi", "Vape Store Delhi NCR"],
      url: "https://www.vapeshopsindelhi.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://www.vapeshopsindelhi.com/logo.png",
        width: 512,
        height: 512,
      },
      image: [
        "https://www.vapeshopsindelhi.com/logo.png",
        "https://www.vapeshopsindelhi.com/banner/vape-shop-delhi-original-vapes-banner.webp",
      ],
      telephone: "+91-74045-63603",
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+91-74045-63603",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      description:
        "Vape Shop Delhi — Delhi NCR's #1 online vape store offering 100% original disposable vapes, refillable pod systems, heated devices, and nicotine salts with 2-hour same-day delivery.",
      // NOTE for GMB (Google Business Profile): Once you verify a physical shop/office address on Google Business Profile,
      // add streetAddress here, add geo: { "@type": "GeoCoordinates", latitude, longitude }, and add your Google Maps URL to sameAs.
      address: {
        "@type": "PostalAddress",
        addressLocality: "New Delhi",
        addressRegion: "DL",
        postalCode: "110001",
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
      areaServed: [
        "Delhi",
        "New Delhi",
        "South Delhi",
        "East Delhi",
        "West Delhi",
        "North Delhi",
        "Central Delhi",
        "Connaught Place",
        "Greater Kailash",
        "Dwarka",
        "Saket",
        "Vasant Vihar",
        "Rajouri Garden",
        "Karol Bagh",
        "Rohini",
        "Mayur Vihar",
        "Shahdara",
        "Tilak Nagar",
        "Janakpuri",
        "Kalkaji",
        "Aerocity",
        "Gurugram",
        "Gurgaon",
        "Noida",
        "Greater Noida",
        "Faridabad",
        "Ghaziabad",
        "Khan Market",
        "Nehru Place",
        "Sarojini Nagar",
        "Vasundhara",
      ],
      priceRange: "₹₹",
    },
    {
      "@type": "WebSite",
      "@id": "https://www.vapeshopsindelhi.com/#website",
      name: "Vape Shop Delhi",
      url: "https://www.vapeshopsindelhi.com/",
      inLanguage: "en-IN",
      publisher: {
        "@id": "https://www.vapeshopsindelhi.com/#store",
      },
    },
  ],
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
          <Suspense fallback={<div className="h-[72px] sm:h-[84px] border-b border-slate-200 bg-white" />}>
            <Navbar />
          </Suspense>
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </StoreProvider>
        <Script
          src="https://analog-mediumvioletred-starling-21.hostingersite.com/embed.js"
          data-site="vape-shop-delhi-khan-bhi2"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
