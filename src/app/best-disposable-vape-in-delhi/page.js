import Image from "next/image";
import Link from "next/link";
import { FiAward, FiCheckCircle, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { CATALOG_ITEMS } from "@/data/catalog";

export const metadata = {
  alternates: {
    canonical: "/best-disposable-vape-in-delhi",
  },
  title: {
    absolute: "Best Disposable Vape in Delhi (2026) | Vape Shop Delhi",
  },
  description:
    "Compare the best disposable vapes in Delhi NCR (2026): ELFBAR Ice King 40K, IGET Move 50K, Lost Mary MT35000 & Nasty Bolt 50K with 2-hr delivery & COD.",
  keywords: [
    "best disposable vape in delhi",
    "top disposable vapes delhi",
    "elfbar vs iget delhi",
    "vape shop delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/best-disposable-vape-in-delhi",
    siteName: "Vape Shop Delhi",
    title: "Best Disposable Vape in Delhi (2026) | Vape Shop Delhi",
    description:
      "Compare top disposable vapes in Delhi NCR: ELFBAR Ice King 40K, IGET Move 50K, Lost Mary MT35000 & Nasty Bolt 50K with 2-hr delivery & COD.",
    images: [
      {
        url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
        width: 1200,
        height: 630,
        alt: "Best Disposable Vape in Delhi - Vape Shop Delhi",
      },
    ],
  },
};

export default function BestDisposableVapeDelhiPage() {
  const disposables = CATALOG_ITEMS.filter(
    (item) => item.category === "Disposables"
  ).slice(0, 12);

  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Best Disposable Vapes in Delhi NCR (2026)",
    numberOfItems: disposables.length,
    itemListElement: disposables.map((item, idx) => ({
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
        name: "Best Disposable Vape in Delhi",
        item: "https://www.vapeshopsindelhi.com/best-disposable-vape-in-delhi",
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

      <section aria-labelledby="best-disposable-heading" className="section-spacing bg-white">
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
                  Best Disposable Vape in Delhi
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiAward className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>2026 Delhi NCR Top Ranked Models</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="best-disposable-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                Best Disposable Vape in{" "}
                <span className="text-[#c20117]">Delhi NCR (2026)</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Compare Delhi&apos;s highest-rated QR-verified disposable vapes by puff count,
                coil technology, and Delhi NCR price—available at{" "}
                <strong className="text-[#001c5c]">Vape Shop Delhi</strong> with 45&ndash;120
                minute same-day delivery and Cash on Delivery.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#001c5c] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3 font-bold">Model</th>
                  <th scope="col" className="px-4 py-3 font-bold">Brand</th>
                  <th scope="col" className="px-4 py-3 font-bold">Puffs &amp; Features</th>
                  <th scope="col" className="px-4 py-3 font-bold">Delhi Price</th>
                  <th scope="col" className="px-4 py-3 font-bold">Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {disposables.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3 font-bold text-[#001c5c]">
                      <Link href={item.href} className="hover:text-[#c20117]">
                        {item.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{item.brand}</td>
                    <td className="px-4 py-3 text-slate-500">{item.spec}</td>
                    <td className="px-4 py-3 font-extrabold text-[#c20117]">
                      ₹{item.price.toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-1 font-bold text-[#001c5c] hover:text-[#c20117]"
                      >
                        <span>View</span>
                        <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {disposables.slice(0, 8).map((item) => {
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
                        {item.brand}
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
