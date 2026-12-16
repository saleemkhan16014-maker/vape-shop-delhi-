"use client";

import { useState } from "react";
import { FaStar, FaWhatsapp } from "react-icons/fa";
import { FiCheckCircle, FiChevronDown, FiChevronUp } from "react-icons/fi";

const REVIEWS = [
  {
    id: 1,
    device: "Elfbar BC5000",
    quote:
      "Ordered the Elfbar BC5000 Grape Energy around 3 PM and received it in Hauz Khas by 4:45 PM. Scanned the QR code on the box and it verified 100% genuine on the official brand site. Best vape shop in Delhi!",
    name: "Rahul M.",
    initial: "R",
    location: "Hauz Khas, South Delhi",
    timeAgo: "Yesterday",
  },
  {
    id: 2,
    device: "Uwell Caliburn G3 Pro",
    quote:
      "Really smooth ordering experience on WhatsApp. The plain discreet packaging was tamper-proof and delivered within 2 hours to Connaught Place. Support answered my pod resistance questions quickly.",
    name: "Arjun K.",
    initial: "A",
    location: "Connaught Place, New Delhi",
    timeAgo: "2 days ago",
  },
  {
    id: 3,
    device: "Lost Mary MT35000",
    quote:
      "Liked the variety of devices in stock and how easy it was to order. The Lost Mary Turbo has crisp flavor and the smart screen tracks juice levels accurately. Delivery in Saket took under 90 minutes.",
    name: "Vikram S.",
    initial: "V",
    location: "Saket, South Delhi",
    timeAgo: "3 days ago",
  },
  {
    id: 4,
    device: "Nasty Bolt 50K",
    quote:
      "Living in Dwarka usually means waiting 24 to 48 hours for online orders, but Vape Shop Delhi delivered it to my apartment the exact same evening. 100% authentic and completely discreet packaging.",
    name: "Priya N.",
    initial: "P",
    location: "Dwarka, Sector 12",
    timeAgo: "4 days ago",
  },
  {
    id: 5,
    device: "Geekvape B60 Aegis Boost",
    quote:
      "The Geekvape B60 60W kit is built solid. Scratch-and-verify hologram was intact and genuine. Instant UPI payment and quick courier tracking on WhatsApp made checkout effortless.",
    name: "Rohan D.",
    initial: "R",
    location: "Cyber City, Gurugram",
    timeAgo: "5 days ago",
  },
  {
    id: 6,
    device: "Pod Salt UK Nic Salts",
    quote:
      "Finding original imported UK nicotine salts in Delhi NCR was frustrating until I found this store. Fresh batch, smooth 20mg throat hit, and doorstep delivery in Noida Sector 18 in under 2 hours.",
    name: "Sneha B.",
    initial: "S",
    location: "Sector 18, Noida",
    timeAgo: "6 days ago",
  },
  {
    id: 7,
    device: "IGET Moon K5000",
    quote:
      "Ordered two IGET Moon packs for the weekend. Sealed box, fresh manufacturing date, and zero leakage. Easily the most reliable vape delivery in West Delhi.",
    name: "Aditya T.",
    initial: "A",
    location: "Rajouri Garden, West Delhi",
    timeAgo: "1 week ago",
  },
  {
    id: 8,
    device: "Vaporesso XROS 4 Mini",
    quote:
      "Discreet packaging is a huge plus. The courier was professional, punctual, and verified age properly. The XROS 4 Mini delivers rich flavor with zero spit-back.",
    name: "Karthik R.",
    initial: "K",
    location: "Vasant Vihar, New Delhi",
    timeAgo: "1 week ago",
  },
  {
    id: 9,
    device: "Lost Mary BM6000",
    quote:
      "The Lost Mary BM6000 power display screen is super convenient. Arrived in Rohini within 2 hours on a Saturday evening. Top-notch service from Vape Shop Delhi!",
    name: "Manish G.",
    initial: "M",
    location: "Rohini, Sector 7",
    timeAgo: "1 week ago",
  },
  {
    id: 10,
    device: "VOOPOO Argus G2",
    quote:
      "Picked up the VOOPOO Argus G2 kit with extra pods. Packaging was pristine, genuine serial codes, and responsive WhatsApp updates throughout the delivery.",
    name: "Ananya P.",
    initial: "A",
    location: "Defence Colony, South Delhi",
    timeAgo: "2 weeks ago",
  },
  {
    id: 11,
    device: "Bang Box 30K Dual Switch",
    quote:
      "The dual flavor switch on Bang Box 30K is awesome. Switching between two fresh flavors on the fly works great, and same-day dispatch from their Delhi hub was super fast.",
    name: "Devendra S.",
    initial: "D",
    location: "Lajpat Nagar, South Delhi",
    timeAgo: "2 weeks ago",
  },
  {
    id: 12,
    device: "Uwell Caliburn G3 KOKO",
    quote:
      "Caliburn KOKO battery easily lasts me two full days on a single charge. Genuine replacement pods were also in stock. 10/10 shopping experience in GK.",
    name: "Siddharth V.",
    initial: "S",
    location: "Greater Kailash 1, Delhi",
    timeAgo: "2 weeks ago",
  },
  {
    id: 13,
    device: "Elfbar Ice King 30000",
    quote:
      "Adjustable cooling level on the Elfbar Ice King is a game changer for Delhi summers. Authentic QR sticker verified right on the spot before payment.",
    name: "Tarun B.",
    initial: "T",
    location: "Mayur Vihar, East Delhi",
    timeAgo: "2 weeks ago",
  },
  {
    id: 14,
    device: "SMOK Nord 5 Kit",
    quote:
      "Customer support is 10/10. Helped me choose the right 0.15ohm coils and tracked the rider live on WhatsApp so I got my order before leaving for the airport.",
    name: "Neha C.",
    initial: "N",
    location: "Karol Bagh, Central Delhi",
    timeAgo: "3 weeks ago",
  },
  {
    id: 15,
    device: "IGET Bar Plus 6000",
    quote:
      "Ordered replaceable pods along with the IGET Bar Plus device. Fair Delhi pricing without any compromise on originality. Cash on delivery worked smoothly.",
    name: "Akash L.",
    initial: "A",
    location: "Indirapuram, Ghaziabad NCR",
    timeAgo: "3 weeks ago",
  },
  {
    id: 16,
    device: "Nasty Fix Go 5000",
    quote:
      "Cush Man Mango flavor is spot-on and smooth. Received my sealed pack in Pitampura within two hours of confirming on WhatsApp.",
    name: "Gaurav J.",
    initial: "G",
    location: "Pitampura, North Delhi",
    timeAgo: "3 weeks ago",
  },
  {
    id: 17,
    device: "Vaporesso Luxe Q2",
    quote:
      "Clean leather finish and zero leak pods. Vape Shop Delhi always stocks the latest hardware rather than old clearance units.",
    name: "Divya M.",
    initial: "D",
    location: "Janakpuri, West Delhi",
    timeAgo: "1 month ago",
  },
  {
    id: 18,
    device: "Elfbar Raya D3 25000",
    quote:
      "Three power modes make the Raya D3 super versatile. Fast rider delivery to South Extension and polite service.",
    name: "Prateek S.",
    initial: "P",
    location: "South Extension, New Delhi",
    timeAgo: "1 month ago",
  },
  {
    id: 19,
    device: "Lost Mary MO20000 Pro",
    quote:
      "Ordered around lunchtime from my office near Chanakyapuri and had it in hand before the evening commute. 100% genuine vape store in Delhi.",
    name: "Varun K.",
    initial: "V",
    location: "Chanakyapuri, New Delhi",
    timeAgo: "1 month ago",
  },
  {
    id: 20,
    device: "Pod Salt Classic Tobacco",
    quote:
      "Best pricing in Delhi NCR without compromising on authenticity. Friendly WhatsApp support and rapid doorstep courier. Definitely my regular store now!",
    name: "Shreya T.",
    initial: "S",
    location: "Civil Lines, North Delhi",
    timeAgo: "1 month ago",
  },
];

const INITIAL_COUNT = 9;

export default function ReviewsSection() {
  const [showAll, setShowAll] = useState(false);
  const visibleReviews = showAll ? REVIEWS : REVIEWS.slice(0, INITIAL_COUNT);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="section-spacing bg-slate-50/70 border-b border-slate-100"
    >
      <div className="site-container space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="text-center space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#c20117]">
            Reviews
          </p>
          <h2
            id="reviews-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#001c5c]"
          >
            Loved across <span className="text-[#c20117]">Delhi NCR</span>
          </h2>

          {/* Aggregate Rating Pill */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-xs sm:text-sm shadow-2xs">
            <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <FaStar key={i} className="h-3.5 w-3.5" />
              ))}
            </div>
            <span className="font-bold text-[#001c5c]">5.0</span>
            <span className="text-slate-300" aria-hidden="true">
              &bull;
            </span>
            <span className="font-medium text-slate-600">
              20 verified customer reviews
            </span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {visibleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 sm:p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#001c5c]/30 hover:shadow-md"
            >
              <div className="space-y-3.5">
                {/* Stars & Device Name */}
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-amber-500"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} className="h-3.5 w-3.5" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="truncate text-xs font-semibold text-[#001c5c]/80">
                    {review.device}
                  </span>
                </div>

                {/* Review Quote */}
                <blockquote className="text-sm leading-relaxed text-slate-600">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>

              {/* Reviewer Footer */}
              <footer className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    aria-hidden="true"
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#001c5c] text-xs font-bold text-white"
                  >
                    {review.initial}
                  </div>
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-sm font-bold text-[#001c5c] truncate">
                      <span>{review.name}</span>
                      <FiCheckCircle
                        className="h-3.5 w-3.5 shrink-0 text-[#c20117]"
                        aria-label="Verified buyer"
                      />
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      Verified Buyer &bull; {review.location}
                    </p>
                  </div>
                </div>
                <span className="shrink-0 text-[11px] font-medium text-slate-400">
                  {review.timeAgo}
                </span>
              </footer>
            </article>
          ))}
        </div>

        {/* Bottom Actions: Load More / Show Fewer + WhatsApp CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            aria-expanded={showAll}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-[#001c5c] shadow-2xs hover:border-[#001c5c] hover:bg-slate-50 transition-colors cursor-pointer"
          >
            {showAll ? (
              <>
                <span>Show Fewer Reviews</span>
                <FiChevronUp className="h-4 w-4" aria-hidden="true" />
              </>
            ) : (
              <>
                <span>
                  Load More Reviews ({REVIEWS.length - INITIAL_COUNT} more)
                </span>
                <FiChevronDown className="h-4 w-4" aria-hidden="true" />
              </>
            )}
          </button>

          <a
            href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20want%20to%20order"
            data-whatsapp-link=""
            data-whatsapp-text="Hi Vape Shop Delhi, I want to order"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#001c5c] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#c20117] transition-colors"
          >
            <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
            <span>Order on WhatsApp (2-Hr Delhi NCR)</span>
          </a>
        </div>
      </div>
    </section>
  );
}
