"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { FiSearch, FiMapPin, FiClock, FiArrowRight, FiX } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import { DELHI_LOCATIONS } from "@/data/locations";

const QUICK_CHIPS = [
  { label: "110016 Hauz Khas", query: "110016" },
  { label: "110001 Connaught Place", query: "110001" },
  { label: "110075 Dwarka", query: "110075" },
  { label: "122002 Gurugram", query: "122002" },
  { label: "201301 Noida Sec 18", query: "201301" },
  { label: "110085 Rohini", query: "110085" },
  { label: "110092 East Delhi", query: "110092" },
  { label: "110027 Rajouri Garden", query: "110027" },
];

export default function DelhiPincodeFinder() {
  const [query, setQuery] = useState("");

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DELHI_LOCATIONS.slice(0, 6);
    return DELHI_LOCATIONS.filter(
      (loc) =>
        loc.name.toLowerCase().includes(q) ||
        loc.shortName.toLowerCase().includes(q) ||
        loc.areas.toLowerCase().includes(q) ||
        loc.landmarks.toLowerCase().includes(q) ||
        loc.hub.toLowerCase().includes(q) ||
        loc.pincodes.some((pin) => pin.includes(q))
    ).slice(0, 6);
  }, [query]);

  return (
    <div className="rounded-2xl border border-[#001c5c]/15 bg-white p-5 sm:p-7 shadow-xs space-y-5">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg sm:text-xl font-extrabold text-[#001c5c]">
            Check Your Delhi NCR Pincode &amp;{" "}
            <span className="text-[#c20117]">Metro Hub ETA</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-600">
            Enter your pincode (e.g. 110016), area, or nearest Delhi Metro station to find your fastest express hub.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
          <FiClock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>45&ndash;120 Min Dispatch Active</span>
        </span>
      </div>

      {/* Search Input */}
      <div className="relative">
        <FiSearch
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Type Delhi pincode (110016), area (Saket, Dwarka, Gurgaon), or Metro..."
          aria-label="Search Delhi NCR pincode, area, or Metro station"
          className="w-full rounded-full border border-slate-200 bg-slate-50 py-3 pl-11 pr-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#001c5c] focus:bg-white focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear pincode search"
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#c20117] cursor-pointer"
          >
            <FiX className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Quick Pincode Chips */}
      <div className="flex flex-wrap gap-2">
        {QUICK_CHIPS.map((chip) => (
          <button
            key={chip.query}
            type="button"
            onClick={() => setQuery(chip.query)}
            className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
              query.trim() === chip.query
                ? "bg-[#001c5c] text-white"
                : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-[#001c5c] hover:text-[#001c5c]"
            }`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Results */}
      {matches.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-center space-y-2.5">
          <p className="text-sm font-bold text-[#001c5c]">
            All Delhi NCR pincodes are serviceable via WhatsApp Dispatch!
          </p>
          <p className="text-xs text-slate-600">
            Message your exact pincode &ldquo;{query}&rdquo; on WhatsApp for instant same-day rider confirmation.
          </p>
          <a
            href={`https://wa.me/917404563603?text=${encodeURIComponent(
              `Hi Vape Shop Delhi, please confirm same-day delivery ETA for ${query}`
            )}`}
            data-whatsapp-link=""
            data-whatsapp-text={`Hi Vape Shop Delhi, please confirm same-day delivery ETA for ${query}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#c20117] px-5 py-2 text-xs font-bold text-white hover:bg-[#001c5c] transition-colors"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            <span>Check Pincode on WhatsApp</span>
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((loc) => (
            <div
              key={loc.slug}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 space-y-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/delhi-delivery/${loc.slug}`}
                    className="text-sm font-extrabold text-[#001c5c] hover:text-[#c20117] transition-colors"
                  >
                    Vape Shop {loc.shortName}
                  </Link>
                  <span className="shrink-0 rounded-full bg-[#c20117]/10 px-2 py-0.5 text-[11px] font-bold text-[#c20117]">
                    {loc.time}
                  </span>
                </div>
                <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-600">
                  <FiMapPin className="h-3 w-3 shrink-0 text-[#c20117]" aria-hidden="true" />
                  <span className="truncate">{loc.hub}</span>
                </p>
                <p className="text-[11px] text-slate-500">
                  Pincodes: {loc.pincodes.join(", ")}
                </p>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200/80 pt-2.5 text-xs font-bold">
                <Link
                  href={`/delhi-delivery/${loc.slug}`}
                  className="inline-flex items-center gap-1 text-[#001c5c] hover:text-[#c20117]"
                >
                  <span>Open Hub</span>
                  <FiArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <a
                  href={`https://wa.me/917404563603?text=${encodeURIComponent(
                    `Hi Vape Shop Delhi, I want same-day delivery in ${loc.name}`
                  )}`}
                  data-whatsapp-link=""
                  data-whatsapp-text={`Hi Vape Shop Delhi, I want same-day delivery in ${loc.name}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#c20117] hover:text-[#001c5c]"
                >
                  <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Order</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
