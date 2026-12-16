import Link from "next/link";
import { FiMapPin, FiClock, FiPhone, FiShield } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { DELHI_LOCATIONS } from "@/data/locations";

export const metadata = {
  alternates: {
    canonical: "/contact",
  },
  title: {
    absolute: "Contact Vape Shop Delhi | 2-Hr WhatsApp Support",
  },
  description:
    "Contact Vape Shop Delhi for live stock checks, QR verification support, and 45-120 min same-day vape delivery across Delhi, Gurugram, Noida & NCR.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/contact",
    siteName: "Vape Shop Delhi",
    title: "Contact Vape Shop Delhi | 2-Hr WhatsApp Support",
    description:
      "Reach Vape Shop Delhi dispatch desk on WhatsApp (+91 74045 63603) from 10:00 AM to 11:30 PM daily for Delhi NCR delivery.",
    images: [
      {
        url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
        width: 1200,
        height: 630,
        alt: "Contact Vape Shop Delhi Dispatch Support",
      },
    ],
  },
};

export default function ContactPage() {
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Vape Shop Delhi",
    url: "https://www.vapeshopsindelhi.com/contact",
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
        name: "Contact",
        item: "https://www.vapeshopsindelhi.com/contact",
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section aria-labelledby="contact-heading" className="section-spacing bg-white">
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
                  Contact Us
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>Open All 7 Days &bull; 10:00 AM &ndash; 11:30 PM</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="contact-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                Contact <span className="text-[#c20117]">Vape Shop Delhi</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Message our Delhi NCR dispatch desk directly on WhatsApp for instant flavor
                availability, QR verification help, or 45&ndash;120 minute doorstep rider
                dispatch across {DELHI_LOCATIONS.length} local zones.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-3">
              <FaWhatsapp className="h-6 w-6 text-[#25D366]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#001c5c]">WhatsApp Dispatch Desk</h2>
              <p className="text-sm text-slate-600">
                Fastest way to confirm live stock, share your Delhi NCR pincode, and book
                same-day COD/UPI delivery.
              </p>
              <a
                href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20need%20help%20with%20an%20order"
                data-whatsapp-link=""
                data-whatsapp-text="Hi Vape Shop Delhi, I need help with an order"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#c20117] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#001c5c] transition-colors"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>+91 74045 63603</span>
              </a>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-3">
              <FiClock className="h-6 w-6 text-[#c20117]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#001c5c]">Support &amp; Dispatch Hours</h2>
              <p className="text-sm text-slate-600">
                <strong>Monday &ndash; Sunday:</strong> 10:00 AM to 11:30 PM IST
              </p>
              <p className="text-xs text-slate-500">
                Same-day express orders confirmed before 11:00 PM are dispatched the exact same
                evening across Delhi NCR.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-3">
              <FiMapPin className="h-6 w-6 text-[#c20117]" aria-hidden="true" />
              <h2 className="text-lg font-extrabold text-[#001c5c]">Service Coverage</h2>
              <p className="text-sm text-slate-600">
                New Delhi, South Delhi, Central Delhi, West Delhi, East Delhi, North Delhi,
                Gurugram, Noida, Greater Noida, Faridabad &amp; Ghaziabad.
              </p>
              <Link
                href="/delhi-delivery"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#c20117] hover:underline"
              >
                <FiPhone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View All {DELHI_LOCATIONS.length} Hubs &rarr;</span>
              </Link>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
