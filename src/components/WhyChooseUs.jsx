import { FiShield, FiClock, FiCheckCircle } from "react-icons/fi";

const QUALITY_PILLARS = [
  {
    id: "genuine-guaranteed",
    icon: FiShield,
    title: "100% Genuine Guaranteed",
    description:
      "Every sealed pack of Elfbar, IGET, Lost Mary, Uwell Caliburn, and Pod Salt includes an official scratch-QR hologram you can verify directly on brand portals.",
  },
  {
    id: "express-delivery",
    icon: FiClock,
    title: "2-Hr Express Delhi NCR Delivery",
    description:
      "Same-day doorstep dispatch across South Delhi, Connaught Place, Dwarka, Rohini, Gurugram, and Noida within hours of confirming your order.",
  },
  {
    id: "discreet-packaging",
    icon: FiCheckCircle,
    title: "100% Discreet Packaging & COD",
    description:
      "Orders from Vape Shop Delhi arrive in plain, unbranded, tamper-evident boxes with Cash on Delivery and instant UPI options for complete privacy.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-choose-us"
      aria-labelledby="why-delhi-heading"
      className="section-spacing bg-[#001c5c] text-white border-b border-[#001444]"
    >
      <div className="site-container space-y-10 sm:space-y-12">
        {/* Centered Header */}
        <div className="mx-auto max-w-2xl text-center space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest text-[#ff8a95]">
            Unmatched Quality &bull; Delhi NCR
          </p>
          <h2
            id="why-delhi-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white"
          >
            Why We Are <span className="text-[#ff8a95]">Delhi&apos;s #1</span>{" "}
            Vape Store
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-white/85">
            Every single piece from{" "}
            <strong className="font-semibold text-white">
              Vape Shop Delhi
            </strong>{" "}
            is backed by our zero-counterfeit guarantee, scratch-QR
            authenticity verification, and rapid same-day Delhi NCR delivery.
          </p>
        </div>

        {/* 3-Column Theme Blue Feature Cards */}
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6">
          {QUALITY_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <li key={pillar.id}>
                <article className="group h-full rounded-2xl border border-white/15 bg-[#001444] p-6 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#c20117] hover:bg-[#001850]">
                  <div className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#c20117]/50 bg-[#c20117]/20 text-[#ff8a95] transition-colors group-hover:bg-[#c20117] group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                    {pillar.description}
                  </p>
                </article>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
