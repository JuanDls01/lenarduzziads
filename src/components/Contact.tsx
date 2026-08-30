import { Mail, MapPin } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-[88rem] scroll-mt-20 px-6 py-24 sm:px-8">
      <div className="bg-control px-6 py-16 text-center text-control-foreground sm:px-14 sm:py-20">
          <h2 className="font-display text-4xl font-medium leading-[0.98] tracking-[-0.035em] sm:text-5xl">
            Hablemos de tu seguro
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-control-foreground/75">
            Contame qué necesitás asegurar y te respondo con opciones claras,
            sin compromiso.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex min-h-12 items-center gap-2 rounded-md bg-background px-6 py-3 text-sm font-semibold text-control hover:bg-mint"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Escribime por WhatsApp
            </a>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-control-foreground/75 sm:flex-row sm:gap-8">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex min-h-11 items-center gap-2 transition-colors duration-200 hover:text-control-foreground"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} />
              {siteConfig.email}
            </a>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4" strokeWidth={1.75} />
              {siteConfig.location}
            </span>
          </div>
        </div>
    </section>
  );
}
