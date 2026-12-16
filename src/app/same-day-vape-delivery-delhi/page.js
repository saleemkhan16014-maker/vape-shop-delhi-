import Link from "next/link";
import { FiClock, FiShield, FiTruck, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import DelhiPincodeFinder from "@/components/DelhiPincodeFinder";
import { DELHI_LOCATIONS } from "@/data/locations";

export const metadata = {
  alternates: {
    canonical: "/same-day-vape-delivery-delhi",
  },
  title: {
    absolute: "Same-Day Vape Delivery in Delhi (2-Hr) | Vape Shop Delhi",
  },
  description:
    "Get 45-120 min same-day vape delivery across Delhi, South Delhi, CP, Dwarka, Rohini, Gurugram & Noida. 100% QR-verified stock with discreet boxes & COD.",
  keywords: [
    "same day vape delivery delhi",
    "2 hour vape delivery delhi",
    "instant vape delivery delhi ncr",
    "vape shop delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/same-day-vape-delivery-delhi",
    siteName: "Vape Shop Delhi",
    title: "Same-Day Vape Delivery in Delhi (2-Hr) | Vape Shop Delhi",
    description:
      "Get 45-120 min same-day vape delivery across Delhi, South Delhi, CP, Dwarka, Rohini, Gurugram & Noida with COD & UPI.",
    images: [
      {
        url: "/banner/vape-shop-delhi-same-day-delivery-banner.webp",
        width: 1200,
        height: 630,
        alt: "Same-Day Vape Delivery in Delhi NCR - Vape Shop Delhi",
      },
    ],
  },
};

export default function SameDayVapeDeliveryPage() {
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
        name: "Same-Day Vape Delivery Delhi",
        item: "https://www.vapeshopsindelhi.com/same-day-vape-delivery-delhi",
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section aria-labelledby="same-day-heading" className="section-spacing bg-white">
        <div className="site-container space-y-8">
          <div className="space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#001c5c]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-[#c20117]" aria-current="page">
                  Same-Day Vape Delivery Delhi
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiClock className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>{DELHI_LOCATIONS.length} Active Delhi NCR Rider Hubs &bull; 10 AM &ndash; 11:30 PM</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="same-day-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                Same-Day Vape Delivery in{" "}
                <span className="text-[#c20117]">Delhi NCR (45&ndash;120 Min)</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Order authentic ELFBAR, IGET, Lost Mary, IQOS ILUMA, and Uwell Caliburn devices
                from <strong className="text-[#001c5c]">Vape Shop Delhi</strong> with
                hyperlocal rider dispatch across {DELHI_LOCATIONS.length} Delhi NCR zones,
                unmarked discreet packaging, and Cash on Delivery / UPI.
              </p>
            </div>
          </div>

          <DelhiPincodeFinder />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-2">
              <FiClock className="h-5 w-5 text-[#c20117]" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-[#001c5c]">45&ndash;120 Min Express</h2>
              <p className="text-sm text-slate-600">
                Dispatched directly from South Delhi, Central Delhi, West Delhi, East Delhi,
                North Delhi, Gurugram, and Noida hubs.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-2">
              <FiShield className="h-5 w-5 text-[#c20117]" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-[#001c5c]">Scan QR Before Paying</h2>
              <p className="text-sm text-slate-600">
                Inspect intact factory shrink-wrap and official brand scratch-QR code at your
                doorstep before completing COD or UPI payment.
              </p>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-2">
              <FiTruck className="h-5 w-5 text-[#c20117]" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-[#001c5c]">100% Plain Boxes</h2>
              <p className="text-sm text-slate-600">
                Zero external branding or product labels—safe for apartments, corporate offices,
                and hotel receptions.
              </p>
            </article>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/vapes"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-bold text-[#001c5c] hover:border-[#001c5c]"
            >
              <span>Browse All Vapes</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20want%20same-day%20delivery"
              data-whatsapp-link=""
              data-whatsapp-text="Hi Vape Shop Delhi, I want same-day delivery"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#c20117] px-6 py-3 text-sm font-bold text-white hover:bg-[#001c5c] transition-colors"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>Book Express Delivery on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
