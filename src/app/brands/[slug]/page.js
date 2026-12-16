import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiCheckCircle, FiShield, FiExternalLink } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { BRANDS, getBrandBySlug } from "@/data/brands";
import { CATALOG_ITEMS } from "@/data/catalog";
import { DELHI_LOCATIONS } from "@/data/locations";

export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) return { title: "Brand Not Found" };

  return {
    alternates: {
      canonical: `/brands/${brand.slug}`,
    },
    title: {
      absolute: brand.seoTitle,
    },
    description: brand.seoDescription,
    keywords: brand.keywords,
    openGraph: {
      type: "website",
      locale: "en_IN",
      url: `https://www.vapeshopsindelhi.com/brands/${brand.slug}`,
      siteName: "Vape Shop Delhi",
      title: brand.seoTitle,
      description: brand.seoDescription,
      images: [
        {
          url: "/banner/vape-shop-delhi-original-vapes-banner.webp",
          width: 1200,
          height: 630,
          alt: `${brand.brandName} Vapes in Delhi - Vape Shop Delhi`,
        },
      ],
    },
  };
}

export default async function BrandDetailPage({ params }) {
  const { slug } = await params;
  const brand = getBrandBySlug(slug);
  if (!brand) notFound();

  const items = CATALOG_ITEMS.filter(
    (item) => item.brand.toLowerCase() === brand.brandName.toLowerCase()
  );

  const brandSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: brand.title,
    description: brand.seoDescription,
    url: `https://www.vapeshopsindelhi.com/brands/${brand.slug}`,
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
        name: "Brands",
        item: "https://www.vapeshopsindelhi.com/brands",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: brand.brandName,
        item: `https://www.vapeshopsindelhi.com/brands/${brand.slug}`,
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(brandSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section aria-labelledby="brand-heading" className="section-spacing bg-white">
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
                  <Link href="/brands" className="hover:text-[#001c5c] transition-colors">
                    Brands
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-[#c20117]" aria-current="page">
                  {brand.brandName}
                </li>
              </ol>
            </nav>

            <Link
              href="/brands"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#001c5c] hover:text-[#c20117] transition-colors"
            >
              <FiArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All 12 Official Brands</span>
            </Link>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>{items.length} Official {brand.brandName} Models in Delhi Stock</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="brand-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                {brand.title}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                {brand.intro}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`https://wa.me/917404563603?text=${encodeURIComponent(
                    `Hi Vape Shop Delhi, I want to order original ${brand.brandName} in Delhi NCR`
                  )}`}
                  data-whatsapp-link=""
                  data-whatsapp-text={`Hi Vape Shop Delhi, I want to order original ${brand.brandName} in Delhi NCR`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#c20117] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#001c5c] transition-colors"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  <span>Order {brand.brandName} on WhatsApp</span>
                </a>
                <Link
                  href="/qr-verification-guide"
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-semibold text-[#001c5c] hover:border-[#001c5c]"
                >
                  <span>QR Authenticity Check</span>
                  <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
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
                        {item.category}
                      </p>
                      <h2 className="line-clamp-2 text-xs sm:text-sm font-bold text-[#001c5c] leading-snug">
                        <Link href={item.href} className="hover:text-[#c20117]">
                          {item.name}
                        </Link>
                      </h2>
                      <p className="text-[11px] text-slate-500">{item.spec}</p>
                    </div>
                  </div>

                  <div className="mt-3 space-y-2 pt-2 border-t border-slate-100">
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
                      <span>Order</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Semantic HTML Brand Guide */}
          <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#001c5c]">
              Why Buy Genuine {brand.brandName} from{" "}
              <span className="text-[#c20117]">Vape Shop Delhi</span>?
            </h2>
            <p className="text-sm leading-relaxed text-slate-600">
              {brand.intro} We dispatch factory-sealed {brand.brandName} stock
              across {DELHI_LOCATIONS.length} Delhi NCR zones from 10:00 AM to
              11:30 PM with Cash on Delivery and instant UPI after QR seal
              verification.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {DELHI_LOCATIONS.slice(0, 8).map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/delhi-delivery/${loc.slug}`}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#001c5c] hover:border-[#c20117] hover:text-[#c20117]"
                >
                  {brand.brandName} in {loc.shortName}
                </Link>
              ))}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
