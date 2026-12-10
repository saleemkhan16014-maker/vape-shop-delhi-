import Link from "next/link";
import { FiShield, FiTag, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { BRANDS } from "@/data/brands";

export default function BrandShowcaseSection() {
  return (
    <section
      id="brands"
      aria-labelledby="brands-showcase-heading"
      className="section-spacing bg-white border-b border-slate-100"
    >
      <div className="site-container space-y-7">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>12 Official QR-Verified Brands</span>
            </div>
            <h2
              id="brands-showcase-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#001c5c]"
            >
              Shop Authentic Vape Brands in{" "}
              <span className="text-[#c20117]">Delhi NCR</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/vape-price-list-delhi"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#c20117] px-4 py-2 text-xs sm:text-sm font-bold text-white hover:bg-[#001c5c] transition-colors"
            >
              <FiTag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>2026 Delhi Price List</span>
            </Link>
            <Link
              href="/qr-verification-guide"
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#001c5c] hover:border-[#001c5c] transition-colors"
            >
              <FiCheckCircle className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>QR Verification Check</span>
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {BRANDS.map((brand) => (
            <Link
              key={brand.slug}
              href={`/brands/${brand.slug}`}
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-xs sm:text-sm font-bold text-[#001c5c] hover:border-[#001c5c]/40 hover:bg-white hover:shadow-xs transition-all"
            >
              <span className="truncate group-hover:text-[#c20117] transition-colors">
                {brand.brandName}
              </span>
              <FiArrowRight
                className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-[#c20117] transition-colors"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
