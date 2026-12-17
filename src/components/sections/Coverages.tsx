import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  coverages,
  coveragesSection,
  insurers,
  whatsappLink,
} from "@/content/site";

/*
  Tarjetas de coberturas: foto, título, flecha y una línea de texto.
  Toda la tarjeta es clickeable: lleva al cotizador con ese seguro elegido.
  Al tocarla se achica apenas (como los botones) y usa la misma curva
  de movimiento que el resto de la página (ease-out-strong).
  3 columnas en escritorio, 2 en tablet y 1 en celular.
*/
export function Coverages() {
  return (
    <section id="coberturas" className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <h2 className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] sm:text-5xl">
          {coveragesSection.title}
        </h2>
        <p className="mt-5 max-w-[48ch] text-lg text-muted">
          {coveragesSection.lead}
        </p>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coverages.map((coverage) => (
            <li
              key={coverage.name}
              className="group relative flex flex-col rounded-3xl border border-line bg-paper p-3 pb-5 shadow-sm transition-[translate,box-shadow,scale] duration-300 ease-out-strong hover:-translate-y-1 hover:shadow-lg active:scale-[0.97] active:duration-150 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100"
            >
              <div className="aspect-[16/10] overflow-hidden rounded-2xl bg-surface">
                <Image
                  src={coverage.photo}
                  alt={coverage.photoAlt}
                  width={720}
                  height={450}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="size-full object-cover transition-[scale] duration-300 ease-out-strong group-hover:scale-105 motion-reduce:transition-none"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 px-2 pt-4">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    <a
                      href="#cotizar"
                      data-pick={coverage.name}
                      className="after:absolute after:inset-0 after:rounded-3xl"
                    >
                      {coverage.name}
                    </a>
                  </h3>
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-surface text-brand-text transition-colors group-hover:bg-brand group-hover:text-on-brand"
                  >
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
                <p className="text-muted">{coverage.description}</p>
                {coverage.onlineQuoter && (
                  <a
                    href={coverage.onlineQuoter.url}
                    target="_blank"
                    rel="noopener"
                    className="relative z-10 mt-1 inline-flex items-center gap-1 self-start font-semibold text-brand-text underline-offset-4 hover:underline"
                  >
                    {coverage.onlineQuoter.label}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </li>
          ))}
          <li className="relative flex flex-col justify-center gap-3 rounded-3xl border-2 border-dashed border-lilac p-8 sm:col-span-2 sm:p-12">
            <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {coveragesSection.otherTitle}
            </h3>
            <p className="max-w-[44ch] text-muted">{coveragesSection.otherText}</p>
            <a
              href={whatsappLink(coveragesSection.otherMessage)}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1 self-start font-semibold text-brand-text underline-offset-4 after:absolute after:inset-0 after:rounded-3xl hover:underline"
            >
              {coveragesSection.otherCta}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </li>
        </ul>

        <h3 className="mt-16 font-display text-2xl font-bold tracking-tight sm:text-3xl">
          {coveragesSection.insurersTitle}
        </h3>
      </div>

      {/*
        Cinta de logos: la lista va dos veces seguidas y se desplaza la mitad
        de su ancho, así el movimiento no tiene cortes. Se frena al pasar el
        mouse. Si la persona pidió menos movimiento, no se mueve y los logos
        quedan en filas.
      */}
      <div className="group mt-8 overflow-hidden mask-x-from-90% mask-x-to-100% motion-reduce:mask-none">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <ul
              key={copy}
              aria-hidden={copy === 1 ? true : undefined}
              className={`flex shrink-0 gap-5 pr-5 motion-reduce:container-page motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0 ${copy === 1 ? "motion-reduce:hidden" : ""}`}
            >
              {insurers.map((insurer) => (
                <li
                  key={insurer.name}
                  className="relative h-24 w-48 shrink-0 rounded-2xl border border-line bg-logo-chip sm:h-28 sm:w-56"
                >
                  <Image
                    src={insurer.logo}
                    alt={copy === 1 ? "" : insurer.name}
                    fill
                    unoptimized
                    sizes="14rem"
                    className="object-contain p-5 sm:p-6"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
