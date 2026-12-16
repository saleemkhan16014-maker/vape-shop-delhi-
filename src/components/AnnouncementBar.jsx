import {
  FiZap,
  FiShield,
  FiTruck,
  FiMapPin,
  FiCheckCircle,
} from "react-icons/fi";

const ANNOUNCEMENTS = [
  {
    id: "express-delivery",
    icon: FiZap,
    highlight: "Express 2-Hr Delivery",
    text: "Same-Day Doorstep Dispatch Across Delhi NCR",
  },
  {
    id: "authentic",
    icon: FiShield,
    highlight: "100% Original & QR-Verified",
    text: "Authentic Disposables, Pod Systems & Nicotine Salts",
  },
  {
    id: "coverage",
    icon: FiMapPin,
    highlight: "Vape Shop Delhi",
    text: "Serving South Delhi, CP, Gurugram, Noida & Dwarka",
  },
  {
    id: "cod",
    icon: FiTruck,
    highlight: "Discreet Packaging",
    text: "Cash on Delivery & Instant WhatsApp Support",
  },
  {
    id: "quality",
    icon: FiCheckCircle,
    highlight: "Top Rated Store",
    text: "Fresh Stock Sealed Packs with Authenticity Check",
  },
];

function AnnouncementItems({ prefix }) {
  return (
    <div className="flex shrink-0 items-center">
      {ANNOUNCEMENTS.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={`${prefix}-${item.id}`}
            className="flex items-center gap-2 px-6 text-xs sm:text-sm font-medium tracking-wide text-white whitespace-nowrap"
          >
            <Icon className="h-3.5 w-3.5 shrink-0 text-white/95" aria-hidden="true" />
            <span className="font-bold text-white">{item.highlight}</span>
            <span className="text-white/75" aria-hidden="true">
              &ndash;
            </span>
            <span className="text-white/95">{item.text}</span>
            <span
              className="ml-6 inline-block h-3.5 w-px bg-white/30"
              aria-hidden="true"
            />
          </div>
        );
      })}
    </div>
  );
}

export default function AnnouncementBar() {
  return (
    <aside
      aria-label="Store announcements and delivery highlights"
      className="announcement-wrapper relative w-full overflow-hidden bg-[#c20117] text-white border-b border-[#a10113]"
    >
      <div className="py-2.5">
        <div className="animate-announcement">
          <AnnouncementItems prefix="track-a" />
          <div aria-hidden="true">
            <AnnouncementItems prefix="track-b" />
          </div>
        </div>
      </div>
    </aside>
  );
}
