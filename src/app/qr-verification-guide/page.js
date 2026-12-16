import Link from "next/link";
import { FiShield, FiCheckCircle, FiExternalLink, FiArrowRight } from "react-icons/fi";
import { BRANDS } from "@/data/brands";

export const metadata = {
  alternates: {
    canonical: "/qr-verification-guide",
  },
  title: {
    absolute: "Verify Original Vape QR in Delhi | Vape Shop Delhi",
  },
  description:
    "Step-by-step guide to verify genuine ELFBAR, IGET, Lost Mary, Uwell, Vaporesso & Geekvape scratch-QR codes before paying COD/UPI in Delhi NCR.",
  keywords: [
    "verify original vape delhi",
    "elfbar qr verification",
    "fake vs original vape delhi",
    "iget qr code check",
    "vape shop delhi",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://www.vapeshopsindelhi.com/qr-verification-guide",
    siteName: "Vape Shop Delhi",
    title: "Verify Original Vape QR in Delhi | Vape Shop Delhi",
    description:
      "Verify genuine ELFBAR, IGET, Lost Mary, Uwell & Vaporesso scratch-QR codes before paying in Delhi NCR.",
    images: [{ url: "/banner/vape-shop-delhi-original-vapes-banner.webp", width: 1200, height: 630, alt: "QR Verification Guide - Vape Shop Delhi" }],
  },
};

const STEPS = [
  {
    step: "Step 01",
    title: "Check Outer Plastic Shrink Wrap & Factory Seal",
    body: "Every device dispatched by Vape Shop Delhi arrives in intact outer shrink wrap with sharp printing, batch numbers, and zero signs of tampering.",
  },
  {
    step: "Step 02",
    title: "Locate & Scratch the Metallic Security Sticker",
    body: "Find the manufacturer's holographic label on the side or back of the box. Gently scratch the silver coating to reveal the unique security code and QR matrix.",
  },
  {
    step: "Step 03",
    title: "Scan QR & Confirm Official Manufacturer Domain",
    body: "Scan the QR code with your phone camera. Always verify that your browser opens the official brand domain (such as elfbar.com, lostmary.com, or myuwell.com) and reports a 1st-time check.",
  },
  {
    step: "Step 04",
    title: "Verify Before Completing COD or UPI Payment",
    body: "Our Delhi NCR riders allow you to inspect the sealed box and security label at your doorstep before finalizing Cash on Delivery or UPI payment.",
  },
];

export default function QrVerificationGuidePage() {
  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to Verify Original Vape QR Code in Delhi",
    description:
      "Four-step authenticity check for ELFBAR, IGET, Lost Mary, Uwell, and Vaporesso devices in Delhi NCR.",
    step: STEPS.map((s, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: s.title,
      text: s.body,
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Vape Shop Delhi",
        item: "https://www.vapeshopsindelhi.com/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "QR Verification Guide",
        item: "https://www.vapeshopsindelhi.com/qr-verification-guide",
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <section aria-labelledby="qr-guide-heading" className="section-spacing bg-white">
        <div className="site-container space-y-8">
          <div className="space-y-4">
            <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-slate-500">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-[#001c5c] transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="font-semibold text-[#c20117]" aria-current="page">
                  QR Verification Guide
                </li>
              </ol>
            </nav>

            <div className="inline-flex items-center gap-2 rounded-full border border-[#001c5c]/20 bg-[#001c5c]/5 px-4 py-1.5 text-xs font-bold text-[#001c5c]">
              <FiShield className="h-3.5 w-3.5 text-[#c20117]" aria-hidden="true" />
              <span>100% Zero-Counterfeit Guarantee</span>
            </div>

            <div className="max-w-3xl space-y-3">
              <h1
                id="qr-guide-heading"
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#001c5c] leading-tight"
              >
                How to Verify{" "}
                <span className="text-[#c20117]">Original Vape QR Codes</span> in
                Delhi
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                Counterfeit disposables and clones are common in unverified
                markets. Follow these four steps to confirm any ELFBAR, IGET,
                Lost Mary, Uwell, or Vaporesso unit is 100% authentic.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {STEPS.map((s) => (
              <article
                key={s.step}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs space-y-2.5"
              >
                <span className="inline-block rounded-full bg-[#c20117]/10 px-3 py-1 text-xs font-bold text-[#c20117]">
                  {s.step}
                </span>
                <h2 className="text-lg font-extrabold text-[#001c5c]">{s.title}</h2>
                <p className="text-sm leading-relaxed text-slate-600">{s.body}</p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-5">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#001c5c]">
              Official Brand Verification Links
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {BRANDS.map((b) => (
                <div
                  key={b.slug}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4"
                >
                  <div>
                    <p className="text-sm font-bold text-[#001c5c]">{b.brandName}</p>
                    <Link
                      href={`/brands/${b.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#c20117] hover:underline"
                    >
                      <span>View {b.brandName} Stock</span>
                      <FiArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  </div>
                  <a
                    href={b.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-slate-200 px-3 py-1.5 text-xs font-semibold text-[#001c5c] hover:border-[#001c5c]"
                  >
                    <span>Verify</span>
                    <FiExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              ))}
            </div>
            <p className="flex items-center gap-2 text-xs sm:text-sm text-slate-600">
              <FiCheckCircle className="h-4 w-4 shrink-0 text-[#c20117]" aria-hidden="true" />
              <span>
                Every sealed device from Vape Shop Delhi comes with a prompt
                replacement guarantee if any seal or QR code fails verification.
              </span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
