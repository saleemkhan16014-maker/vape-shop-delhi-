import Image from "next/image";
import Link from "next/link";
import { FiTag, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { CATALOG_ITEMS } from "@/data/catalog";

export const metadata = {
  alternates: {
    canonical: "/disposable-vape-under-2000-delhi",
  },
  title: {
    absolute: "Vapes Under ₹2,000 in Delhi | Vape Shop Delhi",
  },
  description:
    "Shop 100% original QR-verified vapes under ₹2,000 in Delhi NCR: ELFBAR BC5000, AF5000, Raya D1, Raya D3, Lost Mary BM6000 & IGET 10K with COD.",
  keywords: [
    "vape under 2000 delhi",
    "cheap original vape delhi",
    "elfbar bc5000 price delhi",
    "vape shop delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/disposable-vape-under-2000-delhi",
    siteName: "Vape Shop Delhi",
    title: "Vapes Under ₹2,000 in Delhi | Vape Shop Delhi",
    description:
      "Shop 100% original QR-verified vapes under ₹2,000 in Delhi NCR with 2-hour same-day delivery & Cash on Delivery.",
    images: [
      {
        url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
        width: 1200,
        height: 630,
        alt: "Original Vapes Under 2000 in Delhi - Vape Shop Delhi",
      },
    ],
  },
};

export default function VapesUnder2000Page() {
  const budgetItems = CATALOG_ITEMS.filter((item) => item.price <= 2000);

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Original Vapes Under ₹2,000 in Delhi NCR",
    numberOfItems: budgetItems.length,
    itemListElement: budgetItems.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      url: `https://www.vapeshopsindelhi.com/vapes/${item.slug}`,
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
        name: "Vapes Under ₹2,000 in Delhi",
        item: "https://www.vapeshopsindelhi.com/disposable-vape-under-2000-delhi",
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(listSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section aria-labelledby="budget-vapes-heading" className="section-spacing bg-white">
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
                  Vapes Under ₹2,000 in Delhi
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiTag className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>{budgetItems.length} Original Devices &le; ₹2,000 in Delhi NCR</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="budget-vapes-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                Original Vapes Under{" "}
                <span className="text-[#c20117]">₹2,000 in Delhi</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Looking for affordable yet 100% QR-verified vapes in Delhi NCR? Every device
                below is factory-sealed at{" "}
                <strong className="text-[#001c5c]">Vape Shop Delhi</strong> with 2-hour
                same-day delivery and Cash on Delivery.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {budgetItems.map((item) => {
              const waText = encodeURIComponent(
                `Hi Vape Shop Delhi, I want to order ${item.name} (₹${item.price.toLocaleString("en-IN")})`
              );
              return (
                <article
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-3 shadow-2xs"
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
                        className="object-cover"
                      />
                    </Link>
                    <div className="mt-3 space-y-1">
                      <p className="text-[11px] font-bold uppercase text-[#c20117]">
                        {item.brand} &bull; {item.spec}
                      </p>
                      <h2 className="line-clamp-2 text-xs sm:text-sm font-bold text-[#001c5c]">
                        <Link href={item.href}>{item.name}</Link>
                      </h2>
                    </div>
                  </div>
                  <div className="mt-3 space-y-2 border-t border-slate-100 pt-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#001c5c]">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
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
                      className="flex w-full items-center justify-center gap-1.5 rounded-full bg-[#001c5c] px-3 py-2 text-xs font-bold text-white hover:bg-[#c20117]"
                    >
                      <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Order</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
