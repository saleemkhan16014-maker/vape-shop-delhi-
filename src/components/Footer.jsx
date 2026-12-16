import Image from "next/image";
import Link from "next/link";
import {
  FiMapPin,
  FiClock,
  FiChevronRight,
  FiExternalLink,
  FiAlertTriangle,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { DELHI_LOCATIONS } from "@/data/locations";

const VAPE_CATEGORIES = [
  { label: "Disposable Vapes Delhi", href: "/collections/disposables" },
  { label: "Heated Tobacco (IQOS)", href: "/collections/heated-devices" },
  { label: "Pod & Mod Kits Delhi", href: "/collections/pod-mod-kits" },
  { label: "Nicotine Salts & VGOD", href: "/collections/nic-salts-kits" },
  { label: "Coils & Replacement Pods", href: "/collections/coils-pods" },
  { label: "All 40 Vapes Catalog", href: "/vapes" },
];

const DELHI_AREAS = [
  { label: "Vape Shop South Delhi", href: "/delhi-delivery/south-delhi" },
  {
    label: "Vape Shop Connaught Place",
    href: "/delhi-delivery/connaught-place",
  },
  { label: "Vape Shop Dwarka", href: "/delhi-delivery/dwarka" },
  { label: "Vape Shop Gurugram", href: "/delhi-delivery/gurugram" },
  { label: "Vape Shop Noida", href: "/delhi-delivery/noida" },
  { label: "Vape Shop Rohini", href: "/delhi-delivery/rohini" },
];

const OFFICIAL_BRANDS = [
  { label: "ELFBAR", href: "/brands/elfbar" },
  { label: "IGET", href: "/brands/iget" },
  { label: "Lost Mary", href: "/brands/lost-mary" },
  { label: "IQOS ILUMA", href: "/brands/iqos" },
  { label: "Uwell Caliburn", href: "/brands/uwell" },
  { label: "Nasty Bolt", href: "/brands/nasty" },
  { label: "Vaporesso", href: "/brands/vaporesso" },
  { label: "VOOPOO", href: "/brands/voopoo" },
  { label: "Geekvape", href: "/brands/geekvape" },
  { label: "VGOD", href: "/brands/vgod" },
];

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="w-full bg-[#001c5c] text-white border-t border-[#001444]">
      <div className="site-container py-10 sm:py-12 lg:py-14 space-y-8">
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Brand & Direct Contact */}
          <div className="lg:col-span-4 space-y-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-xs"
              aria-label="Vape Shop Delhi Home"
            >
              <Image
                src="/logo.png"
                alt="Vape Shop Delhi official logo - Authentic vape store in Delhi NCR"
                width={220}
                height={56}
                className="h-11 sm:h-12 w-auto object-contain"
              />
            </Link>

            <p className="text-xs sm:text-sm leading-relaxed text-white/85">
              <strong className="font-bold text-white">Vape Shop Delhi</strong>{" "}
              &mdash; Delhi NCR&apos;s trusted destination for authentic
              disposable vapes, heated tobacco kits, refillable pod systems, and
              imported nic salts with 100% discreet packaging.
            </p>

            <address className="not-italic space-y-2.5 text-xs sm:text-sm text-white/90">
              <p className="flex items-start gap-2.5">
                <FiMapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8a95]"
                  aria-hidden="true"
                />
                <span>
                  Coverage: South Delhi, Connaught Place, Dwarka, Gurugram,
                  Noida &amp; All Delhi NCR
                </span>
              </p>
              <p className="flex items-center gap-2.5">
                <FaWhatsapp
                  className="h-4 w-4 shrink-0 text-[#ff8a95]"
                  aria-hidden="true"
                />
                <a
                  href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20want%20to%20order"
                  data-whatsapp-link=""
                  data-whatsapp-text="Hi Vape Shop Delhi, I want to order"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-[#ff8a95] transition-colors"
                >
                  WhatsApp: <span data-phone="">+91 74045 63603</span> (Chat &amp; Order)
                </a>
              </p>
              <p className="flex items-center gap-2.5">
                <FiClock
                  className="h-4 w-4 shrink-0 text-[#ff8a95]"
                  aria-hidden="true"
                />
                <span>10:00 AM &ndash; 11:30 PM (All 7 Days Open)</span>
              </p>
            </address>
          </div>

          {/* Column 2: Vape Categories */}
          <nav aria-label="Vape categories" className="lg:col-span-2 space-y-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Vape Categories
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {VAPE_CATEGORIES.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
                  >
                    <FiChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-[#c20117]"
                      aria-hidden="true"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 3: Delhi NCR Express Areas */}
          <nav
            aria-label="Delhi NCR express delivery areas"
            className="lg:col-span-3 space-y-3.5"
          >
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Delhi NCR Express Areas
            </p>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              {DELHI_AREAS.map((area) => (
                <li key={area.label}>
                  <Link
                    href={area.href}
                    className="inline-flex items-center gap-1.5 text-white/80 hover:text-white transition-colors"
                  >
                    <FiChevronRight
                      className="h-3.5 w-3.5 shrink-0 text-[#c20117]"
                      aria-hidden="true"
                    />
                    <span>{area.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Column 4: Official Brands In-Store */}
          <div className="lg:col-span-3 space-y-3.5">
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Official Brands In-Store
            </p>
            <div className="flex flex-wrap gap-2">
              {OFFICIAL_BRANDS.map((brand) => (
                <Link
                  key={brand.label}
                  href={brand.href}
                  className="rounded-lg border border-white/15 bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90 hover:border-[#c20117] hover:bg-[#c20117] transition-colors"
                >
                  {brand.label}
                </Link>
              ))}
            </div>
            <div className="pt-1">
              <a
                href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20need%20live%20support"
                data-whatsapp-link=""
                data-whatsapp-text="Hi Vape Shop Delhi, I need live support"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#ff8a95] hover:text-white transition-colors"
              >
                <span>Live WhatsApp Support</span>
                <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* All Delhi NCR Location Delivery Hubs */}
        <nav
          aria-label="All Delhi NCR delivery hubs"
          className="border-t border-white/15 pt-7 space-y-3.5"
        >
          <p className="text-xs font-bold uppercase tracking-wider text-white/90">
            Same-Day Vape Delivery Hubs Across Delhi NCR ({DELHI_LOCATIONS.length} Zones):
          </p>
          <div className="flex flex-wrap gap-2">
            {DELHI_LOCATIONS.map((loc) => (
              <Link
                key={loc.slug}
                href={`/delhi-delivery/${loc.slug}`}
                className="rounded-md border border-white/15 bg-[#001444] px-2.5 py-1 text-[11px] sm:text-xs text-white/85 hover:border-white/40 hover:text-white transition-colors"
              >
                Vape Shop {loc.shortName}
              </Link>
            ))}
          </div>
        </nav>

        {/* Age Warning Notice */}
        <div
          role="note"
          aria-label="Age restriction and health warning"
          className="rounded-xl border border-[#c20117]/70 bg-[#001444] p-4 sm:p-5"
        >
          <p className="flex items-start gap-3 text-xs sm:text-sm leading-relaxed text-white/85">
            <FiAlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[#ff8a95]"
              aria-hidden="true"
            />
            <span>
              <strong className="font-bold text-white">
                AGE WARNING (21+ ONLY):
              </strong>{" "}
              Nicotine is an addictive chemical. Electronic cigarettes, pod
              systems, and vape e-liquids are strictly for adult smokers and
              existing vapers aged 21 and older. Not intended for use by
              non-smokers, pregnant or nursing women, or individuals with heart
              conditions. Keep out of reach of children and pets.
            </span>
          </p>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="border-t border-white/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/75">
          <p>&copy; {currentYear} Vape Shop Delhi. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/vapes" className="hover:text-white transition-colors">
              All Vapes
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link href="/brands" className="hover:text-white transition-colors">
              Brands
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href="/vape-price-list-delhi"
              className="hover:text-white transition-colors"
            >
              Price List
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href="/best-disposable-vape-in-delhi"
              className="hover:text-white transition-colors"
            >
              Best Disposables
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href="/same-day-vape-delivery-delhi"
              className="hover:text-white transition-colors"
            >
              Same-Day Delivery
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href="/disposable-vape-under-2000-delhi"
              className="hover:text-white transition-colors"
            >
              Under ₹2,000
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href="/qr-verification-guide"
              className="hover:text-white transition-colors"
            >
              QR Check
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link href="/blog" className="hover:text-white transition-colors">
              Vaping Guides &amp; Blog
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href="/delhi-delivery"
              className="hover:text-white transition-colors"
            >
              Delhi NCR Delivery
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link href="/about" className="hover:text-white transition-colors">
              About Us
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href="/privacy-policy"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link
              href="/refund-policy"
              className="hover:text-white transition-colors"
            >
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
