import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  FiCheckCircle,
  FiShield,
  FiClock,
  FiTruck,
  FiZap,
  FiArrowRight,
} from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { CATALOG_ITEMS } from "@/data/catalog";
import { BRANDS } from "@/data/brands";
import { getCollectionSlugByCategory } from "@/data/collections";
import { DELHI_LOCATIONS } from "@/data/locations";
import VapeDetailClient from "@/components/VapeDetailClient";

export function generateStaticParams() {
  return CATALOG_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = CATALOG_ITEMS.find((p) => p.slug === slug);
  if (!item) return { title: "Device Not Found" };
  const priceTag = `₹${item.price.toLocaleString("en-IN")}`;
  const fullCandidate = `${item.name} Price in Delhi | Vape Shop Delhi`;
  const shortName =
    item.name.length > 34
      ? item.name.replace(/\s*\([^)]*\)/g, "").slice(0, 32).trim()
      : item.name;
  const pageTitle =
    fullCandidate.length <= 60
      ? fullCandidate
      : `${shortName} Delhi (${priceTag}) | Vape Shop Delhi`.slice(0, 60).trim();
  const pageDesc = `Buy original ${item.name} in Delhi NCR for ${priceTag} (${item.discount}). ${item.spec} with 45-120 min discreet delivery, QR check & COD.`;
  const cleanDesc =
    pageDesc.length <= 158
      ? pageDesc
      : `Buy original ${shortName} in Delhi for ${priceTag} (${item.discount}). QR-verified stock with 45-120 min same-day Delhi NCR delivery & COD.`;
  const imageUrl = `https://www.vapeshopsindelhi.com${encodeURI(item.image)}`;

  return {
    alternates: {
      canonical: `/vapes/${item.slug}`,
    },
    title: {
      absolute: pageTitle,
    },
    description: cleanDesc,
    keywords: [
      `${item.name} delhi`,
      `${item.brand} vape delhi`,
      `buy ${item.brand.toLowerCase()} in delhi`,
      "vape shop delhi",
      "same day vape delivery delhi",
    ],
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `https://www.vapeshopsindelhi.com/vapes/${item.slug}`,
      siteName: "Vape Shop Delhi",
      title: pageTitle,
      description: cleanDesc,
      images: [
        {
          url: imageUrl,
          width: 800,
          height: 800,
          alt: item.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: cleanDesc,
      images: [imageUrl],
    },
  };
}

export default async function VapeDetailPage({ params }) {
  const { slug } = await params;
  const item = CATALOG_ITEMS.find((p) => p.slug === slug);

  if (!item) {
    notFound();
  }

  const savings = item.mrp - item.price;
  const sameCategoryOrBrand = CATALOG_ITEMS.filter(
    (p) =>
      p.slug !== item.slug &&
      (p.category === item.category ||
        p.brand.toLowerCase() === item.brand.toLowerCase())
  );
  const otherItems = CATALOG_ITEMS.filter(
    (p) =>
      p.slug !== item.slug &&
      !sameCategoryOrBrand.some((rel) => rel.slug === p.slug)
  );
  const relatedItems = [...sameCategoryOrBrand, ...otherItems].slice(0, 4);

  const itemSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    sku: item.id,
    mpn: item.id,
    category: item.category,
    image: [`https://www.vapeshopsindelhi.com${encodeURI(item.image)}`],
    description: item.description,
    brand: {
      "@type": "Brand",
      name: item.brand,
    },
    offers: {
      "@type": "Offer",
      url: `https://www.vapeshopsindelhi.com/vapes/${item.slug}`,
      priceCurrency: "INR",
      price: item.price,
      validFrom: "2026-01-01",
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Store",
        "@id": "https://www.vapeshopsindelhi.com/#store",
        name: "Vape Shop Delhi",
      },
      shippingDetails: {
        "@type": "OfferShippingDetails",
        shippingRate: {
          "@type": "MonetaryAmount",
          value: 0,
          currency: "INR",
        },
        shippingDestination: {
          "@type": "DefinedRegion",
          addressCountry: "IN",
        },
        deliveryTime: {
          "@type": "ShippingDeliveryTime",
          handlingTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
          transitTime: {
            "@type": "QuantitativeValue",
            minValue: 0,
            maxValue: 1,
            unitCode: "DAY",
          },
        },
      },
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "IN",
        returnPolicyCategory:
          "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: 7,
        returnMethod: "https://schema.org/ReturnByMail",
        returnFees: "https://schema.org/FreeReturn",
      },
    },
  };

  const matchedBrand = BRANDS.find(
    (b) => b.brandName.toLowerCase() === item.brand.toLowerCase()
  );
  const collectionSlug = getCollectionSlugByCategory(item.category);
  const brandHref = matchedBrand
    ? `/brands/${matchedBrand.slug}`
    : `/collections/${collectionSlug}`;
  const topDeliveryHubs = DELHI_LOCATIONS.slice(0, 8);

  const productFaqs = [
    {
      question: `What is the price of ${item.name} in Delhi?`,
      answer: `${item.name} is priced at ₹${item.price.toLocaleString("en-IN")} (MRP ₹${item.mrp.toLocaleString("en-IN")}, ${item.discount}) at Vape Shop Delhi, inclusive of local express dispatch across Delhi NCR.`,
    },
    {
      question: `How fast is ${item.name} delivered in Delhi NCR?`,
      answer: `Orders placed between 10:00 AM and 11:30 PM are dispatched from our nearest Delhi NCR hub for 45–120 minute doorstep delivery across South Delhi, Connaught Place, Dwarka, Gurugram, Noida, and Rohini.`,
    },
    {
      question: `Is ${item.name} 100% original and QR-verifiable?`,
      answer: `Yes. Every ${item.brand} unit ships factory-sealed with an official scratch-QR hologram you can verify at your doorstep before completing Cash on Delivery or UPI payment.`,
    },
  ];

  const productFaqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: productFaqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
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
        name: item.category,
        item: `https://www.vapeshopsindelhi.com/collections/${collectionSlug}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: item.name,
        item: `https://www.vapeshopsindelhi.com/vapes/${item.slug}`,
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productFaqSchema) }}
      />
      <div className="site-container py-6 sm:py-8 space-y-10">
        {/* Breadcrumb */}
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
                href={`/collections/${collectionSlug}`}
                className="hover:text-[#001c5c] transition-colors"
              >
                {item.category}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-semibold text-[#c20117]" aria-current="page">
              {item.name}
            </li>
          </ol>
        </nav>

        {/* Main 2-Column Showcase */}
        <section
          aria-label={item.name}
          className="rounded-3xl border border-slate-200 bg-white p-4 sm:p-8 shadow-2xs"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Image + 3 Mini Trust Badges */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-100 bg-slate-50">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
                <span className="absolute top-3 left-3 rounded-full bg-[#001c5c] px-3 py-1 text-xs font-bold text-white">
                  {item.discount}
                </span>
                <span className="inline-flex items-center gap-1 absolute top-3 right-3 rounded-full border border-slate-200 bg-white/95 px-3 py-1 text-xs font-bold text-[#001c5c]">
                  <FiCheckCircle
                    className="h-3.5 w-3.5 text-[#c20117]"
                    aria-hidden="true"
                  />
                  <span>100% Original</span>
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                  <FiShield
                    className="mx-auto h-4 w-4 text-[#c20117]"
                    aria-hidden="true"
                  />
                  <p className="text-[11px] font-bold text-[#001c5c]">
                    QR Scan Code
                  </p>
                  <p className="text-[10px] text-slate-500">Official Seal</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                  <FiClock
                    className="mx-auto h-4 w-4 text-[#c20117]"
                    aria-hidden="true"
                  />
                  <p className="text-[11px] font-bold text-[#001c5c]">
                    2-Hr Express
                  </p>
                  <p className="text-[10px] text-slate-500">Across Delhi NCR</p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1">
                  <FiTruck
                    className="mx-auto h-4 w-4 text-[#c20117]"
                    aria-hidden="true"
                  />
                  <p className="text-[11px] font-bold text-[#001c5c]">
                    100% Discreet
                  </p>
                  <p className="text-[10px] text-slate-500">Plain Outer Box</p>
                </div>
              </div>
            </div>

            {/* Right Info & Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Link
                    href={brandHref}
                    className="rounded-full bg-[#001c5c] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#c20117] transition-colors"
                  >
                    Brand: {item.brand}
                  </Link>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                    <FiCheckCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>In Stock in Delhi NCR</span>
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#001c5c]">
                  {item.name}
                </h1>

                <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
                  <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} className="h-3.5 w-3.5" />
                    ))}
                  </div>
                  <span className="font-bold text-[#001c5c]">4.9</span>
                  <span>&bull; Verified Delhi NCR Buyers</span>
                </div>
              </div>

              {/* Price Box */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 sm:p-5 space-y-1.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-2xl sm:text-3xl font-extrabold text-[#001c5c]">
                    ₹{item.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-base text-slate-400 line-through">
                    ₹{item.mrp.toLocaleString("en-IN")}
                  </span>
                  <span className="rounded-full bg-[#c20117] px-3 py-1 text-xs font-bold text-white">
                    You Save ₹{savings.toLocaleString("en-IN")} ({item.discount})
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  Inclusive of all local dispatch taxes &bull; Same-day express
                  delivery across Delhi NCR.
                </p>
              </div>

              {/* Interactive Flavor, Quantity, WhatsApp & Add to Bag */}
              <VapeDetailClient item={item} />

              {/* Delivery & Payment Bullet Summary */}
              <ul className="border-t border-slate-200 pt-4 space-y-2 text-xs sm:text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#c20117] shrink-0" />
                  <span>
                    <strong className="text-[#001c5c]">Delhi NCR Delivery:</strong>{" "}
                    45&ndash;120 Minutes (South Delhi, CP, Dwarka, Gurugram, Noida)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#c20117] shrink-0" />
                  <span>
                    <strong className="text-[#001c5c]">Payment Modes:</strong>{" "}
                    Cash on Delivery (COD), UPI (GPay, PhonePe, Paytm)
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* About & Specifications 2-Column Split */}
        <section
          aria-label="Details and Specifications"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-5">
            <h2 className="text-xl font-extrabold text-[#001c5c]">
              About {item.name}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {item.description} Engineered with {item.spec} and{" "}
              {item.battery}, it is available in{" "}
              {item.flavors?.join(", ")} for same-day doorstep dispatch across
              South Delhi, Connaught Place, Dwarka, Rohini, Gurugram, and Noida.
            </p>
            <div className="space-y-2.5 pt-1">
              <h3 className="text-base font-bold text-[#001c5c]">
                Why Buy {item.name} from Vape Shop Delhi?
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li>
                  <strong className="text-[#001c5c]">
                    Authentic {item.brand} Stock:
                  </strong>{" "}
                  Every {item.category.toLowerCase()} unit carries an
                  un-scratched hologram QR code verifiable on {item.brand}&apos;s
                  official portal.
                </li>
                <li>
                  <strong className="text-[#001c5c]">
                    2-Hour Express Delhi NCR Delivery:
                  </strong>{" "}
                  Stationed riders across Delhi NCR deliver {item.name} in plain,
                  tamper-evident packaging.
                </li>
                <li>
                  <strong className="text-[#001c5c]">
                    Flexible COD &amp; Instant UPI:
                  </strong>{" "}
                  Pay via Cash on Delivery or UPI at your doorstep after
                  checking the factory seal.
                </li>
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-4">
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#001c5c]">
              <FiZap className="h-5 w-5 text-[#c20117]" aria-hidden="true" />
              <span>Technical Specifications</span>
            </h2>
            <dl className="divide-y divide-slate-100 text-sm">
              <div className="flex justify-between py-2.5 gap-4">
                <dt className="text-slate-500">Brand</dt>
                <dd className="font-bold text-[#001c5c] text-right">{item.brand}</dd>
              </div>
              <div className="flex justify-between py-2.5 gap-4">
                <dt className="text-slate-500">Category</dt>
                <dd className="font-bold text-[#001c5c] text-right">{item.category}</dd>
              </div>
              <div className="flex justify-between py-2.5 gap-4">
                <dt className="text-slate-500">Capacity / Output</dt>
                <dd className="font-bold text-[#001c5c] text-right">{item.spec}</dd>
              </div>
              <div className="flex justify-between py-2.5 gap-4">
                <dt className="text-slate-500">Nicotine / System</dt>
                <dd className="font-bold text-[#001c5c] text-right">{item.nicotine}</dd>
              </div>
              <div className="flex justify-between py-2.5 gap-4">
                <dt className="text-slate-500">Battery / Charging</dt>
                <dd className="font-bold text-[#001c5c] text-right">{item.battery}</dd>
              </div>
              <div className="flex justify-between py-2.5 gap-4">
                <dt className="text-slate-500">Authenticity</dt>
                <dd className="font-bold text-emerald-700 text-right">
                  100% QR Verified
                </dd>
              </div>
              <div className="flex justify-between py-2.5 gap-4">
                <dt className="text-slate-500">Dispatch Hub</dt>
                <dd className="font-bold text-[#001c5c] text-right">
                  Delhi NCR Express Hub
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Frequently Bought Together in Delhi NCR */}
        <section aria-label="Frequently Bought Together" className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#001c5c]">
                Frequently Bought Together in{" "}
                <span className="text-[#c20117]">Delhi NCR</span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Other trending devices at Vape Shop Delhi
              </p>
            </div>
            <Link
              href="/vapes"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#001c5c] hover:text-[#c20117] transition-colors"
            >
              <span>View All</span>
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {relatedItems.map((rel) => (
              <Link
                key={rel.id}
                href={rel.href}
                className="group rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3.5 shadow-2xs hover:border-[#001c5c]/30 hover:shadow-md transition-all"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-lg sm:rounded-xl bg-slate-100">
                  <Image
                    src={rel.image}
                    alt={rel.alt}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="mt-2.5 sm:mt-3 space-y-1">
                  <p className="text-[10px] sm:text-[11px] font-bold uppercase text-[#c20117]">
                    {rel.brand}
                  </p>
                  <h3 className="line-clamp-1 text-xs sm:text-sm font-bold text-[#001c5c]">
                    {rel.name}
                  </h3>
                  <p className="text-xs sm:text-sm font-extrabold text-[#001c5c]">
                    ₹{rel.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Product FAQs & Express Delhi Hubs */}
        <section
          aria-label="Product Delivery FAQs and Hubs"
          className="grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#001c5c]">
              {item.name} &mdash; Delhi Buying FAQs
            </h2>
            <div className="space-y-3">
              {productFaqs.map((faq) => (
                <article
                  key={faq.question}
                  className="rounded-xl border border-slate-100 bg-slate-50/70 p-4 space-y-1"
                >
                  <h3 className="text-xs sm:text-sm font-bold text-[#001c5c]">
                    {faq.question}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-4">
            <h2 className="text-lg sm:text-xl font-extrabold text-[#001c5c]">
              Same-Day Delivery Hubs for {item.brand}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Select your Delhi NCR neighborhood for 45&ndash;120 minute express dispatch:
            </p>
            <div className="flex flex-wrap gap-2">
              {topDeliveryHubs.map((hub) => (
                <Link
                  key={hub.slug}
                  href={`/delhi-delivery/${hub.slug}`}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#001c5c] hover:border-[#c20117] hover:text-[#c20117] transition-colors"
                >
                  {hub.shortName}
                </Link>
              ))}
            </div>
            <div className="pt-1 flex flex-wrap gap-3 text-xs font-bold">
              <Link href="/vape-price-list-delhi" className="text-[#c20117] hover:underline">
                View Full 2026 Price List &rarr;
              </Link>
              <Link href="/qr-verification-guide" className="text-[#001c5c] hover:underline">
                How to Verify QR Seal &rarr;
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
