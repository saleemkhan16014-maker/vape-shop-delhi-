import Link from "next/link";

export const metadata = {
  alternates: {
    canonical: "/refund-policy",
  },
  title: {
    absolute: "Replacement & Refund Policy | Vape Shop Delhi",
  },
  description:
    "Vape Shop Delhi replacement and refund policy: 100% genuine QR verification guarantee and prompt replacement for DOA or sealed manufacturing defects.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/refund-policy",
    siteName: "Vape Shop Delhi",
    title: "Replacement & Refund Policy | Vape Shop Delhi",
    description:
      "100% genuine QR verification guarantee and same-day DOA replacement policy at Vape Shop Delhi.",
  },
};

export default function RefundPolicyPage() {
  return (
    <div className="bg-white">
      <section aria-labelledby="refund-heading" className="section-spacing bg-white">
        <div className="site-container max-w-4xl space-y-6">
          <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#001c5c]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#c20117]" aria-current="page">
                Replacement &amp; Refund Policy
              </li>
            </ol>
          </nav>

          <h1
            id="refund-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#001c5c]"
          >
            Replacement &amp; Refund Policy &mdash;{" "}
            <span className="text-[#c20117]">Vape Shop Delhi</span>
          </h1>

          <div className="space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001c5c]">
                1. Zero-Counterfeit Replacement Guarantee
              </h2>
              <p>
                Every device sold by Vape Shop Delhi carries an official brand scratch-QR code. If
                any sealed box fails verification on the official manufacturer portal, we replace
                or refund it immediately at zero extra charge.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001c5c]">
                2. Dead-on-Arrival (DOA) &amp; Seal Defects
              </h2>
              <p>
                Please record a quick unboxing video when opening your sealed unit. If a device
                shows a factory charging or auto-fire defect out of the box, report it on WhatsApp
                (+91 74045 63603) within 24 hours of delivery for same-day replacement in Delhi
                NCR.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001c5c]">
                3. Non-Returnable Hygiene Items
              </h2>
              <p>
                Due to hygiene standards, opened disposable vapes, used pods, and unsealed
                e-liquids cannot be returned once tested unless defective out of the box with
                unboxing proof.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
