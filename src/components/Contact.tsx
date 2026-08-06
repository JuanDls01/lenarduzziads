import { Mail, MapPin } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";
import Reveal from "@/components/Reveal";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";

export default function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <Reveal>
        <div className="overflow-hidden rounded-3xl bg-brand-dark px-6 py-14 text-center sm:px-14">
          <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-white sm:text-4xl">
            Hablemos de tu seguro
          </h2>
          <p className="mx-auto mt-3 max-w-xl leading-relaxed text-white/80">
            Contame qué necesitás asegurar y te respondo con opciones claras,
            sin compromiso.
          </p>
          <div className="mt-8 flex justify-center">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-dark hover:bg-brand-tint"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Escribime por WhatsApp
            </a>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-white/80 sm:flex-row sm:gap-8">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-white"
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
      </Reveal>
    </section>
  );
}
