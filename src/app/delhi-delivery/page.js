import Link from "next/link";
import {
  FiMapPin,
  FiClock,
  FiShield,
  FiTruck,
  FiZap,
  FiChevronRight,
  FiCheckCircle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { DELHI_LOCATIONS } from "@/data/locations";
import DelhiPincodeFinder from "@/components/DelhiPincodeFinder";

export const metadata = {
  alternates: {
    canonical: "/delhi-delivery",
  },
  title: {
    absolute: `Delhi Vape Delivery (${DELHI_LOCATIONS.length} Hubs) | Vape Shop Delhi`,
  },
  description:
    `Same-day 45-120 min vape delivery across ${DELHI_LOCATIONS.length} hubs in South Delhi, CP, Dwarka, Rohini, East Delhi, Gurugram & Noida with COD & UPI.`,
  keywords: [
    "vape delivery delhi",
    "same day vape delivery delhi ncr",
    "vape shop south delhi",
    "vape shop connaught place",
    "vape delivery dwarka",
    "vape delivery gurugram",
    "vape delivery noida",
    "vape shop delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/delhi-delivery",
    siteName: "Vape Shop Delhi",
    title: `Delhi Vape Delivery (${DELHI_LOCATIONS.length} Hubs) | Vape Shop Delhi`,
    description:
      `Fast 45–120 minute discreet vape delivery across ${DELHI_LOCATIONS.length} Delhi NCR hubs with Cash on Delivery and UPI.`,
    images: [
      {
        url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
        width: 1200,
        height: 630,
        alt: "Vape Shop Delhi NCR Express Delivery Hubs",
      },
    ],
  },
};

const NETWORK_PILLARS = [
  {
    id: "fast-dispatch",
    icon: FiClock,
    title: "Fast 45–120 Min Dispatch",
    description:
      "Direct hyperlocal point-to-point courier delivery across central and NCR Delhi zones.",
  },
  {
    id: "genuine-qr",
    icon: FiShield,
    title: "100% Genuine QR",
    description:
      "Every sealed pack carries an official manufacturer scratch code verifiable on brand sites.",
  },
  {
    id: "discreet-packing",
    icon: FiTruck,
    title: "100% Discreet Packing",
    description:
      "Zero outer labels or store mentions. Plain tamper-sealed boxes ideal for homes and offices.",
  },
  {
    id: "live-support",
    icon: FiZap,
    title: "Live Stock Support",
    description:
      "Real-time flavor and device availability confirmed via WhatsApp concierge before dispatch.",
  },
];

const DELIVERY_FAQS = [
  {
    question: "How do I place an express order for my Delhi NCR location?",
    answer:
      "Click any WhatsApp Order button or select your area hub page, share your preferred device, flavor, and Delhi NCR delivery pincode. Our dispatch coordinator confirms live stock and assigns the nearest rider for same-day delivery.",
  },
  {
    question: "What if my specific Delhi NCR pincode is not listed above?",
    answer:
      "We deliver to nearly all pincodes across Delhi, Gurugram, Noida, Faridabad, and Ghaziabad via our express rider network and same-day courier partners. Message us on WhatsApp with your pincode to confirm.",
  },
  {
    question: "Can I pay via Cash on Delivery (COD) or UPI at my doorstep?",
    answer:
      "Yes. Vape Shop Delhi supports both Cash on Delivery and instant UPI payments upon delivery after you inspect the outer seal and age verification.",
  },
  {
    question: "What are your express dispatch hours in Delhi NCR?",
    answer:
      "Our local Delhi NCR dispatch hubs operate all 7 days from 10:00 AM to 11:30 PM for same-day doorstep delivery.",
  },
];

const deliveryFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: DELIVERY_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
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
      name: "Delhi NCR Locations",
      item: "https://www.vapeshopsindelhi.com/delhi-delivery",
    },
  ],
};

export default function DelhiDeliveryPage() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(deliveryFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Page Header & Breadcrumb */}
      <section
        aria-labelledby="delhi-locations-heading"
        className="section-spacing bg-white"
      >
        <div className="site-container space-y-5">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#001c5c] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#c20117]" aria-current="page">
                Delhi NCR Locations
              </li>
            </ol>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-semibold text-[#001c5c]">
            <FiMapPin className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
            <span>
              Local Express Hub Network &bull; {DELHI_LOCATIONS.length} Active Delhi NCR Corridors
            </span>
          </div>

          <div className="max-w-3xl space-y-3">
            <h1
              id="delhi-locations-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
            >
              Delhi NCR Vape Delivery &mdash;{" "}
              <span className="text-[#c20117]">
                {DELHI_LOCATIONS.length} Locations &amp; Express Hubs
              </span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              We operate {DELHI_LOCATIONS.length} dedicated local dispatch hubs across Delhi NCR to
              guarantee fast 45 to 120 minutes doorstep courier delivery. Open
              your neighborhood hub page below to view pincode coverage,
              local dispatch details, and quick WhatsApp ordering.
            </p>
          </div>

          <DelhiPincodeFinder />
        </div>
      </section>

      {/* 36 Delhi NCR Hub Cards */}
      <section
        aria-label="Active Delhi NCR Delivery Hubs"
        className="section-spacing bg-white border-t border-slate-100"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DELHI_LOCATIONS.map((hub) => {
              const waText = encodeURIComponent(
                `Hi Vape Shop Delhi, I want same-day delivery in ${hub.name}`
              );
              const waUrl = `https://wa.me/917404563603?text=${waText}`;

              return (
                <article
                  key={hub.id}
                  id={hub.id}
                  className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#001c5c]/30 hover:shadow-md"
                >
                  <div className="space-y-3.5">
                    {/* Title & Time Pill */}
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-lg font-extrabold tracking-tight text-[#001c5c] leading-snug">
                        <Link
                          href={`/delhi-delivery/${hub.slug}`}
                          className="hover:text-[#c20117] transition-colors"
                        >
                          {hub.name}
                        </Link>
                      </h2>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#c20117]/10 px-2.5 py-1 text-[11px] font-bold text-[#c20117]">
                        <FiClock className="h-3 w-3" aria-hidden="true" />
                        <span>{hub.time}</span>
                      </span>
                    </div>

                    {/* Hub Sub-location */}
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-[#001c5c]/80">
                      <FiMapPin
                        className="h-3.5 w-3.5 shrink-0 text-[#c20117]"
                        aria-hidden="true"
                      />
                      <span>{hub.hub}</span>
                    </p>

                    {/* Description */}
                    <p className="text-sm leading-relaxed text-slate-600">
                      {hub.description}
                    </p>

                    {/* Pincodes */}
                    <div className="space-y-1.5 pt-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Pincodes Covered:
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {hub.pincodes.map((pin) => (
                          <span
                            key={pin}
                            className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-semibold text-[#001c5c]"
                          >
                            {pin}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Key Areas */}
                    <div className="space-y-1">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                        Key Areas:
                      </p>
                      <p className="text-xs leading-relaxed text-slate-600">
                        {hub.areas}
                      </p>
                    </div>
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-slate-100">
                    <Link
                      href={`/delhi-delivery/${hub.slug}`}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#001c5c] hover:border-[#001c5c] hover:bg-slate-50 transition-colors"
                    >
                      <span>Explore Hub</span>
                      <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <a
                      href={waUrl}
                      data-whatsapp-link=""
                      data-whatsapp-text={`Hi Vape Shop Delhi, I want same-day delivery in ${hub.name}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order on WhatsApp for ${hub.name}`}
                      className="flex h-10 w-11 shrink-0 items-center justify-center rounded-xl bg-[#c20117] text-white hover:bg-[#001c5c] transition-colors"
                    >
                      <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Delhi Chooses Our Express Delivery Network */}
      <section
        aria-labelledby="network-heading"
        className="section-spacing bg-white border-t border-slate-100"
      >
        <div className="site-container">
          <div className="rounded-2xl border border-[#001c5c]/15 bg-slate-50/70 p-6 sm:p-10 space-y-8">
            <h2
              id="network-heading"
              className="text-center text-2xl sm:text-3xl font-extrabold tracking-tight text-[#001c5c]"
            >
              Why Delhi Chooses Our{" "}
              <span className="text-[#c20117]">Express Delivery Network</span>
            </h2>

            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {NETWORK_PILLARS.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <article className="h-full rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-3">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#c20117] text-white">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-bold text-[#001c5c]">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Delhi NCR Pincode & Metro Station Coverage Directory */}
      <section
        aria-labelledby="pincode-directory-heading"
        className="section-spacing bg-white border-t border-slate-100"
      >
        <div className="site-container space-y-6">
          <div className="max-w-3xl space-y-2">
            <h2
              id="pincode-directory-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#001c5c]"
            >
              Delhi NCR Pincode &amp;{" "}
              <span className="text-[#c20117]">Metro Corridor Coverage</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Find your exact Delhi NCR pincode or nearest Metro landmark below to open
              your local Vape Shop Delhi dispatch hub.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
            <table className="w-full min-w-[640px] text-left text-xs sm:text-sm">
              <thead className="bg-slate-50 border-b border-slate-200 text-[#001c5c]">
                <tr>
                  <th className="px-4 py-3 font-extrabold">Area / Hub</th>
                  <th className="px-4 py-3 font-extrabold">Active Pincodes</th>
                  <th className="px-4 py-3 font-extrabold">Key Landmarks &amp; Metro</th>
                  <th className="px-4 py-3 font-extrabold">ETA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {DELHI_LOCATIONS.map((loc) => (
                  <tr key={loc.slug} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3 font-bold text-[#001c5c]">
                      <Link
                        href={`/delhi-delivery/${loc.slug}`}
                        className="hover:text-[#c20117] underline decoration-[#c20117]/30"
                      >
                        Vape Shop {loc.shortName}
                      </Link>
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-700">
                      {loc.pincodes.join(", ")}
                    </td>
                    <td className="px-4 py-3 text-slate-600">{loc.landmarks}</td>
                    <td className="px-4 py-3 font-semibold text-[#c20117] whitespace-nowrap">
                      {loc.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Delhi Delivery FAQ */}
      <section
        aria-labelledby="delivery-faq-heading"
        className="section-spacing bg-white border-t border-slate-100"
      >
        <div className="site-container">
          <div className="mx-auto max-w-4xl space-y-8">
            <div className="text-center space-y-2.5">
              <h2
                id="delivery-faq-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#001c5c]"
              >
                Frequently Asked Questions About{" "}
                <span className="text-[#c20117]">Delhi Vape Delivery</span>
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Clear, straightforward answers for Delhi, Gurugram, and Noida
                customers.
              </p>
            </div>

            <div className="space-y-4">
              {DELIVERY_FAQS.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs space-y-2"
                >
                  <h3 className="flex items-start gap-2.5 text-sm sm:text-base font-bold text-[#001c5c]">
                    <FiCheckCircle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#c20117]"
                      aria-hidden="true"
                    />
                    <span>{faq.question}</span>
                  </h3>
                  <p className="pl-6.5 text-xs sm:text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
