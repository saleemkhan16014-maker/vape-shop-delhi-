import Link from "next/link";
import { FiMapPin, FiClock, FiArrowRight, FiCheckCircle } from "react-icons/fi";
import { DELHI_LOCATIONS } from "@/data/locations";

export default function DelhiLocationsSection() {
  return (
    <section
      id="delhi-locations"
      aria-labelledby="delhi-locations-grid-heading"
      className="section-spacing bg-slate-50/60 border-b border-slate-100"
    >
      <div className="site-container space-y-8 sm:space-y-10">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#001c5c]">
            <FiMapPin className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
            <span>{DELHI_LOCATIONS.length} Local Delhi NCR Dispatch Hubs</span>
          </div>

          <h2
            id="delhi-locations-grid-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#001c5c]"
          >
            Vape Shop Delhi Express Delivery Across{" "}
            <span className="text-[#c20117]">Delhi NCR</span>
          </h2>

          <p className="text-sm sm:text-base leading-relaxed text-slate-600">
            Select your neighborhood below for dedicated local pincode coverage,
            45&ndash;120 minute express dispatch windows, and live stock
            availability from <strong className="font-semibold text-[#001c5c]">Vape Shop Delhi</strong>.
          </p>
        </div>

        {/* 18 Location Hub Cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {DELHI_LOCATIONS.map((loc) => (
            <Link
              key={loc.slug}
              href={`/delhi-delivery/${loc.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#001c5c]/35 hover:shadow-md"
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-extrabold text-[#001c5c] group-hover:text-[#c20117] transition-colors">
                    Vape Shop {loc.shortName}
                  </h3>
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#c20117]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#c20117]">
                    <FiClock className="h-3 w-3" aria-hidden="true" />
                    <span>{loc.time}</span>
                  </span>
                </div>
                <p className="text-xs text-slate-500 line-clamp-2">{loc.areas}</p>
              </div>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5 text-xs font-semibold text-[#001c5c]">
                <span>Pincodes: {loc.pincodes.slice(0, 2).join(", ")}</span>
                <span className="inline-flex items-center gap-1 text-[#c20117]">
                  <span>Explore Hub</span>
                  <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Structured SEO Guide for "Vape Shop Delhi" */}
        <article className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 space-y-5">
          <div className="space-y-2">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#001c5c]">
              Complete Guide to Buying Original Vapes at{" "}
              <span className="text-[#c20117]">Vape Shop Delhi</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Finding a reliable <strong>vape shop in Delhi</strong> with
              authentic, fresh-batch inventory can be challenging. Vape Shop
              Delhi solves this by operating a hyperlocal network of 18 dispatch
              hubs covering South Delhi, Central Delhi, West Delhi, North &amp;
              East Delhi, Gurugram, Noida, Faridabad, and Ghaziabad. Every
              device is factory-sealed and verifiable via official manufacturer
              scratch-QR codes before you pay.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3 pt-1">
            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#001c5c]">
                <FiCheckCircle className="h-4 w-4 text-[#c20117]" aria-hidden="true" />
                <span>Original Brands in Stock</span>
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                Shop genuine{" "}
                <Link href="/collections/disposables" className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]">
                  disposable vapes
                </Link>{" "}
                (ELFBAR Ice King 40K, Raya D3, IGET Move 50K, Lost Mary MT35000,
                Nasty Bolt),{" "}
                <Link href="/collections/pod-mod-kits" className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]">
                  refillable pod kits
                </Link>{" "}
                (Uwell Caliburn, Vaporesso, VOOPOO, Geekvape), and{" "}
                <Link href="/collections/heated-devices" className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]">
                  IQOS ILUMA i
                </Link>{" "}
                kits.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#001c5c]">
                <FiCheckCircle className="h-4 w-4 text-[#c20117]" aria-hidden="true" />
                <span>2-Hour Same-Day Delivery</span>
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                Skip multi-day courier delays. Orders confirmed between 10:00
                AM and 11:30 PM are dispatched from our nearest Delhi NCR rider
                hub in{" "}
                <Link href="/delhi-delivery/south-delhi" className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]">
                  South Delhi
                </Link>
                ,{" "}
                <Link href="/delhi-delivery/connaught-place" className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]">
                  Connaught Place
                </Link>
                ,{" "}
                <Link href="/delhi-delivery/dwarka" className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]">
                  Dwarka
                </Link>
                ,{" "}
                <Link href="/delhi-delivery/gurugram" className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]">
                  Gurugram
                </Link>
                , and{" "}
                <Link href="/delhi-delivery/noida" className="font-semibold text-[#001c5c] underline decoration-[#c20117]/40 hover:text-[#c20117]">
                  Noida
                </Link>
                .
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#001c5c]">
                <FiCheckCircle className="h-4 w-4 text-[#c20117]" aria-hidden="true" />
                <span>Discreet Packaging &amp; COD</span>
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600">
                Every Vape Shop Delhi parcel arrives in plain, unbranded,
                tamper-evident packaging with Cash on Delivery (COD) and instant
                UPI support. Strictly for adult customers aged 21+.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
