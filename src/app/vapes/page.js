import Image from "next/image";
import Link from "next/link";
import { FiCheckCircle, FiShield, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { CATALOG_ITEMS } from "@/data/catalog";
import { COLLECTIONS } from "@/data/collections";

export const metadata = {
  alternates: {
    canonical: "/vapes",
  },
  title: {
    absolute: "All Original Vapes & Pod Kits in Delhi | Vape Shop Delhi",
  },
  description:
    "Browse 40+ original disposable vapes, refillable pod kits, IQOS ILUMA & nicotine salts at Vape Shop Delhi with 2-hour same-day Delhi NCR delivery & COD.",
  keywords: [
    "vapes in delhi",
    "buy vape online delhi",
    "vape shop delhi catalog",
    "disposable vapes delhi",
    "pod kits delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/vapes",
    siteName: "Vape Shop Delhi",
    title: "All Original Vapes & Pod Kits in Delhi | Vape Shop Delhi",
    description:
      "Shop 40+ QR-verified vapes, pod systems, and nicotine salts with 2-hour same-day delivery across Delhi NCR.",
    images: [
      {
        url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
        width: 1200,
        height: 630,
        alt: "Vape Shop Delhi Complete Catalog",
      },
    ],
  },
};

export default function AllVapesPage() {
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "All Original Vapes, Pod Kits, IQOS & Nic Salts in Delhi",
    description:
      "Browse all 40 original disposable vapes, refillable pod systems, IQOS ILUMA kits, and nicotine salts at Vape Shop Delhi.",
    url: "https://www.vapeshopsindelhi.com/vapes",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: CATALOG_ITEMS.length,
      itemListElement: CATALOG_ITEMS.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: `https://www.vapeshopsindelhi.com/vapes/${item.slug}`,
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
        name: "All Vapes & Pod Kits",
        item: "https://www.vapeshopsindelhi.com/vapes",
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
      <section aria-labelledby="all-vapes-heading" className="section-spacing bg-white">
        <div className="site-container space-y-8">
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
                  All Vapes &amp; Pod Kits
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>Vape Shop Delhi &bull; {CATALOG_ITEMS.length} Authentic Devices</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="all-vapes-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                All Original Vapes &amp; Pod Kits in{" "}
                <span className="text-[#c20117]">Delhi NCR</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Explore our complete Delhi NCR catalog of scratch-QR verified
                ELFBAR, IGET, Lost Mary, Nasty Bolt, IQOS ILUMA, Uwell Caliburn,
                Vaporesso, VOOPOO, and Geekvape stock. Every order ships discreetly
                with 2-hour same-day delivery.
              </p>
            </div>

            {/* Category Links */}
            <div className="flex flex-wrap gap-2 pt-1">
              {COLLECTIONS.map((col) => (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-[#001c5c] hover:border-[#001c5c] hover:bg-slate-50 transition-colors"
                >
                  <span>{col.categoryName}</span>
                  <FiArrowRight className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {CATALOG_ITEMS.map((item) => {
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
                        {item.brand} &bull; {item.category}
                      </p>
                      <h2 className="line-clamp-2 text-xs sm:text-sm font-bold text-[#001c5c] leading-snug">
                        <Link href={item.href} className="hover:text-[#c20117]">
                          {item.name}
                        </Link>
                      </h2>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2 pt-2 border-t border-slate-100">
                    <div className="flex items-center justify-between">
                      <span className="text-sm sm:text-base font-extrabold text-[#001c5c]">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>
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
                      <span>Order</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#001c5c]">
              Buy 100% Original Vapes Online in{" "}
              <span className="text-[#c20117]">Delhi NCR</span>
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              Vape Shop Delhi stocks {CATALOG_ITEMS.length} authentic devices across
              disposables, refillable pod kits, IQOS ILUMA heated systems, nicotine
              salts, and replacement coils. Every parcel ships in plain, unmarked
              packaging with Cash on Delivery and UPI after official QR verification.
            </p>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <Link href="/best-disposable-vape-in-delhi" className="text-[#c20117] hover:underline">
                Best Disposable Vape in Delhi &rarr;
              </Link>
              <Link href="/vape-price-list-delhi" className="text-[#001c5c] hover:underline">
                2026 Delhi Price List &rarr;
              </Link>
              <Link href="/same-day-vape-delivery-delhi" className="text-[#001c5c] hover:underline">
                Same-Day Delivery Guide &rarr;
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
