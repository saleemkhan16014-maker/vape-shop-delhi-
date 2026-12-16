import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiMapPin,
  FiClock,
  FiShield,
  FiTruck,
  FiCheckCircle,
  FiArrowRight,
  FiArrowLeft,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import {
  DELHI_LOCATIONS,
  getLocationBySlug,
  getLocationRegion,
} from "@/data/locations";
import { CATALOG_ITEMS } from "@/data/catalog";
import { COLLECTIONS } from "@/data/collections";
import { BRANDS } from "@/data/brands";

const REGION_LABEL = {
  DL: "Delhi NCT",
  HR: "Haryana NCR",
  UP: "Uttar Pradesh NCR",
};

export function generateStaticParams() {
  return DELHI_LOCATIONS.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    return { title: "Location Not Found" };
  }

  return {
    alternates: {
      canonical: `/delhi-delivery/${location.slug}`,
    },
    title: {
      absolute: location.seoTitle,
    },
    description: location.seoDescription,
    keywords: location.keywords,
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `https://www.vapeshopsindelhi.com/delhi-delivery/${location.slug}`,
      siteName: "Vape Shop Delhi",
      title: location.seoTitle,
      description: location.seoDescription,
      images: [
        {
          url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
          width: 1200,
          height: 630,
          alt: `Vape Shop in ${location.shortName} - Express Delivery by Vape Shop Delhi`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: location.seoTitle,
      description: location.seoDescription,
      images: ["/banner/vape-shop-delhi-original-vapes-banner.webp"],
    },
  };
}

function getLocationFeaturedProducts(slug) {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) % CATALOG_ITEMS.length;
  }
  const rotated = [
    ...CATALOG_ITEMS.slice(hash),
    ...CATALOG_ITEMS.slice(0, hash),
  ];
  return rotated.slice(0, 8);
}

export default async function LocationDetailPage({ params }) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

  const addressRegion = getLocationRegion(location.slug);
  const regionLabel = REGION_LABEL[addressRegion] || "Delhi NCR";
  const featuredProducts = getLocationFeaturedProducts(location.slug);
  const nearbyLocations = (location.nearbySlugs || [])
    .map((s) => getLocationBySlug(s))
    .filter(Boolean);

  const localFaqs = [
    {
      question: `How fast is vape delivery in ${location.shortName}?`,
      answer: `Vape Shop Delhi dispatches orders from our ${location.hub} with an estimated delivery window of ${location.time} across ${location.areas} (pincodes ${location.pincodes.join(", ")}).`,
    },
    {
      question: `Which landmarks and pincodes do you cover in ${location.shortName}?`,
      answer: `Our express riders actively cover ${location.pincodes.join(", ")} and surrounding blocks near ${location.landmarks}. Message us on WhatsApp to confirm any nearby sector or lane.`,
    },
    {
      question: `Can I verify the QR code before paying in ${location.shortName}?`,
      answer: `Yes. Every ELFBAR, IGET, Lost Mary, IQOS, and Uwell device delivered to ${location.shortName} includes an official scratch-QR seal and arrives in plain, unbranded packaging with Cash on Delivery and UPI options.`,
    },
    {
      question: `What are the delivery hours for Vape Shop ${location.shortName}?`,
      answer: `Same-day express dispatch from ${location.hub} runs daily from 10:00 AM to 11:30 PM, including Sundays and holidays.`,
    },
  ];

  const locationSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Vape Shop in ${location.shortName} — Vape Shop Delhi Express Delivery`,
    serviceType: "Same-Day Vape & Pod Delivery",
    provider: {
      "@type": "Store",
      "@id": "https://www.vapeshopsindelhi.com/#store",
      name: "Vape Shop Delhi",
      url: "https://www.vapeshopsindelhi.com/",
      telephone: "+91-74045-63603",
    },
    areaServed: {
      "@type": "Place",
      name: location.name,
      address: {
        "@type": "PostalAddress",
        addressLocality: location.shortName,
        addressRegion,
        postalCode: location.pincodes[0],
        addressCountry: "IN",
      },
    },
    description: location.seoDescription,
    url: `https://www.vapeshopsindelhi.com/delhi-delivery/${location.slug}`,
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
      {
        "@type": "ListItem",
        position: 3,
        name: location.shortName,
        item: `https://www.vapeshopsindelhi.com/delhi-delivery/${location.slug}`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: localFaqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const waUrl = `https://wa.me/917404563603?text=${encodeURIComponent(
    `Hi Vape Shop Delhi, I want same-day delivery in ${location.name}`
  )}`;

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Header & Local Intro */}
      <section
        aria-labelledby="location-heading"
        className="section-spacing bg-white border-b border-slate-100"
      >
        <div className="site-container space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#001c5c] transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/delhi-delivery"
                  className="hover:text-[#001c5c] transition-colors"
                >
                  Delhi NCR Locations
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#c20117]" aria-current="page">
                {location.shortName}
              </li>
            </ol>
          </nav>

          <Link
            href="/delhi-delivery"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#001c5c] hover:text-[#c20117] transition-colors"
          >
            <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All {DELHI_LOCATIONS.length} Delhi NCR Delivery Hubs</span>
          </Link>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
                <FiClock className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
                <span>Express Dispatch: {location.time}</span>
              </div>

              <h1
                id="location-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                Vape Shop in{" "}
                <span className="text-[#c20117]">{location.shortName}</span>{" "}
                &mdash; Same-Day Delivery
              </h1>

              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {location.description} {location.localGuide}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={waUrl}
                  data-whatsapp-link=""
                  data-whatsapp-text={`Hi Vape Shop Delhi, I want same-day delivery in ${location.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c20117] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#001c5c] transition-colors"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  <span>Order in {location.shortName}</span>
                </a>
                <Link
                  href="/vapes"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#001c5c] hover:border-[#001c5c] transition-colors"
                >
                  <span>Browse All Vapes</span>
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <aside
              aria-label={`${location.shortName} dispatch details`}
              className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-4"
            >
              <h2 className="text-lg font-extrabold text-[#001c5c]">
                {location.shortName} Hub Coverage
              </h2>
              <dl className="space-y-3 text-xs sm:text-sm">
                <div>
                  <dt className="font-bold uppercase tracking-wider text-slate-400 text-[11px]">
                    Dispatch Hub
                  </dt>
                  <dd className="mt-0.5 flex items-center gap-1.5 font-semibold text-[#001c5c]">
                    <FiMapPin className="h-4 w-4 shrink-0 text-[#c20117]" aria-hidden="true" />
                    <span>{location.hub}</span>
                  </dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-wider text-slate-400 text-[11px]">
                    Neighborhoods Covered
                  </dt>
                  <dd className="mt-0.5 text-slate-600">{location.areas}</dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-wider text-slate-400 text-[11px]">
                    Key Landmarks &amp; Metro Access
                  </dt>
                  <dd className="mt-0.5 text-slate-600">{location.landmarks}</dd>
                </div>
                <div>
                  <dt className="font-bold uppercase tracking-wider text-slate-400 text-[11px]">
                    Active Pincodes
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-2">
                    {location.pincodes.map((pin) => (
                      <span
                        key={pin}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#001c5c]"
                      >
                        {pin}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-4 text-xs font-semibold text-[#001c5c]">
                <div className="flex items-center gap-1.5">
                  <FiShield className="h-4 w-4 text-[#c20117]" aria-hidden="true" />
                  <span>100% QR Verified</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <FiTruck className="h-4 w-4 text-[#c20117]" aria-hidden="true" />
                  <span>Discreet COD &amp; UPI</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Trending Stock Available in Location */}
      <section
        aria-labelledby="location-products-heading"
        className="section-spacing bg-white border-b border-slate-100"
      >
        <div className="site-container space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2
                id="location-products-heading"
                className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#001c5c]"
              >
                In-Stock Vapes Ready for{" "}
                <span className="text-[#c20117]">{location.shortName}</span>
              </h2>
              <p className="text-sm text-slate-600">
                Ready for {location.time} dispatch from {location.hub}.
              </p>
            </div>
            <Link
              href="/vapes"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#001c5c] hover:text-[#c20117] transition-colors"
            >
              <span>View All {CATALOG_ITEMS.length} Devices</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {featuredProducts.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="group rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs hover:border-[#001c5c]/30 hover:shadow-md transition-all"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={item.image}
                    alt={`${item.name} available in ${location.shortName} at Vape Shop Delhi`}
                    fill
                    sizes="(max-width: 640px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 space-y-1">
                  <p className="text-[11px] font-bold uppercase text-[#c20117]">
                    {item.brand} &bull; {item.category}
                  </p>
                  <h3 className="line-clamp-2 text-xs sm:text-sm font-bold text-[#001c5c]">
                    {item.name}
                  </h3>
                  <p className="text-sm font-extrabold text-[#001c5c]">
                    ₹{item.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Local Guide & Area Coverage Details */}
      <section
        aria-labelledby="local-guide-heading"
        className="section-spacing bg-slate-50/70 border-b border-slate-100"
      >
        <div className="site-container space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
            <h2
              id="local-guide-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#001c5c]"
            >
              Online Vape Delivery in{" "}
              <span className="text-[#c20117]">{location.shortName}</span> ({regionLabel}) by{" "}
              <Link href="/" className="underline decoration-[#c20117]/40 hover:text-[#c20117]">
                Vape Shop Delhi
              </Link>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Searching for a reliable <strong>vape shop in {location.shortName}</strong> or{" "}
              <strong>vape shop Delhi</strong> with same-day dispatch? Our{" "}
              <strong>{location.hub}</strong> covers {location.areas} across pincodes{" "}
              {location.pincodes.join(", ")} near {location.landmarks}. Every order is delivered
              in {location.time} with plain, unbranded packaging, Cash on Delivery, and UPI
              after you verify the official manufacturer scratch-QR code.
            </p>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3 pt-1">
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-[#001c5c]">
                  1. WhatsApp Stock Check
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Share your {location.shortName} pincode ({location.pincodes[0]}) and device preference on WhatsApp for instant rider confirmation from {location.hub}.
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-[#001c5c]">
                  2. Plain Discreet Dispatch
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Your order ships near {location.landmarks} in {location.time} inside an unmarked tamper-sealed box with zero external store branding.
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-[#001c5c]">
                  3. Scan QR &amp; Pay COD / UPI
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Verify the un-scratched manufacturer hologram on delivery in {location.shortName} and pay via Cash on Delivery or UPI (21+ adults only).
                </p>
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Categories &amp; Brands Dispatched to {location.shortName}
              </p>
              <div className="flex flex-wrap gap-2">
                {COLLECTIONS.map((col) => (
                  <Link
                    key={col.slug}
                    href={`/collections/${col.slug}`}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-[#001c5c] hover:border-[#c20117] hover:text-[#c20117] transition-colors"
                  >
                    {col.categoryName} in {location.shortName}
                  </Link>
                ))}
                {BRANDS.slice(0, 6).map((b) => (
                  <Link
                    key={b.slug}
                    href={`/brands/${b.slug}`}
                    className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#001c5c] hover:text-[#001c5c] transition-colors"
                  >
                    {b.brandName} {location.shortName}
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-semibold text-[#001c5c] pt-1 border-t border-slate-100">
              <Link href="/vape-price-list-delhi" className="underline decoration-[#c20117]/40 hover:text-[#c20117]">
                2026 Delhi Vape Price List
              </Link>
              <span aria-hidden="true">&bull;</span>
              <Link href="/qr-verification-guide" className="underline decoration-[#c20117]/40 hover:text-[#c20117]">
                QR Authenticity Verification Guide
              </Link>
              <span aria-hidden="true">&bull;</span>
              <Link href="/delhi-delivery" className="underline decoration-[#c20117]/40 hover:text-[#c20117]">
                All {DELHI_LOCATIONS.length} Delhi NCR Hubs
              </Link>
              <span aria-hidden="true">&bull;</span>
              <Link href="/about" className="underline decoration-[#c20117]/40 hover:text-[#c20117]">
                About Vape Shop Delhi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Local FAQs */}
      <section
        aria-labelledby="location-faq-heading"
        className="section-spacing bg-white border-b border-slate-100"
      >
        <div className="site-container">
          <div className="mx-auto max-w-4xl space-y-6">
            <h2
              id="location-faq-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#001c5c]"
            >
              {location.shortName} Delivery{" "}
              <span className="text-[#c20117]">FAQs</span>
            </h2>
            <div className="space-y-4">
              {localFaqs.map((faq) => (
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

      {/* Nearby Delhi NCR Hubs */}
      {nearbyLocations.length > 0 && (
        <section
          aria-labelledby="nearby-hubs-heading"
          className="section-spacing bg-slate-50/70"
        >
          <div className="site-container space-y-5">
            <h2
              id="nearby-hubs-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#001c5c]"
            >
              Nearby Delhi NCR Express Hubs
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {nearbyLocations.map((near) => (
                <Link
                  key={near.slug}
                  href={`/delhi-delivery/${near.slug}`}
                  className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs hover:border-[#001c5c]/40 hover:shadow-sm transition-all space-y-1.5"
                >
                  <p className="text-sm font-bold text-[#001c5c]">{near.name}</p>
                  <p className="text-xs font-semibold text-[#c20117]">
                    {near.time}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {near.areas}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
