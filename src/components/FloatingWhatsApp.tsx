import { FaWhatsapp } from "react-icons/fa";
import { site } from "@/data/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${site.whatsapp}?text=Hi%20Amrit%20Solar%2C%20I%27d%20like%20a%20free%20site%20visit.`}
      target="_blank"
      rel="noopener"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 grid place-items-center h-14 w-14 rounded-full bg-[#25D366] text-white shadow-glow animate-pulse-glow hover:scale-105 transition"
    >
      <FaWhatsapp className="h-7 w-7" />
    </a>
  );
}
