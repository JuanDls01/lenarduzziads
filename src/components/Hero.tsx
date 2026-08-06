import { ShieldCheck } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand/10 via-transparent to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 sm:py-28">
        <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-1.5 text-sm font-semibold text-brand-dark">
          <ShieldCheck className="h-4 w-4" />
          {siteConfig.role}
        </span>
        <h1 className="max-w-2xl text-4xl font-extrabold leading-tight text-brand-dark sm:text-5xl">
          Protegé lo que más te importa, con el asesoramiento de{" "}
          {siteConfig.name}
        </h1>
        <p className="max-w-xl text-lg text-foreground/70">
          Asesoramiento personalizado en seguros para vos, tu familia y tu
          negocio en {siteConfig.location}. Te acompaño para que elijas la
          cobertura justa, sin vueltas.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-colors hover:bg-brand-dark"
          >
            Consultá por WhatsApp
          </a>
          <a
            href="#coberturas"
            className="rounded-full border border-brand/30 px-6 py-3 text-sm font-semibold text-brand-dark transition-colors hover:bg-brand/10"
          >
            Ver coberturas
          </a>
        </div>
      </div>
    </section>
  );
}
