import Image from "next/image";
import { siteConfig, whatsappLink } from "@/lib/site-config";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-blush">
      <div className="mx-auto grid min-h-[100svh] max-w-[76rem] gap-12 px-6 pb-14 pt-28 sm:pb-16 sm:pt-20 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-16 lg:py-8">
        <div className="relative z-10 flex flex-col items-start">
          <h1 className="hero-enter max-w-[38rem] text-balance text-5xl font-normal leading-[0.94] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-[5.55rem]">
            <span className="hero-text-line">Seguros para vos</span>
            <span className="hero-text-line">y tu negocio</span>
            <span className="hero-text-line"><em className="font-display font-normal">en Santa Fe.</em></span>
          </h1>
          <p className="hero-enter mt-7 max-w-[32rem] text-pretty text-lg leading-[1.45] text-foreground/78 sm:text-xl">
            Te acompaño a proteger lo que construiste con coberturas claras,
            atención humana y soluciones a tu medida, acá en Santa Fe.
          </p>
          <div className="hero-enter mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex min-h-12 items-center justify-center rounded-md bg-control px-7 py-3 text-sm font-semibold text-control-foreground hover:bg-foreground/80"
            >
              Hablar por WhatsApp
            </a>
            <a
              href={siteConfig.autoQuoterLink}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex min-h-12 items-center justify-center rounded-md border border-control bg-background px-7 py-3 text-sm font-semibold text-control hover:bg-control hover:text-control-foreground"
            >
              Cotizá tu auto
            </a>
          </div>
          <p className="hero-enter mt-10 text-sm font-medium text-foreground/65">
            {siteConfig.role} · {siteConfig.location}
          </p>
        </div>
        <aside
          className="hero-enter relative mx-auto min-h-[22rem] w-full max-w-[28rem] overflow-visible rounded-[3rem] border border-control/70 bg-[oklch(0.958_0.015_85)] p-3 text-foreground sm:min-h-[34rem] sm:rounded-[3.5rem] sm:p-5 lg:mx-0 lg:justify-self-end"
        >
          <div aria-hidden="true" className="absolute -right-7 top-[8%] -z-10 hidden h-40 w-8 rounded-r-xl border border-l-0 border-control/70 bg-mint sm:block" />
          <div aria-hidden="true" className="absolute -right-11 top-[27%] -z-20 hidden h-40 w-12 rounded-r-xl border border-l-0 border-control/70 bg-butter sm:block" />
          <div aria-hidden="true" className="absolute -right-7 top-[46%] -z-30 hidden h-40 w-8 rounded-r-xl border border-l-0 border-control/70 bg-blue sm:block" />
          <div aria-hidden="true" className="absolute -right-11 top-[65%] -z-40 hidden h-32 w-12 rounded-r-xl border border-l-0 border-control/70 bg-lavender sm:block" />
          <div className="relative min-h-[19rem] overflow-hidden rounded-[2.3rem] bg-blush sm:min-h-[31rem] sm:rounded-[2.8rem]">
            <Image
              src="/images/portraits/romina-lenarduzzi-portrait-business.png"
              alt="Romina Lenarduzzi, Productora Asesora de Seguros"
              fill
              priority
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 28rem, 28rem"
              className="object-cover object-[52%_28%] sm:object-[52%_center]"
            />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-foreground/12 to-transparent" />
          </div>
        </aside>
      </div>
    </section>
  );
}
