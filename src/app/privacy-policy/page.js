import Link from "next/link";

export const metadata = {
  alternates: {
    canonical: "/privacy-policy",
  },
  title: {
    absolute: "Privacy Policy | Vape Shop Delhi Discreet Delivery",
  },
  description:
    "Read Vape Shop Delhi's privacy policy. Learn how we protect your order privacy, plain unbranded packaging, and WhatsApp dispatch details in Delhi NCR.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/privacy-policy",
    siteName: "Vape Shop Delhi",
    title: "Privacy Policy | Vape Shop Delhi Discreet Delivery",
    description:
      "Learn how Vape Shop Delhi protects customer privacy with plain unbranded boxes and local-only browser storage.",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white">
      <section aria-labelledby="privacy-heading" className="section-spacing bg-white">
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
                Privacy Policy
              </li>
            </ol>
          </nav>

          <h1
            id="privacy-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#001c5c]"
          >
            Privacy Policy &mdash; <span className="text-[#c20117]">Vape Shop Delhi</span>
          </h1>

          <div className="space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
            <p>
              At <strong>Vape Shop Delhi</strong> (vapeshopsindelhi.com), customer privacy and
              discreet delivery across Delhi NCR are top priorities. This policy outlines what
              information is used to fulfill your same-day delivery request.
            </p>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001c5c]">
                1. Information Used for Dispatch
              </h2>
              <p>
                When you place an order via WhatsApp, we only collect the recipient name,
                delivery address/pincode, and contact number strictly required to assign a local
                Delhi NCR courier rider and confirm 21+ age eligibility.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001c5c]">
                2. 100% Plain, Unbranded Packaging
              </h2>
              <p>
                Every order ships in unmarked, tamper-evident outer packaging without store names,
                product titles, or logos on the parcel label to ensure complete privacy at home,
                offices, or hotel receptions.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001c5c]">
                3. Local Cart &amp; Wishlist Storage
              </h2>
              <p>
                Your shopping bag and saved wishlist items are stored locally in your browser via
                localStorage and are never sold or shared with third-party marketers.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
