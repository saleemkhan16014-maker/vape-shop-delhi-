import Link from "next/link";
import { FiArrowRight, FiShield } from "react-icons/fi";
import { BRANDS } from "@/data/brands";
import { CATALOG_ITEMS } from "@/data/catalog";

export const metadata = {
  alternates: {
    canonical: "/brands",
  },
  title: {
    absolute: "Official Vape Brands in Delhi | Vape Shop Delhi",
  },
  description:
    "Explore 12 official vape brands at Vape Shop Delhi: ELFBAR, IGET, Lost Mary, IQOS, Uwell Caliburn, Nasty, Vaporesso, VOOPOO, Geekvape, Bang Box, VGOD & SMOK.",
  keywords: [
    "vape brands delhi",
    "elfbar delhi",
    "iget delhi",
    "lost mary delhi",
    "iqos delhi",
    "uwell caliburn delhi",
    "vape shop delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/brands",
    siteName: "Vape Shop Delhi",
    title: "Official Vape Brands in Delhi | Vape Shop Delhi",
    description:
      "Shop 12 official QR-verified vape brands at Vape Shop Delhi with 2-hour same-day delivery across Delhi NCR.",
    images: [{ url: "/banner/vape-shop-delhi-original-vapes-banner.webp", width: 1200, height: 630, alt: "Vape Shop Delhi Official Brands" }],
  },
};

export default function BrandsPage() {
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
        name: "Official Vape Brands",
        item: "https://www.vapeshopsindelhi.com/brands",
      },
    ],
  };

  const brandListSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Official Vape Brands at Vape Shop Delhi",
    url: "https://www.vapeshopsindelhi.com/brands",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: BRANDS.length,
      itemListElement: BRANDS.map((b, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: b.brandName,
        url: `https://www.vapeshopsindelhi.com/brands/${b.slug}`,
      })),
    },
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brandListSchema) }}
      />
      <section aria-labelledby="brands-heading" className="section-spacing bg-white">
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
                  Brands
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>12 Official QR-Verified Brands in Delhi NCR</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="brands-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                Official Vape Brands at{" "}
                <span className="text-[#c20117]">Vape Shop Delhi</span>
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Select any manufacturer below to view original sealed devices,
                Delhi NCR prices, official verification portals, and 2-hour
                same-day delivery options.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((brand) => {
              const count = CATALOG_ITEMS.filter(
                (i) => i.brand.toLowerCase() === brand.brandName.toLowerCase()
              ).length;
              return (
                <Link
                  key={brand.slug}
                  href={`/brands/${brand.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#001c5c]/35 hover:shadow-md"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <h2 className="text-lg font-extrabold text-[#001c5c] group-hover:text-[#c20117] transition-colors">
                        {brand.brandName}
                      </h2>
                      <span className="rounded-full bg-[#001c5c]/8 px-2.5 py-1 text-xs font-bold text-[#001c5c]">
                        {count} Models
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-slate-600 line-clamp-3">
                      {brand.intro}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-xs font-bold text-[#c20117]">
                    <span>Shop {brand.brandName} in Delhi</span>
                    <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
