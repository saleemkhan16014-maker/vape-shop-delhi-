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

export const metadata = {
  alternates: {
    canonical: "/delhi-delivery",
  },
  title: "Delhi Delivery — Store Locations & 2-Hr Express Hubs",
  description:
    "Same-day 45 to 120 minute vape delivery across 12 active hubs in Delhi NCR including South Delhi, Connaught Place, Dwarka, Gurugram, Noida, and Rohini.",
  keywords: [
    "vape delivery delhi",
    "same day vape delivery delhi ncr",
    "vape shop south delhi",
    "vape shop connaught place",
    "vape delivery dwarka",
    "vape delivery gurugram",
    "vape delivery noida",
  ],
};

const DELHI_HUBS = [
  {
    id: "south-delhi",
    name: "South Delhi (Hauz Khas & Saket)",
    time: "45–75 Minutes",
    hub: "Hauz Khas & SDA Market Express Hub",
    description:
      "Looking for an authentic vape shop in South Delhi? Vape Shop Delhi delivers factory-sealed disposables, pod kits, and nic salts within 45 to 75 minutes.",
    pincodes: ["110016", "110017"],
    areas: "Hauz Khas, Saket, Malviya Nagar, Green Park, SDA Market",
  },
  {
    id: "connaught-place",
    name: "Connaught Place & Central Delhi",
    time: "45–75 Minutes",
    hub: "Connaught Place Outer Circle Dispatch Line",
    description:
      "Central Delhi's premier express vape delivery hub. Order fresh Elfbar, Lost Mary, or Uwell Caliburn kits with discreet same-day courier dispatch.",
    pincodes: ["110001", "110005"],
    areas: "Connaught Place, Janpath, Mandi House, Karol Bagh, Patel Nagar",
  },
  {
    id: "greater-kailash",
    name: "Greater Kailash & Defence Colony",
    time: "45–75 Minutes",
    hub: "GK-1 M Block & Lajpat Nagar Hub",
    description:
      "Serving GK-1, GK-2, Defence Colony, and Lajpat Nagar with QR-verified vapes, replacement coils, and instant WhatsApp support.",
    pincodes: ["110048", "110024"],
    areas: "GK-1, GK-2, Defence Colony, Lajpat Nagar, South Extension",
  },
  {
    id: "vasant-vihar",
    name: "Vasant Vihar & Chanakyapuri",
    time: "45–90 Minutes",
    hub: "Vasant Vihar & Priya Market Courier Hub",
    description:
      "Swift, discreet doorstep delivery across Vasant Vihar, Vasant Kunj, and Chanakyapuri with Cash on Delivery and instant UPI options.",
    pincodes: ["110057", "110021"],
    areas: "Vasant Vihar, Vasant Kunj, Chanakyapuri, Moti Bagh, RK Puram",
  },
  {
    id: "dwarka",
    name: "Dwarka & Sub-City",
    time: "60–90 Minutes",
    hub: "Dwarka Sector 12 Express Dispatch Line",
    description:
      "Skip 24-hour shipping waits in Dwarka. Our West Delhi hub dispatches original disposables and pod systems directly to all Dwarka sectors.",
    pincodes: ["110075", "110078"],
    areas: "Dwarka Sector 6, Sector 10, Sector 12, Sector 21, Janakpuri",
  },
  {
    id: "rajouri-garden",
    name: "Rajouri Garden & Punjabi Bagh",
    time: "60–90 Minutes",
    hub: "Rajouri Garden Main Market Hub",
    description:
      "In Rajouri Garden and Punjabi Bagh, we deliver genuine nic salts, high-puff disposables, and refillable pod kits with zero compromise on authenticity.",
    pincodes: ["110027", "110026"],
    areas: "Rajouri Garden, Punjabi Bagh, Tagore Garden, Paschim Vihar, Subhash Nagar",
  },
  {
    id: "gurugram",
    name: "Gurugram & DLF Cyber City",
    time: "45–90 Minutes",
    hub: "DLF Cyber City & MG Road Express Hub",
    description:
      "Working in Cyber City or living on Golf Course Road? Get reliable same-day discreet delivery directly to office towers and residential societies.",
    pincodes: ["122002", "122009"],
    areas: "DLF Cyber City, Phase 1–5, MG Road, Golf Course Road, Sohna Road",
  },
  {
    id: "noida",
    name: "Noida (Sector 18 & Expressway)",
    time: "60–90 Minutes",
    hub: "Noida Sector 18 & Sector 62 Dispatch Hub",
    description:
      "Vape Shop Delhi offers fast, discreet same-day delivery across Noida Sector 18, Sector 62, Film City, and Noida Expressway corridors.",
    pincodes: ["201301", "201304"],
    areas: "Sector 18, Sector 62, Sector 15, Film City, Noida Expressway",
  },
  {
    id: "rohini",
    name: "Rohini & Pitampura",
    time: "60–120 Minutes",
    hub: "Rohini Sector 7 & NSP Express Line",
    description:
      "North-West Delhi's trusted courier line for sealed Elfbar, IGET, Nasty, and Geekvape stock with tamper-evident discreet packaging.",
    pincodes: ["110085", "110034"],
    areas: "Rohini Sector 7, Sector 13, Pitampura, Netaji Subhash Place, Shalimar Bagh",
  },
  {
    id: "mayur-vihar",
    name: "Mayur Vihar & Preet Vihar",
    time: "60–90 Minutes",
    hub: "Mayur Vihar Phase 1 & East Delhi Hub",
    description:
      "Fast doorstep delivery across East Delhi residential pockets with live WhatsApp rider tracking and scratch-QR authenticity guarantee.",
    pincodes: ["110091", "110092"],
    areas: "Mayur Vihar Phase 1–3, Preet Vihar, Laxmi Nagar, Patparganj, Karkardooma",
  },
  {
    id: "civil-lines",
    name: "Civil Lines & North Campus",
    time: "60–90 Minutes",
    hub: "Civil Lines & Model Town Courier Hub",
    description:
      "Serving adult vapers (21+) in Civil Lines, Model Town, and Kamla Nagar with fresh imported nicotine salts and pod hardware.",
    pincodes: ["110054", "110007"],
    areas: "Civil Lines, Kamla Nagar, Mukherjee Nagar, Model Town, GTB Nagar",
  },
  {
    id: "indirapuram",
    name: "Indirapuram & Vaishali NCR",
    time: "60–120 Minutes",
    hub: "Indirapuram Habitat Centre Dispatch Line",
    description:
      "Same-day evening and afternoon dispatch across Indirapuram, Vaishali, and Kaushambi with Cash on Delivery and instant UPI checkout.",
    pincodes: ["201014", "201010"],
    areas: "Indirapuram, Vaishali, Kaushambi, Vasundhara, Crossings Republik",
  },
];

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
      "Click any WhatsApp Order button, share your preferred device, flavor, and Delhi NCR delivery pincode. Our dispatch coordinator confirms live stock and assigns the nearest rider for same-day delivery.",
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

export default function DelhiDeliveryPage() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(deliveryFaqSchema) }}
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
              Local Express Hub Network &bull; 12 Active Delhi NCR Corridors
            </span>
          </div>

          <div className="max-w-3xl space-y-3">
            <h1
              id="delhi-locations-heading"
              className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
            >
              Vape Shop Delhi &mdash;{" "}
              <span className="text-[#c20117]">
                Store Locations &amp; Express Hubs
              </span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              We operate dedicated local dispatch hubs across Delhi NCR to
              guarantee fast 45 to 120 minutes doorstep courier delivery. Select
              your neighborhood below to view pincode coverage, estimated
              dispatch times, and quick WhatsApp ordering.
            </p>
          </div>
        </div>
      </section>

      {/* 12 Delhi NCR Hub Cards */}
      <section
        aria-label="Active Delhi NCR Delivery Hubs"
        className="section-spacing bg-white border-t border-slate-100"
      >
        <div className="site-container">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DELHI_HUBS.map((hub) => {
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
                        {hub.name}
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
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#001c5c] hover:border-[#001c5c] hover:bg-slate-50 transition-colors"
                    >
                      <span>Order in Hub</span>
                      <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <a
                      href={waUrl}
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
