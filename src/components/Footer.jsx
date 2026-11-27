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

const VAPE_CATEGORIES = [
  { label: "Disposable Vapes", href: "/#collections" },
  { label: "Heated Tobacco Kits (IQOS)", href: "/#collections" },
  { label: "Refillable Pod & Mod Kits", href: "/#collections" },
  { label: "Nicotine Salts & VGOD", href: "/#collections" },
  { label: "Vape Guides & Blog", href: "/blog" },
];

const DELHI_AREAS = [
  { label: "Vape Delivery South Delhi", href: "/delhi-delivery#south-delhi" },
  {
    label: "Vape Delivery Connaught Place",
    href: "/delhi-delivery#connaught-place",
  },
  { label: "Vape Store Dwarka", href: "/delhi-delivery#dwarka" },
  { label: "Vape Delivery Gurugram", href: "/delhi-delivery#gurugram" },
  { label: "Vape Delivery Noida", href: "/delhi-delivery#noida" },
  { label: "Vape Delivery Rohini", href: "/delhi-delivery#rohini" },
];

const OFFICIAL_BRANDS = [
  { label: "ELFBAR", href: "/vapes/elfbar-ice-king-40k-puffs" },
  { label: "IGET", href: "/vapes/iget-move-b50000-blueberry-raspberry-ice" },
  { label: "IQOS ILUMA", href: "/vapes/iqos-iluma-i-prime-kit" },
  { label: "VGOD", href: "/vapes/vgod-cubano-black-tobacco-60w-kit" },
  { label: "ELFBAR Raya D3", href: "/vapes/elfbar-raya-d3-pro-30k-black-gold" },
  { label: "ELFBAR Sobo 40K", href: "/vapes/elfbar-raya-sobo-40k-gold-edition" },
  { label: "IGET B5000", href: "/vapes/iget-b5000-blueberry-ice-40k" },
  { label: "Pro Tube 60W", href: "/vapes/refillable-sub-ohm-vape-pen-kit-60w" },
];

const SEO_KEYWORDS = [
  "#vapeshopdelhi",
  "#vapestoreindelhi",
  "#buyvapeonlinedelhi",
  "#disposablevapedelhi",
  "#vapedeliverydelhi",
  "#vapeshopnearmedelhi",
  "#vapeshopsouthdelhi",
  "#vapeshopconnaughtplace",
  "#vapeshopdwarka",
  "#vapeshopgurugram",
  "#vapeshopnoida",
  "#vapeshoprohini",
  "#elfbariceking40kdelhi",
  "#elfbarrayad3delhi",
  "#igetmoveb50000delhi",
  "#igetb5000delhi",
  "#iqosilumaidelhi",
  "#vgodcubanodelhi",
  "#nicotinesaltsdelhi",
  "#podkitsdelhi",
  "#cashondeliveryvapedelhi",
  "#samedayvapedeliverydelhi",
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
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-white hover:text-[#ff8a95] transition-colors"
                >
                  WhatsApp: +91 74045 63603 (Chat &amp; Order)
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
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Vape Categories
            </h2>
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
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Delhi NCR Express Areas
            </h2>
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
            <h2 className="text-xs font-bold uppercase tracking-wider text-white">
              Official Brands In-Store
            </h2>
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

        {/* Popular Searches & Local SEO Keywords */}
        <div className="border-t border-white/15 pt-7 space-y-3.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-white/90">
            Popular Searches &amp; Local Keywords in Delhi:
          </h2>
          <div className="flex flex-wrap gap-2">
            {SEO_KEYWORDS.map((keyword) => (
              <Link
                key={keyword}
                href="/#collections"
                className="rounded-md border border-white/15 bg-[#001444] px-2.5 py-1 text-[11px] sm:text-xs text-white/80 hover:border-white/40 hover:text-white transition-colors"
              >
                {keyword}
              </Link>
            ))}
          </div>
        </div>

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
            <Link href="/blog" className="hover:text-white transition-colors">
              Vaping Guides &amp; Blog
            </Link>
            <span aria-hidden="true" className="text-white/30">
              |
            </span>
            <Link href="/#faq" className="hover:text-white transition-colors">
              FAQs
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
          </div>
        </div>
      </div>
    </footer>
  );
}
