import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/icons";

/* Botón flotante de WhatsApp. Usa el verde oficial a propósito. */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      aria-label="Escribir por WhatsApp"
      className="fixed right-[calc(1.1rem+env(safe-area-inset-right))] bottom-[calc(1.1rem+env(safe-area-inset-bottom))] z-40 grid size-15 animate-rise place-items-center rounded-full bg-whatsapp text-on-brand shadow-[0_10px_28px_-6px_rgb(0_0_0/0.35)] transition-[scale] duration-200 ease-out-strong [animation-delay:900ms] hover:scale-105 active:scale-95"
    >
      <WhatsAppIcon className="size-8" />
    </a>
  );
}
