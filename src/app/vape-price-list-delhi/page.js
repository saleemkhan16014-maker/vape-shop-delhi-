import Link from "next/link";
import { FiTag, FiShield, FiArrowRight } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { CATALOG_ITEMS } from "@/data/catalog";

export const metadata = {
  alternates: {
    canonical: "/vape-price-list-delhi",
  },
  title: {
    absolute: "Vape Price in Delhi (2026 List) | Vape Shop Delhi",
  },
  description:
    "Check 2026 vape prices in Delhi NCR at Vape Shop Delhi. Compare ELFBAR, IGET, Lost Mary, Nasty Bolt, IQOS ILUMA & Caliburn prices with 2-hr delivery & COD.",
  keywords: [
    "vape price in delhi",
    "vape rate list delhi",
    "elfbar price in delhi",
    "iget vape price delhi",
    "lost mary price delhi",
    "vape shop delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/vape-price-list-delhi",
    siteName: "Vape Shop Delhi",
    title: "Vape Price in Delhi (2026 List) | Vape Shop Delhi",
    description:
      "Updated 2026 vape prices in Delhi NCR at Vape Shop Delhi with 2-hour delivery and Cash on Delivery.",
    images: [{ url: "/banner/vape-shop-delhi-original-vapes-banner.webp", width: 1200, height: 630, alt: "Vape Price List Delhi 2026" }],
  },
};

export default function VapePriceListPage() {
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Vape Price List in Delhi NCR (2026)",
    numberOfItems: CATALOG_ITEMS.length,
    itemListElement: CATALOG_ITEMS.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: `${item.name} — ₹${item.price.toLocaleString("en-IN")}`,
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
        name: "Vape Price List Delhi",
        item: "https://www.vapeshopsindelhi.com/vape-price-list-delhi",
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

      <section aria-labelledby="price-list-heading" className="section-spacing bg-white">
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
                  Vape Price List Delhi
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiTag className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>Updated 2026 Delhi NCR Rates &bull; 100% Original Stock</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="price-list-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                Vape Price in Delhi{" "}
                <span className="text-[#c20117]">(2026 Updated Rate List)</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Compare genuine prices across all {CATALOG_ITEMS.length} disposable
                vapes, refillable pod kits, IQOS heated devices, and nicotine
                salts stocked at{" "}
                <strong className="font-semibold text-[#001c5c]">
                  Vape Shop Delhi
                </strong>
                . Every order includes 2-hour express Delhi NCR delivery, plain
                discreet packaging, and Cash on Delivery / UPI.
              </p>
            </div>
          </div>

          <section aria-labelledby="rate-table-heading" className="space-y-4">
            <h2
              id="rate-table-heading"
              className="text-xl sm:text-2xl font-extrabold text-[#001c5c]"
            >
              2026 Disposable Vape, Pod Kit &amp; IQOS Rates in Delhi
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-2xs">
            <table className="w-full text-left text-xs sm:text-sm">
              <thead className="bg-[#001c5c] text-white">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-bold">Device Name</th>
                  <th scope="col" className="px-4 py-3.5 font-bold">Brand</th>
                  <th scope="col" className="px-4 py-3.5 font-bold">Category</th>
                  <th scope="col" className="px-4 py-3.5 font-bold">Specs / Puffs</th>
                  <th scope="col" className="px-4 py-3.5 font-bold">MRP</th>
                  <th scope="col" className="px-4 py-3.5 font-bold">Delhi Price</th>
                  <th scope="col" className="px-4 py-3.5 font-bold">Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {CATALOG_ITEMS.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                    <td className="px-4 py-3 font-bold text-[#001c5c]">
                      <Link
                        href={item.href}
                        className="hover:text-[#c20117] transition-colors"
                      >
                        {item.name}
                      </Link>
                    </td>
                    <td className="px-4 py-3 text-slate-600">{item.brand}</td>
                    <td className="px-4 py-3 text-slate-600">{item.category}</td>
                    <td className="px-4 py-3 text-slate-500">{item.spec}</td>
                    <td className="px-4 py-3 text-slate-400 line-through">
                      ₹{item.mrp.toLocaleString("en-IN")}
                    </td>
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
          </section>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#001c5c]/15 bg-slate-50 p-6">
            <div className="flex items-center gap-3 text-sm font-semibold text-[#001c5c]">
              <FiShield className="h-5 w-5 shrink-0 text-[#c20117]" aria-hidden="true" />
              <span>
                All prices include discreet local Delhi NCR delivery &amp; scratch-QR verification.
              </span>
            </div>
            <a
              href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20please%20share%20live%20stock%20availability"
              data-whatsapp-link=""
              data-whatsapp-text="Hi Vape Shop Delhi, please share live stock availability"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#c20117] px-6 py-3 text-sm font-semibold text-white hover:bg-[#001c5c] transition-colors"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>Check Live Stock on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
