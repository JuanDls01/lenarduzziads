import { ShieldCheck } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-tint via-transparent to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 sm:py-28">
        <span className="hero-enter inline-flex items-center gap-2 rounded-full bg-brand-tint px-4 py-1.5 text-sm font-semibold text-brand-dark">
          <ShieldCheck className="h-4 w-4" />
          {siteConfig.role}
        </span>
        <h1 className="hero-enter max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-brand-dark [animation-delay:80ms] sm:text-5xl">
          Protegé lo que más te importa, con el asesoramiento de{" "}
          {siteConfig.name}
        </h1>
        <p className="hero-enter max-w-xl text-lg leading-relaxed text-foreground/70 [animation-delay:160ms]">
          Asesoramiento personalizado en seguros para vos, tu familia y tu
          negocio en {siteConfig.location}. Te acompaño para que elijas la
          cobertura justa, sin vueltas.
        </p>
        <div className="hero-enter flex flex-wrap gap-4 pt-2 [animation-delay:240ms]">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="pressable rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-md shadow-brand/25 hover:bg-brand-dark hover:shadow-lg hover:shadow-brand/25"
          >
            Consultá por WhatsApp
          </a>
          <a
            href="#coberturas"
            className="pressable rounded-full border border-brand/30 px-6 py-3 text-sm font-semibold text-brand-dark hover:bg-brand-tint"
          >
            Ver coberturas
          </a>
        </div>
      </div>
    </section>
  );
}
