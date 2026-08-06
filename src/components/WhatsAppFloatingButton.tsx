import { whatsappLink } from "@/lib/site-config";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function WhatsAppFloatingButton() {
  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      className="wa-float fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 hover:shadow-xl hover:shadow-black/25"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
