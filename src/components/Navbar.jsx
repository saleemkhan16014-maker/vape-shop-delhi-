"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiChevronRight,
  FiPlus,
  FiMinus,
  FiTrash2,
  FiMapPin,
  FiBookOpen,
  FiTag,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { useStore } from "@/context/StoreContext";
import { CATALOG_ITEMS, SEARCHABLE_LOCATIONS } from "@/data/catalog";
import { BLOG_POSTS } from "@/data/blogs";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Vapes & Pods", href: "/vapes", badge: "HOT" },
  { label: "Brands", href: "/brands" },
  { label: "Price List", href: "/vape-price-list-delhi" },
  { label: "Delhi Delivery", href: "/delhi-delivery" },
  { label: "Blog", href: "/blog" },
];

export default function Navbar() {
  const pathname = usePathname();
  const {
    cart,
    wishlist,
    cartCount,
    wishlistCount,
    cartSubtotal,
    isCartOpen,
    setIsCartOpen,
    isWishlistOpen,
    setIsWishlistOpen,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useStore();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);

  useEffect(() => {
    if (searchOpen && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [searchOpen]);

  // Close drawers on Escape key
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileOpen(false);
        setIsCartOpen(false);
        setIsWishlistOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setIsCartOpen, setIsWishlistOpen]);

  // Real-time search across catalog, Delhi hubs, and blog guides
  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      return {
        devices: CATALOG_ITEMS.slice(0, 4),
        locations: [],
        blogs: [],
        isDefault: true,
      };
    }

    const devices = CATALOG_ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.spec.toLowerCase().includes(q)
    ).slice(0, 5);

    const locations = SEARCHABLE_LOCATIONS.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) || loc.pincode.includes(q)
    ).slice(0, 3);

    const blogs = BLOG_POSTS.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q)
    ).slice(0, 3);

    return { devices, locations, blogs, isDefault: false };
  }, [searchQuery]);

  const hasAnySearchResult =
    searchResults.devices.length > 0 ||
    searchResults.locations.length > 0 ||
    searchResults.blogs.length > 0;

  const buildCartWhatsAppText = () => {
    const lines = cart.map(
      (item, idx) =>
        `${idx + 1}. ${item.name} x${item.quantity} (₹${(
          item.price * item.quantity
        ).toLocaleString("en-IN")})`
    );
    return `Hi Vape Shop Delhi, I want to order:\n${lines.join(
      "\n"
    )}\n\nEstimated Total: ₹${cartSubtotal.toLocaleString("en-IN")}`;
  };

  const buildCartWhatsAppUrl = () => {
    return `https://wa.me/917404563603?text=${encodeURIComponent(buildCartWhatsAppText())}`;
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
        <div className="site-container">
          <div className="flex h-[72px] sm:h-[84px] items-center justify-between gap-2 sm:gap-4">
            {/* Brand Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#001c5c] rounded-md"
              aria-label="Vape Shop Delhi Home"
            >
              <Image
                src="/logo.png"
                alt="Vape Shop Delhi official logo - Original vapes and same-day delivery in Delhi NCR"
                width={240}
                height={64}
                priority
                className="h-10 sm:h-14 lg:h-16 w-auto max-w-[135px] sm:max-w-none object-contain"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7"
            >
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : !item.href.startsWith("/#") &&
                      pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`group relative inline-flex items-center gap-1.5 text-sm font-semibold transition-colors py-1 ${
                      isActive
                        ? "text-[#c20117]"
                        : "text-slate-700 hover:text-[#001c5c]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.badge && (
                      <span className="rounded-full bg-[#c20117] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        {item.badge}
                      </span>
                    )}
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-[#c20117] transition-all duration-200 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right Utility Actions */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
              {/* Search Toggle */}
              <button
                type="button"
                onClick={() => {
                  setSearchOpen((prev) => !prev);
                  setMobileOpen(false);
                }}
                aria-label="Search vape devices, locations, and guides"
                aria-expanded={searchOpen}
                className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  searchOpen
                    ? "border-[#001c5c] bg-[#001c5c] text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#001c5c] hover:text-[#001c5c]"
                }`}
              >
                {searchOpen ? (
                  <FiX className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <FiSearch className="h-4 w-4" aria-hidden="true" />
                )}
              </button>

              {/* Wishlist Button */}
              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  setIsWishlistOpen(true);
                }}
                aria-label={`Open wishlist (${wishlistCount} saved)`}
                className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#001c5c] hover:text-[#001c5c] transition-colors cursor-pointer"
              >
                <FiHeart className="h-4 w-4" aria-hidden="true" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#c20117] text-[10px] font-bold text-white">
                  {wishlistCount}
                </span>
              </button>

              {/* Cart Button */}
              <button
                type="button"
                onClick={() => {
                  setIsWishlistOpen(false);
                  setIsCartOpen(true);
                }}
                aria-label={`Open shopping bag (${cartCount} items)`}
                className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#001c5c] hover:text-[#001c5c] transition-colors cursor-pointer"
              >
                <FiShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#c20117] text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              </button>

              {/* Mobile WhatsApp Icon CTA */}
              <a
                href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20want%20to%20order"
                data-whatsapp-link=""
                data-whatsapp-text="Hi Vape Shop Delhi, I want to order"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Order on WhatsApp"
                className="flex md:hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#001c5c] text-white shadow-xs hover:bg-[#c20117] transition-colors"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              </a>

              {/* Desktop WhatsApp Order CTA */}
              <a
                href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20want%20to%20order"
                data-whatsapp-link=""
                data-whatsapp-text="Hi Vape Shop Delhi, I want to order"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden md:inline-flex items-center gap-2 rounded-full bg-[#001c5c] px-5 py-2.5 text-sm font-semibold text-white shadow-xs hover:bg-[#c20117] transition-colors"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Order</span>
              </a>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
                aria-label={
                  mobileOpen ? "Close navigation menu" : "Open navigation menu"
                }
                aria-expanded={mobileOpen}
                className="flex lg:hidden h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#001c5c] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                {mobileOpen ? (
                  <FiX className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <FiMenu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          {/* Real-Time Live Search Bar + Instant Results */}
          {searchOpen && (
            <div className="border-t border-slate-100 py-3.5 space-y-3">
              <div className="relative">
                <FiSearch
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                  aria-hidden="true"
                />
                <input
                  ref={searchInputRef}
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search Elfbar, Lost Mary, Caliburn, South Delhi, or guides..."
                  aria-label="Real-time search across Vape Shop Delhi"
                  className="w-full rounded-full border border-slate-200 bg-slate-50 py-2.5 pl-11 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#001c5c] focus:bg-white focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#c20117] cursor-pointer"
                  >
                    <FiX className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              {/* Instant Live Results Panel */}
              <div className="max-h-80 overflow-y-auto rounded-2xl border border-slate-200 bg-white p-3 shadow-md space-y-3">
                {!hasAnySearchResult ? (
                  <p className="py-4 text-center text-sm text-slate-500">
                    No matching devices, Delhi locations, or guides found for{" "}
                    <strong className="text-[#001c5c]">
                      &ldquo;{searchQuery}&rdquo;
                    </strong>
                    .
                  </p>
                ) : (
                  <>
                    {searchResults.devices.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          {searchResults.isDefault
                            ? "Popular in Delhi NCR"
                            : "Matching Vapes & Pods"}
                        </p>
                        {searchResults.devices.map((item) => {
                          const saved = isInWishlist(item.id);
                          return (
                            <div
                              key={item.id}
                              className="flex items-center justify-between gap-2.5 rounded-xl px-2 py-2 hover:bg-slate-50 transition-colors"
                            >
                              <Link
                                href={item.href}
                                onClick={() => setSearchOpen(false)}
                                className="flex items-center gap-2.5 min-w-0 flex-1"
                              >
                                {item.image ? (
                                  <Image
                                    src={item.image}
                                    alt={item.name}
                                    width={40}
                                    height={40}
                                    className="h-10 w-10 shrink-0 rounded-lg object-cover border border-slate-200"
                                  />
                                ) : (
                                  <FiTag
                                    className="h-4 w-4 shrink-0 text-[#c20117]"
                                    aria-hidden="true"
                                  />
                                )}
                                <div className="min-w-0">
                                  <p className="truncate text-xs sm:text-sm font-bold text-[#001c5c]">
                                    {item.name}
                                  </p>
                                  <p className="truncate text-[11px] text-slate-500">
                                    {item.category} &bull; ₹
                                    {item.price.toLocaleString("en-IN")}
                                  </p>
                                </div>
                              </Link>
                              <div className="flex items-center gap-1.5 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => toggleWishlist(item)}
                                  aria-label={
                                    saved
                                      ? `Remove ${item.name} from wishlist`
                                      : `Save ${item.name} to wishlist`
                                  }
                                  className={`flex h-7 w-7 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                                    saved
                                      ? "border-[#c20117] bg-[#c20117] text-white"
                                      : "border-slate-200 bg-white text-slate-500 hover:border-[#c20117] hover:text-[#c20117]"
                                  }`}
                                >
                                  <FiHeart
                                    className={`h-3.5 w-3.5 ${
                                      saved ? "fill-current" : ""
                                    }`}
                                    aria-hidden="true"
                                  />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    addToCart(item, true);
                                    setSearchOpen(false);
                                  }}
                                  className="rounded-full bg-[#001c5c] px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-[#c20117] transition-colors cursor-pointer"
                                >
                                  Add
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {searchResults.locations.length > 0 && (
                      <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                        <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Delhi NCR Delivery Hubs
                        </p>
                        {searchResults.locations.map((loc) => (
                          <Link
                            key={loc.name}
                            href={loc.href}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 hover:bg-slate-50 transition-colors"
                          >
                            <span className="flex items-center gap-2 text-sm font-semibold text-[#001c5c]">
                              <FiMapPin
                                className="h-4 w-4 text-[#c20117]"
                                aria-hidden="true"
                              />
                              <span>{loc.name}</span>
                            </span>
                            <span className="text-xs text-slate-500">
                              {loc.pincode}
                            </span>
                          </Link>
                        ))}
                      </div>
                    )}

                    {searchResults.blogs.length > 0 && (
                      <div className="space-y-1.5 border-t border-slate-100 pt-2.5">
                        <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          Guides &amp; Reviews
                        </p>
                        {searchResults.blogs.map((post) => (
                          <Link
                            key={post.slug}
                            href={`/blog/${post.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 hover:bg-slate-50 transition-colors"
                          >
                            <span className="flex items-center gap-2 min-w-0 text-sm font-semibold text-[#001c5c]">
                              <FiBookOpen
                                className="h-4 w-4 shrink-0 text-[#c20117]"
                                aria-hidden="true"
                              />
                              <span className="truncate">{post.title}</span>
                            </span>
                            <FiChevronRight
                              className="h-4 w-4 shrink-0 text-slate-400"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="lg:hidden border-t border-slate-200 bg-white"
          >
            <div className="site-container py-4 space-y-1">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-semibold text-slate-800 hover:bg-slate-50 hover:text-[#001c5c] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    {item.label}
                    {item.badge && (
                      <span className="rounded-full bg-[#c20117] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                        {item.badge}
                      </span>
                    )}
                  </span>
                  <FiChevronRight
                    className="h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                </Link>
              ))}

              <div className="pt-3 border-t border-slate-100">
                <a
                  href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20want%20to%20order"
                  data-whatsapp-link=""
                  data-whatsapp-text="Hi Vape Shop Delhi, I want to order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#001c5c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#c20117] transition-colors"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* Wishlist Slide-Over Drawer */}
      {isWishlistOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Wishlist"
          onClick={() => setIsWishlistOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2">
                <FiHeart className="h-5 w-5 text-[#c20117]" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#001c5c]">
                  Wishlist ({wishlistCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                aria-label="Close wishlist"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:text-[#c20117] cursor-pointer"
              >
                <FiX className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {wishlist.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <FiHeart
                    className="mx-auto h-10 w-10 text-slate-300"
                    aria-hidden="true"
                  />
                  <p className="text-base font-bold text-[#001c5c]">
                    Your wishlist is empty
                  </p>
                  <p className="text-sm text-slate-500">
                    Save your favorite vapes and pod kits here for quick ordering.
                  </p>
                </div>
              ) : (
                wishlist.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3.5"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={48}
                          height={48}
                          className="h-12 w-12 shrink-0 rounded-xl object-cover border border-slate-100"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#001c5c]">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          ₹{item.price.toLocaleString("en-IN")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          addToCart(item, true);
                          removeFromWishlist(item.id);
                        }}
                        className="rounded-full bg-[#001c5c] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#c20117] transition-colors cursor-pointer"
                      >
                        Move to Bag
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(item.id)}
                        aria-label={`Remove ${item.name} from wishlist`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:text-[#c20117] cursor-pointer"
                      >
                        <FiTrash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Shopping Bag Slide-Over Drawer */}
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
          onClick={() => setIsCartOpen(false)}
        >
          <div
            className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div className="flex items-center gap-2">
                <FiShoppingBag
                  className="h-5 w-5 text-[#001c5c]"
                  aria-hidden="true"
                />
                <h2 className="text-lg font-extrabold text-[#001c5c]">
                  Your Bag ({cartCount})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 text-slate-600 hover:text-[#c20117] cursor-pointer"
              >
                <FiX className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {cart.length === 0 ? (
                <div className="py-12 text-center space-y-3">
                  <FiShoppingBag
                    className="mx-auto h-10 w-10 text-slate-300"
                    aria-hidden="true"
                  />
                  <p className="text-base font-bold text-[#001c5c]">
                    Your shopping bag is empty
                  </p>
                  <p className="text-sm text-slate-500">
                    Use the live search bar or browse our collections to add
                    items for 2-hour Delhi delivery.
                  </p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 p-3.5"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      {item.image && (
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={48}
                          height={48}
                          className="h-12 w-12 shrink-0 rounded-xl object-cover border border-slate-100"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-[#001c5c]">
                          {item.name}
                        </p>
                        <p className="text-xs text-slate-500">
                          ₹{item.price.toLocaleString("en-IN")} each
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center rounded-full border border-slate-200 bg-slate-50">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-slate-700 hover:text-[#c20117] cursor-pointer"
                        >
                          <FiMinus className="h-3 w-3" aria-hidden="true" />
                        </button>
                        <span className="w-6 text-center text-xs font-bold text-[#001c5c]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-7 w-7 items-center justify-center text-slate-700 hover:text-[#001c5c] cursor-pointer"
                        >
                          <FiPlus className="h-3 w-3" aria-hidden="true" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 hover:text-[#c20117] cursor-pointer"
                      >
                        <FiTrash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-slate-200 bg-slate-50 p-5 space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-slate-600">
                    Estimated Subtotal
                  </span>
                  <span className="text-lg font-extrabold text-[#001c5c]">
                    ₹{cartSubtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={buildCartWhatsAppUrl()}
                    data-whatsapp-link=""
                    data-whatsapp-text={buildCartWhatsAppText()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#c20117] px-5 py-3 text-sm font-semibold text-white hover:bg-[#001c5c] transition-colors"
                  >
                    <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                    <span>Order Bag on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="rounded-full border border-slate-300 bg-white px-4 py-3 text-xs font-semibold text-slate-600 hover:text-[#c20117] transition-colors cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
