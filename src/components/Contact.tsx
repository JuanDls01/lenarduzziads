import { Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export default function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-6xl px-6 py-20">
      <div className="overflow-hidden rounded-3xl bg-brand-dark px-6 py-14 text-center sm:px-14">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          Hablemos de tu seguro
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-white/80">
          Escribime y te ayudo a encontrar la cobertura ideal para vos, tu
          familia o tu negocio.
        </p>
        <div className="mt-8 flex justify-center">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-dark transition-transform hover:scale-105"
          >
            <MessageCircle className="h-5 w-5" />
            Escribime por WhatsApp
          </a>
        </div>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-white/80 sm:flex-row sm:gap-8">
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 hover:text-white"
          >
            <Mail className="h-4 w-4" />
            {siteConfig.email}
          </a>
          <span className="inline-flex items-center gap-2">
            <MapPin className="h-4 w-4" />
            {siteConfig.location}
          </span>
        </div>
      </div>
    </section>
  );
}
