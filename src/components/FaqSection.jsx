"use client";

import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

const FAQS = [
  {
    num: "01",
    question: "Which is the best vape shop in Delhi for original vapes?",
    answer:
      "Vape Shop Delhi is one of the most trusted online vape stores in Delhi NCR for 100% authentic disposable vapes, refillable pod systems, and imported nicotine salts. Every sealed pack carries an official manufacturer scratch-QR sticker that you can verify before or after delivery.",
  },
  {
    num: "02",
    question: "How fast is same-day vape delivery in Delhi NCR?",
    answer:
      "We offer express 2-hour same-day doorstep delivery across most Delhi NCR zones between 10:00 AM and 11:30 PM daily. Orders confirmed on WhatsApp are dispatched immediately via our dedicated local rider network.",
  },
  {
    num: "03",
    question:
      "Are all vapes at Vape Shop Delhi 100% genuine and QR-verified?",
    answer:
      "Yes. Every Elfbar, IGET, Lost Mary, Uwell Caliburn, Geekvape, Vaporesso, VOOPOO, Nasty, and Pod Salt unit is sourced from authorized distributors with intact factory seals and scratch-off QR verification codes.",
  },
  {
    num: "04",
    question:
      "How can I buy vapes online in Delhi with Cash on Delivery or UPI?",
    answer:
      "You can place an order directly through our WhatsApp Order button. We support both Cash on Delivery (COD) and instant UPI payments across Delhi, Gurugram, Noida, and Ghaziabad NCR.",
  },
  {
    num: "05",
    question:
      "Which Delhi NCR areas do you cover for express doorstep delivery?",
    answer:
      "We deliver across South Delhi (Hauz Khas, Saket, GK, Defence Colony, Vasant Vihar), Central Delhi (Connaught Place, Karol Bagh), West Delhi (Dwarka, Rajouri Garden, Janakpuri), North & East Delhi (Rohini, Pitampura, Civil Lines, Mayur Vihar), plus Gurugram and Noida.",
  },
  {
    num: "06",
    question:
      "Do you stock nic salts, e-liquids, and replacement coils in Delhi?",
    answer:
      "Yes, alongside high-puff disposables and pod kits, we carry imported UK and US nicotine salts, freebase e-liquids, and genuine replacement pods and coils for Uwell Caliburn, Vaporesso XROS, VOOPOO Argus, and SMOK devices.",
  },
  {
    num: "07",
    question: "Is packaging discreet when ordering from Vape Shop Delhi?",
    answer:
      "Absolutely. All orders are shipped in plain, unbranded, tamper-evident outer packaging with zero external store branding so your privacy is completely protected at home or office.",
  },
  {
    num: "08",
    question:
      "What is the age requirement and replacement policy at Vape Shop Delhi?",
    answer:
      "Strictly 21+ adults only. Age verification is required at checkout and delivery. If a sealed device has a manufacturing defect or fails QR verification, our WhatsApp support team provides a prompt replacement on unboxing proof.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="section-spacing bg-white"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="site-container">
        <div className="mx-auto max-w-4xl space-y-8 sm:space-y-10">
          {/* Centered Header */}
          <div className="text-center space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#001c5c]">
              Vape Shop Delhi FAQ
            </p>
            <h2
              id="faq-heading"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#001c5c]"
            >
              Frequently Asked{" "}
              <span className="text-[#c20117]">Questions</span>
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base leading-relaxed text-slate-600">
              Everything you need to know about buying authentic vapes, pod
              systems, and nicotine salts with same-day delivery in Delhi NCR.
            </p>
          </div>

          {/* Accordion List */}
          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${item.num}`;
              const buttonId = `faq-button-${item.num}`;

              return (
                <div
                  key={item.num}
                  className={`rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#001c5c]/30 bg-slate-50/60 shadow-xs"
                      : "border-slate-200 bg-white hover:border-[#001c5c]/25"
                  }`}
                >
                  <h3>
                    <button
                      id={buttonId}
                      type="button"
                      onClick={() => toggleItem(idx)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="flex w-full items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
                    >
                      <span className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-extrabold transition-colors ${
                            isOpen
                              ? "bg-[#c20117] text-white"
                              : "bg-[#001c5c]/8 text-[#001c5c]"
                          }`}
                        >
                          {item.num}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-[#001c5c] leading-snug">
                          {item.question}
                        </span>
                      </span>

                      <span
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all ${
                          isOpen
                            ? "border-[#001c5c] bg-[#001c5c] text-white rotate-180"
                            : "border-slate-200 bg-slate-50 text-slate-600"
                        }`}
                        aria-hidden="true"
                      >
                        <FiChevronDown className="h-4 w-4" />
                      </span>
                    </button>
                  </h3>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className={
                      isOpen
                        ? "px-4 pb-5 sm:px-6 sm:pb-6 pl-[62px] sm:pl-[74px]"
                        : "hidden"
                    }
                  >
                    <p className="text-sm leading-relaxed text-slate-600">
                      {item.answer}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom WhatsApp Support Strip */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-[#001c5c]/15 bg-slate-50/70 px-5 py-4 sm:px-7 sm:py-5">
            <p className="text-center sm:text-left text-sm sm:text-base font-medium text-slate-700">
              Still have questions about vapes or same-day delivery in Delhi
              NCR?
            </p>
            <a
              href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20have%20a%20question"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#c20117] px-6 py-3 text-sm font-semibold text-white shadow-xs hover:bg-[#001c5c] transition-colors"
            >
              <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
              <span>Ask on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
