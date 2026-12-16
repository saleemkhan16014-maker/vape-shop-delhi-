import Link from "next/link";

export const metadata = {
  alternates: {
    canonical: "/terms",
  },
  title: {
    absolute: "Terms & Conditions (21+ Policy) | Vape Shop Delhi",
  },
  description:
    "Terms and conditions for Vape Shop Delhi: 21+ adult age verification, Cash on Delivery & UPI terms, and same-day Delhi NCR courier dispatch guidelines.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/terms",
    siteName: "Vape Shop Delhi",
    title: "Terms & Conditions (21+ Policy) | Vape Shop Delhi",
    description:
      "21+ adult age verification, QR check, and Cash on Delivery terms for Vape Shop Delhi.",
  },
};

export default function TermsPage() {
  return (
    <div className="bg-white">
      <section aria-labelledby="terms-heading" className="section-spacing bg-white">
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
                Terms &amp; Conditions
              </li>
            </ol>
          </nav>

          <h1
            id="terms-heading"
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#001c5c]"
          >
            Terms &amp; Conditions &mdash;{" "}
            <span className="text-[#c20117]">Vape Shop Delhi</span>
          </h1>

          <div className="space-y-5 text-sm sm:text-base leading-relaxed text-slate-600">
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001c5c]">
                1. Strict 21+ Adult Age Policy
              </h2>
              <p>
                Products displayed on Vape Shop Delhi are intended exclusively for adult smokers
                and vapers aged 21 years and older. Valid age verification may be requested at
                the time of doorstep delivery in Delhi NCR.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001c5c]">
                2. Authenticity &amp; QR Code Verification
              </h2>
              <p>
                All devices are dispatched factory-sealed with manufacturer security holograms.
                Customers are encouraged to inspect the outer seal and verify the scratch-QR code
                on the official brand website upon delivery.
              </p>
            </div>
            <div className="space-y-2">
              <h2 className="text-lg font-bold text-[#001c5c]">
                3. Same-Day Delhi NCR Dispatch &amp; Payment
              </h2>
              <p>
                Orders confirmed between 10:00 AM and 11:30 PM are eligible for 45&ndash;120
                minute express dispatch depending on hub distance and traffic conditions. Payment
                is accepted via Cash on Delivery (COD) and UPI.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
