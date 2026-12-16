import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiCheckCircle, FiShield } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { CATALOG_ITEMS } from "@/data/catalog";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { DELHI_LOCATIONS } from "@/data/locations";

export function generateStaticParams() {
  return COLLECTIONS.map((col) => ({ slug: col.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) return { title: "Collection Not Found" };

  return {
    alternates: {
      canonical: `/collections/${col.slug}`,
    },
    title: {
      absolute: col.seoTitle,
    },
    description: col.seoDescription,
    keywords: col.keywords,
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `https://www.vapeshopsindelhi.com/collections/${col.slug}`,
      siteName: "Vape Shop Delhi",
      title: col.seoTitle,
      description: col.seoDescription,
      images: [
        {
          url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
          width: 1200,
          height: 630,
          alt: `${col.title} - Vape Shop Delhi`,
        },
      ],
    },
  };
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const col = getCollectionBySlug(slug);
  if (!col) notFound();

  const items = CATALOG_ITEMS.filter(
    (item) => item.category === col.categoryName
  );

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: col.title,
    description: col.seoDescription,
    url: `https://www.vapeshopsindelhi.com/collections/${col.slug}`,
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `https://www.vapeshopsindelhi.com/vapes/${item.slug}`,
        name: item.name,
      })),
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
        name: "All Vapes",
        item: "https://www.vapeshopsindelhi.com/vapes",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: col.title,
        item: `https://www.vapeshopsindelhi.com/collections/${col.slug}`,
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section
        aria-labelledby="collection-heading"
        className="section-spacing bg-white"
      >
        <div className="site-container space-y-8">
          <div className="space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#001c5c] transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/vapes" className="hover:text-[#001c5c] transition-colors">
                    Vapes &amp; Pods
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-[#c20117]" aria-current="page">
                  {col.categoryName}
                </li>
              </ol>
            </nav>

            <Link
              href="/vapes"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#001c5c] hover:text-[#c20117] transition-colors"
            >
              <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>View All Categories</span>
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>{items.length} QR-Verified Products in Delhi NCR</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="collection-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                {col.title}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {col.intro}
              </p>
            </div>

            {/* Category Cross-Links */}
            <div className="flex flex-wrap gap-2 pt-1">
              {COLLECTIONS.map((other) => (
                <Link
                  key={other.slug}
                  href={`/collections/${other.slug}`}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    other.slug === col.slug
                      ? "bg-[#001c5c] text-white"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#001c5c]"
                  }`}
                >
                  {other.categoryName}
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {items.map((item) => {
              const waText = encodeURIComponent(
                `Hi Vape Shop Delhi, I want to order ${item.name} (₹${item.price.toLocaleString(
                  "en-IN"
                )})`
              );
              return (
                <article
                  key={item.id}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs hover:border-[#001c5c]/30 hover:shadow-md transition-all"
                >
                  <div>
                    <Link
                      href={item.href}
                      className="relative block aspect-square w-full overflow-hidden rounded-xl bg-slate-100"
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <span className="absolute top-2 left-2 rounded-full bg-[#001c5c] px-2.5 py-0.5 text-[10px] font-bold text-white">
                        {item.discount}
                      </span>
                    </Link>

                    <div className="mt-3 space-y-1">
                      <p className="text-[11px] font-bold uppercase text-[#c20117]">
                        {item.brand}
                      </p>
                      <h2 className="line-clamp-2 text-xs sm:text-sm font-bold text-[#001c5c] leading-snug">
                        <Link href={item.href} className="hover:text-[#c20117]">
                          {item.name}
                        </Link>
                      </h2>
                      <p className="text-[11px] text-slate-500">{item.spec}</p>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2.5 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-baseline gap-1.5">
                        <span className="text-sm sm:text-base font-extrabold text-[#001c5c]">
                          ₹{item.price.toLocaleString("en-IN")}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          ₹{item.mrp.toLocaleString("en-IN")}
                        </span>
                      </div>
                      <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                        <FiCheckCircle className="h-3 w-3" aria-hidden="true" />
                        <span>In Stock</span>
                      </span>
                    </div>
                    <a
                      href={`https://wa.me/917404563603?text=${waText}`}
                      data-whatsapp-link=""
                      data-whatsapp-text={`Hi Vape Shop Delhi, I want to order ${item.name} (₹${item.price.toLocaleString("en-IN")})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#001c5c] px-3 py-2 text-xs font-bold text-white hover:bg-[#c20117] transition-colors"
                    >
                      <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Order on WhatsApp</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Semantic HTML Collection Buying Guide */}
          <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#001c5c]">
              Buying Guide: {col.title} at{" "}
              <span className="text-[#c20117]">Vape Shop Delhi</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {col.intro} All {items.length} models in our{" "}
              <strong>{col.categoryName}</strong> collection ship directly from
              our {DELHI_LOCATIONS.length} Delhi NCR dispatch hubs with intact
              factory shrink-wrap, official scratch-QR verification, plain
              unmarked boxes, and doorstep Cash on Delivery or UPI.
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-[#001c5c]">
                  Express Same-Day Delhi NCR Hubs
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Available for 45&ndash;120 min dispatch across{" "}
                  {DELHI_LOCATIONS.slice(0, 6).map((l, idx) => (
                    <span key={l.slug}>
                      <Link
                        href={`/delhi-delivery/${l.slug}`}
                        className="font-semibold text-[#001c5c] underline decoration-[#c20117]/30 hover:text-[#c20117]"
                      >
                        {l.shortName}
                      </Link>
                      {idx < 5 ? ", " : "."}
                    </span>
                  ))}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-1.5">
                <h3 className="text-sm font-bold text-[#001c5c]">
                  Authenticity &amp; Pricing Resources
                </h3>
                <p className="text-xs leading-relaxed text-slate-600">
                  Compare all rates on our{" "}
                  <Link href="/vape-price-list-delhi" className="font-semibold text-[#c20117] underline">
                    2026 Delhi Vape Price List
                  </Link>{" "}
                  or check our{" "}
                  <Link href="/qr-verification-guide" className="font-semibold text-[#001c5c] underline">
                    QR Authenticity Verification Guide
                  </Link>{" "}
                  before completing COD payment.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
