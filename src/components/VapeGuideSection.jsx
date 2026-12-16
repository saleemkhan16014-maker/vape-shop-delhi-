import Link from "next/link";
import { FiCheckCircle, FiShield, FiArrowRight } from "react-icons/fi";
import { DELHI_LOCATIONS } from "@/data/locations";

const ZONE_DELIVERY_MATRIX = [
  {
    zone: "South Delhi",
    slug: "south-delhi",
    areas: "Hauz Khas, Saket, GK-1 & GK-2, Defence Colony, Vasant Vihar, Lajpat Nagar",
    eta: "45–75 Mins",
    payment: "COD & UPI",
  },
  {
    zone: "Central Delhi",
    slug: "central-delhi",
    areas: "Connaught Place (CP), Khan Market, Karol Bagh, Patel Nagar, Paharganj",
    eta: "45–75 Mins",
    payment: "COD & UPI",
  },
  {
    zone: "West Delhi",
    slug: "west-delhi",
    areas: "Dwarka, Rajouri Garden, Punjabi Bagh, Janakpuri, Tilak Nagar, Paschim Vihar",
    eta: "45–90 Mins",
    payment: "COD & UPI",
  },
  {
    zone: "East Delhi",
    slug: "east-delhi",
    areas: "Mayur Vihar, Preet Vihar, Laxmi Nagar, Patparganj, Vivek Vihar, Shahdara",
    eta: "60–90 Mins",
    payment: "COD & UPI",
  },
  {
    zone: "North Delhi",
    slug: "north-delhi",
    areas: "Civil Lines, Model Town, Kamla Nagar, Mukherjee Nagar, Pitampura, Rohini",
    eta: "45–90 Mins",
    payment: "COD & UPI",
  },
  {
    zone: "Gurugram & Noida NCR",
    slug: "delhi-ncr",
    areas: "DLF Cyber City, Golf Course Rd, Noida Sec 18 & 62, Greater Noida, Faridabad, Ghaziabad",
    eta: "45–120 Mins",
    payment: "COD & UPI",
  },
];

export default function VapeGuideSection() {
  return (
    <section
      id="vape-shop-delhi-guide"
      aria-labelledby="vape-shop-delhi-guide-heading"
      className="section-spacing bg-white border-b border-slate-100"
    >
      <div className="site-container">
        <article className="mx-auto max-w-5xl space-y-8">
          <header className="space-y-3 border-b border-slate-100 pb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>Delhi NCR Buyer&apos;s Guide &bull; Verified 2026</span>
            </div>
            <h2
              id="vape-shop-delhi-guide-heading"
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#001c5c]"
            >
              Vape Shop Delhi: Complete Guide to Buying{" "}
              <span className="text-[#c20117]">Original Vapes in Delhi NCR</span>
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              Searching for a genuine <strong>vape shop in Delhi</strong> where every device is
              factory-sealed and delivered the same day?{" "}
              <strong className="text-[#001c5c]">Vape Shop Delhi</strong> operates{" "}
              {DELHI_LOCATIONS.length} hyperlocal rider hubs across Delhi, Gurugram, Noida,
              Faridabad, and Ghaziabad—delivering scratch-QR verified disposables, refillable pod
              kits, IQOS heated tobacco devices, and UK nicotine salts in 45&ndash;120 minutes.
            </p>
          </header>

          {/* Structured Category Overview */}
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#001c5c]">
              1. Authentic Vape Categories Stocked at Vape Shop Delhi
            </h3>
            <dl className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-1.5">
                <dt className="text-sm sm:text-base font-bold text-[#001c5c]">
                  <Link href="/collections/disposables" className="hover:text-[#c20117]">
                    High-Puff Disposable Vapes in Delhi &rarr;
                  </Link>
                </dt>
                <dd className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  Fresh-batch ELFBAR Ice King 40K, Raya D3 Pro, IGET Move B50000, Lost Mary MT35000
                  Turbo, and Nasty Bolt 50K with USB-C fast charging and digital e-liquid screens.
                </dd>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-1.5">
                <dt className="text-sm sm:text-base font-bold text-[#001c5c]">
                  <Link href="/collections/pod-mod-kits" className="hover:text-[#c20117]">
                    Refillable Pod Systems &amp; Mod Kits &rarr;
                  </Link>
                </dt>
                <dd className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  Long-term value hardware from Uwell Caliburn (G5, G4 Mini, G3 Pro), Vaporesso
                  Armour G, VOOPOO Argus G2 Mini, Geekvape B60 Aegis Boost 2, and SMOK Priv N19.
                </dd>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-1.5">
                <dt className="text-sm sm:text-base font-bold text-[#001c5c]">
                  <Link href="/collections/heated-devices" className="hover:text-[#c20117]">
                    IQOS ILUMA i Heated Tobacco Devices &rarr;
                  </Link>
                </dt>
                <dd className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  Bladeless SMARTCORE Induction IQOS ILUMA i Prime and IQOS ILUMA i One editions with
                  zero ash, zero blade cleaning, and discreet plain-box Delhi NCR delivery.
                </dd>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 space-y-1.5">
                <dt className="text-sm sm:text-base font-bold text-[#001c5c]">
                  <Link href="/collections/nic-salts-kits" className="hover:text-[#c20117]">
                    Nicotine Salts, E-Liquids &amp; Replacement Coils &rarr;
                  </Link>
                </dt>
                <dd className="text-xs sm:text-sm leading-relaxed text-slate-600">
                  Smooth 50/50 VG/PG VGOD Cubano Black Tobacco salts and authentic{" "}
                  <Link href="/collections/coils-pods" className="font-semibold text-[#001c5c] underline">
                    replacement pods &amp; coils
                  </Link>{" "}
                  delivered across Delhi NCR in 2 hours.
                </dd>
              </div>
            </dl>
          </div>

          {/* Semantic Zone Coverage Table */}
          <div className="space-y-3">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#001c5c]">
              2. Delhi NCR Same-Day Vape Delivery Zones &amp; Timings
            </h3>
            <p className="text-xs sm:text-sm text-slate-600">
              All local orders placed between <strong>10:00 AM and 11:30 PM</strong> qualify for
              point-to-point rider dispatch across Delhi NCT, Haryana NCR, and UP NCR:
            </p>
            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-[#001c5c] text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold">Delhi NCR Zone</th>
                    <th scope="col" className="px-4 py-3 font-bold">Major Neighborhoods Covered</th>
                    <th scope="col" className="px-4 py-3 font-bold">Delivery ETA</th>
                    <th scope="col" className="px-4 py-3 font-bold">Payment</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {ZONE_DELIVERY_MATRIX.map((row) => (
                    <tr key={row.slug} className="hover:bg-slate-50/70">
                      <td className="px-4 py-3 font-bold text-[#001c5c] whitespace-nowrap">
                        <Link
                          href={`/delhi-delivery/${row.slug}`}
                          className="hover:text-[#c20117] underline decoration-[#c20117]/30"
                        >
                          {row.zone}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-slate-600">{row.areas}</td>
                      <td className="px-4 py-3 font-semibold text-[#c20117] whitespace-nowrap">
                        {row.eta}
                      </td>
                      <td className="px-4 py-3 font-semibold text-emerald-700 whitespace-nowrap">
                        {row.payment}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3-Point Authenticity Checklist */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-[#001c5c]">
              3. How to Verify Original Vapes Before Paying in Delhi
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#c20117]" aria-hidden="true" />
                <span>
                  <strong className="text-[#001c5c]">Inspect Outer Factory Seal:</strong> Confirm the
                  cellophane shrink-wrap and batch code are intact with zero signs of resealing.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#c20117]" aria-hidden="true" />
                <span>
                  <strong className="text-[#001c5c]">Scratch &amp; Scan Official QR Hologram:</strong>{" "}
                  Verify the code directly on the manufacturer&apos;s official portal (elfbar.com,
                  lostmary.com, myuwell.com) for a 1st-time authenticity check.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#c20117]" aria-hidden="true" />
                <span>
                  <strong className="text-[#001c5c]">Complete COD or UPI Payment (21+ Only):</strong>{" "}
                  Pay our rider via Cash on Delivery or UPI once satisfied—strictly for adult buyers
                  aged 21+.
                </span>
              </li>
            </ul>
            <div className="flex flex-wrap gap-3 pt-1 text-xs font-bold">
              <Link
                href="/qr-verification-guide"
                className="inline-flex items-center gap-1 text-[#c20117] hover:underline"
              >
                <span>Read Full QR Verification Guide</span>
                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/best-disposable-vape-in-delhi"
                className="inline-flex items-center gap-1 text-[#001c5c] hover:underline"
              >
                <span>Best Disposable Vapes 2026</span>
                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/vape-price-list-delhi"
                className="inline-flex items-center gap-1 text-[#001c5c] hover:underline"
              >
                <span>Compare All 40 Prices</span>
                <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
