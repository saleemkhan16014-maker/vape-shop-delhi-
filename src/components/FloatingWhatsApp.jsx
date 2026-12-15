import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/917404563603?text=Hi%20Vape%20Shop%20Delhi%2C%20I%20want%20to%20order"
      data-whatsapp-link=""
      data-whatsapp-text="Hi Vape Shop Delhi, I want to order"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Vape Shop Delhi"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 sm:px-5 sm:py-3.5 text-white shadow-lg ring-4 ring-white/80 hover:bg-[#1ebe5d] hover:scale-105 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#001c5c]"
    >
      <FaWhatsapp className="h-6 w-6 shrink-0" aria-hidden="true" />
      <span className="hidden sm:inline text-sm font-bold tracking-tight">
        Chat on WhatsApp
      </span>
    </a>
  );
}
