import Link from "next/link";
import { FiShield, FiClock, FiCheckCircle, FiMapPin, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { DELHI_LOCATIONS } from "@/data/locations";
import { CATALOG_ITEMS } from "@/data/catalog";

export const metadata = {
  alternates: {
    canonical: "/about",
  },
  title: {
    absolute: "About Vape Shop Delhi | 100% Original Store NCR",
  },
  description:
    "Learn about Vape Shop Delhi - Delhi NCR's trusted online vape store for QR-verified ELFBAR, IGET, Lost Mary, IQOS & pods with 2-hour same-day delivery.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/about",
    siteName: "Vape Shop Delhi",
    title: "About Vape Shop Delhi | 100% Original Store NCR",
    description:
      "Delhi NCR's trusted destination for scratch-QR verified vapes, pod systems, and 45-120 min discreet doorstep delivery.",
    images: [
      {
        url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
        width: 1200,
        height: 630,
        alt: "About Vape Shop Delhi - Original Vape Store in Delhi NCR",
      },
    ],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Vape Shop Delhi",
    url: "https://www.vapeshopsindelhi.com/about",
    mainEntity: {
      "@id": "https://www.vapeshopsindelhi.com/#store",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Vape Shop Delhi",
        item: "https://www.vapeshopsindelhi.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "About Us",
        item: "https://www.vapeshopsindelhi.com/about",
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section aria-labelledby="about-page-heading" className="section-spacing bg-white">
        <div className="site-container space-y-10">
          <div className="space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#001c5c] transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-[#c20117]" aria-current="page">
                  About Us
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>Vape Shop Delhi &bull; Since 2024 &bull; 21+ Adults Only</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="about-page-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                About <span className="text-[#c20117]">Vape Shop Delhi</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Vape Shop Delhi is Delhi NCR&apos;s dedicated online store for 100% original,
                factory-sealed disposable vapes, refillable pod systems, IQOS ILUMA heated
                devices, and imported nicotine salts. We built our hyperlocal courier network
                across {DELHI_LOCATIONS.length} Delhi NCR hubs so adult vapers (21+) never
                have to risk counterfeit market clones or wait days for shipping.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-2.5">
              <FiShield className="h-6 w-6 text-[#c20117]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#001c5c]">
                100% QR-Verified Authenticity
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Every {CATALOG_ITEMS.length}+ product in our catalog ships with intact shrink
                wrap and an un-scratched manufacturer hologram sticker verifiable on official
                brand portals before you pay.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-2.5">
              <FiClock className="h-6 w-6 text-[#c20117]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#001c5c]">
                45&ndash;120 Min Local Dispatch
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                Operating daily from 10:00 AM to 11:30 PM across {DELHI_LOCATIONS.length} Delhi
                NCR hubs including South Delhi, CP, Dwarka, Rohini, Gurugram, and Noida.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50/60 p-6 space-y-2.5">
              <FiCheckCircle className="h-6 w-6 text-[#c20117]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#001c5c]">
                Discreet Boxes &amp; COD / UPI
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                All orders ship in plain, unmarked boxes with zero external store branding and
                support Cash on Delivery or UPI upon doorstep verification.
              </p>
            </article>
          </div>

          <div className="rounded-2xl border border-[#001c5c]/15 bg-slate-50 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="flex items-center gap-2 text-sm font-bold text-[#001c5c]">
                <FiMapPin className="h-4 w-4 text-[#c20117]" aria-hidden="true" />
                <span>Need live stock or area delivery confirmation?</span>
              </p>
              <p className="text-xs sm:text-sm text-slate-600">
                Explore our 2026 Delhi Price List or message our Delhi NCR dispatch desk.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/vapes"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-bold text-[#001c5c] hover:border-[#001c5c]"
              >
                <span>Browse Catalog</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20want%20to%20order"
                data-whatsapp-link=""
                data-whatsapp-text="Hi Vape Shop Delhi, I want to order"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#c20117] px-5 py-2.5 text-sm font-bold text-white hover:bg-[#001c5c] transition-colors"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
