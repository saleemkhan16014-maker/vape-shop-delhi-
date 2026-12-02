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
import VapeDetailClient from "@/components/VapeDetailClient";

export function generateStaticParams() {
  return CATALOG_ITEMS.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const item = CATALOG_ITEMS.find((p) => p.slug === slug);
  if (!item) return { title: "Device Not Found" };
  return {
    alternates: {
      canonical: `/vapes/${item.slug}`,
    },
    title: `${item.name} in Delhi — ₹${item.price.toLocaleString("en-IN")}`,
    description: `${item.description} Same-day doorstep delivery across South Delhi, Connaught Place, Dwarka, Gurugram, and Noida.`,
  };
}

export default async function VapeDetailPage({ params }) {
  const { slug } = await params;
  const item = CATALOG_ITEMS.find((p) => p.slug === slug);

  if (!item) {
    notFound();
  }

  const savings = item.mrp - item.price;
  const relatedItems = CATALOG_ITEMS.filter((p) => p.slug !== item.slug).slice(
    0,
    4
  );

  const itemSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: item.name,
    sku: item.id,
    image: `https://www.vapeshopsindelhi.com${encodeURI(item.image)}`,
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
      priceValidUntil: "2027-12-31",
      itemCondition: "https://schema.org/NewCondition",
      availability: "https://schema.org/InStock",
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
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "198",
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
        name: "Vapes & Pods",
        item: "https://www.vapeshopsindelhi.com/#collections",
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
                href="/#collections"
                className="hover:text-[#001c5c] transition-colors"
              >
                Vapes &amp; Pods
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
                  <span className="rounded-full bg-[#001c5c] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                    Brand: {item.brand}
                  </span>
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
              href="/#collections"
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
      </div>
    </div>
  );
}
