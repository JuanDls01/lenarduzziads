import { Car, ShieldCheck } from "lucide-react";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-brand-tint via-transparent to-transparent" />
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 sm:py-28">
        <a
          href={siteConfig.autoQuoterLink}
          target="_blank"
          rel="noopener noreferrer"
          className="pressable hero-enter flex w-full flex-col gap-4 rounded-2xl border border-brand/20 bg-white p-5 shadow-[0_1px_2px_oklch(0_0_0/0.04),0_4px_12px_oklch(0_0_0/0.06)] hover:border-brand/40 hover:shadow-[0_1px_2px_oklch(0_0_0/0.04),0_8px_20px_oklch(0_0_0/0.08)] sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand">
              <Car className="h-5 w-5" />
            </span>
            <div>
              <p className="font-bold text-brand-dark">
                Cotizá el Seguro de tu Auto
              </p>
              <p className="text-sm text-foreground/60">
                Cotizador online, rápido y sin compromiso
              </p>
            </div>
          </div>
          <span className="rounded-full bg-brand px-6 py-3 text-center text-sm font-semibold text-white shadow-md shadow-brand/25">
            Cotizar ahora
          </span>
        </a>
        <span className="hero-enter inline-flex items-center gap-2 rounded-full bg-brand-tint px-4 py-1.5 text-sm font-semibold text-brand-dark [animation-delay:80ms]">
          <ShieldCheck className="h-4 w-4" />
          {siteConfig.role}
        </span>
        <h1 className="hero-enter max-w-2xl font-display text-4xl font-semibold leading-[1.1] tracking-[-0.02em] text-brand-dark [animation-delay:160ms] sm:text-5xl">
          Protegé lo que más te importa, con el asesoramiento de{" "}
          {siteConfig.name}
        </h1>
        <p className="hero-enter max-w-xl text-lg leading-relaxed text-foreground/70 [animation-delay:240ms]">
          Asesoramiento personalizado en seguros para vos, tu familia y tu
          negocio en {siteConfig.location}. Te acompaño para que elijas la
          cobertura justa, sin vueltas.
        </p>
        <div className="hero-enter flex flex-wrap gap-4 pt-2 [animation-delay:320ms]">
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
