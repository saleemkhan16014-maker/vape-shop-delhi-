import Link from "next/link";
import {
  FiShield,
  FiCheckCircle,
  FiMapPin,
  FiArrowRight, 
} from "react-icons/fi";

import { FaWhatsapp } from "react-icons/fa";
 

const ABOUT_PILLARS = [
  "100% Factory-Sealed & Scratch-QR Verified Stock",
  "Discreet Same-Day Doorstep Dispatch Across Delhi NCR",
  "Fresh Batches of Disposables, Pod Kits & Nicotine Salts",
];

const STORE_METRICS = [
  { value: "100%", label: "QR-Verified Original" },
  { value: "2 Hrs", label: "Express Delhi Dispatch" },
  { value: "7 Days", label: "10 AM – 11:30 PM" },
  { value: "21+", label: "Adult-Verified Store" },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-delhi-heading"
      className="section-spacing bg-white border-b border-slate-100"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Minimal SEO Narrative */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/15 bg-[#001c5c]/5 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>About Vape Shop Delhi</span>
            </div>

            <h2
              id="about-delhi-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
            >
              Delhi NCR&apos;s Reliable Destination for{" "}
              <span className="text-[#c20117]">Authentic Vapes</span>
            </h2>

            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600">
              <p>
                <strong className="font-semibold text-[#001c5c]">
                  Vape Shop Delhi
                </strong>{" "}
                was built for adult vapers who want genuine, factory-sealed
                devices without worrying about counterfeits or delayed shipping.
                Every disposable vape, refillable pod system, and nicotine salt
                in our catalog comes with an official manufacturer scratch-QR
                code for instant verification.
              </p>
              <p>
                Whether you are in South Delhi, Connaught Place, Dwarka,
                Rohini, Gurugram, or Noida, our dedicated local dispatch team
                ensures discreet packaging, fast same-day delivery, and live
                WhatsApp assistance 7 days a week.
              </p>
            </div>

            <ul className="space-y-2.5 pt-1">
              {ABOUT_PILLARS.map((point) => (
                <li
                  key={point}
                  className="flex items-center gap-2.5 text-sm font-medium text-slate-700"
                >
                  <FiCheckCircle
                    className="h-4 w-4 shrink-0 text-[#c20117]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20would%20like%20to%20know%20more"
                data-whatsapp-link=""
                data-whatsapp-text="Hi Vape Shop Delhi, I would like to know more"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#001c5c] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#c20117] transition-colors"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>Order on WhatsApp</span>
              </a>
              <Link
                href="/delhi-delivery"
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-[#001c5c] hover:border-[#001c5c] transition-colors"
              >
                <span>Check Delhi Coverage</span>
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Column: Minimal Metrics Card */}
          <div className="lg:col-span-5">
            <aside
              aria-label="Vape Shop Delhi store highlights"
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-6"
            >
              <div className="grid grid-cols-2 gap-4">
                {STORE_METRICS.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-200/80 bg-white p-4 sm:p-5 text-center shadow-2xs"
                  >
                    <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#001c5c]">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-slate-600">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#001c5c]/15 bg-white px-4 py-3.5 text-xs sm:text-sm">
                <div className="flex items-center gap-2.5 font-semibold text-[#001c5c]">
                  <FiMapPin
                    className="h-4 w-4 shrink-0 text-[#c20117]"
                    aria-hidden="true"
                  />
                  <span>Serving All Delhi NCR Zones</span>
                </div>
                <span className="rounded-full bg-[#c20117]/10 px-2.5 py-0.5 text-[11px] font-bold text-[#c20117]">
                  Same-Day
                </span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
