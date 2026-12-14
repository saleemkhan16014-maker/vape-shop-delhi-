import Link from "next/link";
import {
  FiAward,
  FiTruck,
  FiShield,
  FiZap,
  FiCheckCircle,
  FiArrowRight,
} from "react-icons/fi";

const TRUST_FEATURES = [
  {
    id: "delhi-delivery",
    icon: FiTruck,
    title: "Same-Day Delhi Delivery",
    description: "Express 2-hr dispatch across Delhi NCR",
  },
  {
    id: "genuine-qr",
    icon: FiShield,
    title: "100% Genuine QR",
    description: "Scratch & verify official brand seal",
  },
  {
    id: "instant-upi",
    icon: FiZap,
    title: "Instant UPI & COD",
    description: "Fast, discreet & hassle-free checkout",
  },
  {
    id: "adults-only",
    icon: FiCheckCircle,
    title: "21+ Adults Only",
    description: "Trusted Vape Shop Delhi store",
  },
];

export default function TrustHighlights() {
  return (
    <section
      id="delivery"
      aria-labelledby="delhi-trust-heading"
      className="section-spacing bg-white border-b border-slate-100"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: SEO Badge, Heading & Delhi NCR Copy */}
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#001c5c] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-xs">
              <FiAward className="h-3.5 w-3.5 text-[#ffccd2]" aria-hidden="true" />
              <span>Vape Shop Delhi</span>
            </div>

            <h1
              id="delhi-trust-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
            >
              Vape Shop Delhi &mdash;{" "}
              <span className="text-[#c20117]">Best Online Vape Store</span> in
              Delhi NCR
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Looking for a trusted{" "}
              <strong className="font-semibold text-[#001c5c]">
                vape shop in Delhi
              </strong>
              ? Order 100% genuine, scratch-QR verified{" "}
              <Link
                href="/collections/disposables"
                className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]"
              >
                disposable vapes
              </Link>
              ,{" "}
              <Link
                href="/collections/pod-mod-kits"
                className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]"
              >
                refillable pod systems
              </Link>
              , IQOS ILUMA kits, and imported nicotine salts from{" "}
              <strong className="font-semibold text-[#001c5c]">
                Vape Shop Delhi
              </strong>{" "}
              with 45&ndash;120 minute discreet delivery, Cash on Delivery, and
              UPI across South Delhi, Connaught Place, Dwarka, Gurugram, and
              Noida.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Link
                href="/vape-price-list-delhi"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#c20117] px-4 py-2 text-xs font-bold text-white hover:bg-[#001c5c] transition-colors"
              >
                <span>2026 Delhi Price List</span>
                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/delhi-delivery"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-[#001c5c] hover:border-[#001c5c] transition-colors"
              >
                <span>36 Delhi NCR Hubs</span>
              </Link>
              <Link
                href="/qr-verification-guide"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-bold text-[#001c5c] hover:border-[#001c5c] transition-colors"
              >
                <span>QR Authenticity Check</span>
              </Link>
            </div>
          </div>

          {/* Right Column: 2x2 Feature Cards (2-col on mobile as well) */}
          <div className="lg:col-span-6">
            <h2 className="sr-only">Vape Shop Delhi Store Highlights</h2>
            <ul className="grid grid-cols-2 gap-2.5 sm:gap-4">
              {TRUST_FEATURES.map((feature) => {
                const Icon = feature.icon;
                return (
                  <li key={feature.id}>
                    <article className="group flex h-full flex-col sm:flex-row items-start gap-2.5 sm:gap-3.5 rounded-xl sm:rounded-2xl border border-slate-200/90 bg-white p-3 sm:p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#001c5c]/30 hover:shadow-md">
                      <div className="flex h-9 w-9 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-[#001c5c] text-white transition-colors group-hover:bg-[#c20117]">
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs sm:text-base font-bold text-[#001c5c] leading-snug">
                          {feature.title}
                        </h3>
                        <p className="mt-0.5 text-[11px] sm:text-sm text-slate-500 leading-snug">
                          {feature.description}
                        </p>
                      </div>
                    </article>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
