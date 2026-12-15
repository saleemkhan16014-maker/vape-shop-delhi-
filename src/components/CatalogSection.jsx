"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { FiShield, FiHeart, FiPlus, FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { CATALOG_ITEMS, CATALOG_CATEGORIES } from "@/data/catalog";
import { COLLECTIONS } from "@/data/collections";
import { useStore } from "@/context/StoreContext";

export default function CatalogSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const filteredItems = useMemo(() => {
    if (selectedCategory === "All") return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="collections"
      aria-labelledby="catalog-heading"
      className="section-spacing bg-white border-b border-slate-100"
    >
      <div className="site-container space-y-8 sm:space-y-10">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center space-y-3.5">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#001c5c]">
            <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
            <span>100% Genuine Stock in Delhi NCR</span>
          </div>

          <h2
            id="catalog-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#001c5c]"
          >
            Best Selling Vapes &amp; Pod Kits in{" "}
            <span className="text-[#c20117]">Delhi NCR</span>
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            Official ELFBAR, IGET, IQOS, and VGOD devices with guaranteed
            2-hour same-day doorstep delivery across Delhi, Gurugram, and Noida.
          </p>

          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter vapes by category"
            className="flex flex-wrap items-center justify-center gap-2 pt-2"
          >
            {CATALOG_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#001c5c] text-white shadow-xs"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-[#001c5c] hover:text-[#001c5c]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Mobile, 2-Column Tablet, 4-Column Desktop Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
          {filteredItems.map((item) => {
            const wishlisted = isInWishlist(item.id);
            const waText = encodeURIComponent(
              `Hi Vape Shop Delhi, I want to order ${item.name} (₹${item.price.toLocaleString(
                "en-IN"
              )})`
            );

            return (
              <article
                key={item.id}
                className="group flex flex-col justify-between rounded-xl sm:rounded-2xl border border-slate-200 bg-white p-2.5 sm:p-3.5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#001c5c]/30 hover:shadow-md"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative aspect-square w-full overflow-hidden rounded-lg sm:rounded-xl bg-slate-100">
                    <Link
                      href={item.href}
                      className="block h-full w-full"
                      aria-label={`View ${item.name}`}
                    >
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </Link>

                    {/* Discount Pill */}
                    <span className="pointer-events-none absolute top-1.5 left-1.5 sm:top-2.5 sm:left-2.5 rounded-full bg-[#001c5c] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                      {item.discount}
                    </span>

                    {/* Wishlist Toggle */}
                    <button
                      type="button"
                      onClick={() => toggleWishlist(item)}
                      aria-label={
                        wishlisted
                          ? `Remove ${item.name} from wishlist`
                          : `Save ${item.name} to wishlist`
                      }
                      className={`absolute top-1.5 right-1.5 sm:top-2.5 sm:right-2.5 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border shadow-xs transition-colors cursor-pointer ${
                        wishlisted
                          ? "border-[#c20117] bg-[#c20117] text-white"
                          : "border-slate-200 bg-white/95 text-slate-600 hover:border-[#c20117] hover:text-[#c20117]"
                      }`}
                    >
                      <FiHeart
                        className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${
                          wishlisted ? "fill-current" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Brand, Category & Title */}
                  <div className="mt-2.5 sm:mt-3.5 space-y-1 px-0.5 sm:px-1">
                    <p className="truncate text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-[#c20117]">
                      {item.brand} &bull; {item.category}
                    </p>
                    <h3 className="line-clamp-2 text-xs sm:text-sm lg:text-base font-bold text-[#001c5c] leading-snug min-h-[2.1rem] sm:min-h-[2.6rem]">
                      <Link
                        href={item.href}
                        className="hover:text-[#c20117] transition-colors"
                      >
                        {item.name}
                      </Link>
                    </h3>
                  </div>
                </div>

                {/* Price & Action Buttons */}
                <div className="mt-3 sm:mt-4 space-y-2.5 sm:space-y-3 px-0.5 sm:px-1">
                  <div className="flex items-center justify-between gap-1.5">
                    <div className="flex items-baseline gap-1.5 sm:gap-2">
                      <span className="text-sm sm:text-base lg:text-lg font-extrabold text-[#001c5c]">
                        ₹{item.price.toLocaleString("en-IN")}
                      </span>
                      <span className="text-[10px] sm:text-xs text-slate-400 line-through">
                        ₹{item.mrp.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                      <FiCheckCircle className="h-3 w-3" aria-hidden="true" />
                      <span>In Stock</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(item, true)}
                      className="inline-flex items-center justify-center gap-1 rounded-full border border-slate-300 bg-white px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-bold text-[#001c5c] hover:border-[#001c5c] hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <FiPlus className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>Add</span>
                    </button>

                    <a
                      href={`https://wa.me/917404563603?text=${waText}`}
                      data-whatsapp-link=""
                      data-whatsapp-text={`Hi Vape Shop Delhi, I want to order ${item.name} (₹${item.price.toLocaleString("en-IN")})`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 rounded-full bg-[#001c5c] px-2 py-1.5 sm:px-3 sm:py-2 text-[11px] sm:text-xs font-bold text-white hover:bg-[#c20117] transition-colors"
                    >
                      <FaWhatsapp className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>Order</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Dedicated Indexable Collection Links */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
          <Link
            href="/vapes"
            className="rounded-full bg-[#001c5c] px-4 py-2 text-xs font-bold text-white hover:bg-[#c20117] transition-colors"
          >
            Explore All 40 Vapes
          </Link>
          {COLLECTIONS.map((col) => (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className="rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-[#001c5c] hover:border-[#001c5c] hover:bg-white transition-colors"
            >
              {col.title}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
