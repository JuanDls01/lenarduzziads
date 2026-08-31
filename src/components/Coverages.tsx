import Image from "next/image";
import { coverages } from "@/lib/site-config";
import Reveal from "@/components/Reveal";

export default function Coverages() {
  return (
    <section id="coberturas" className="mx-auto max-w-[88rem] scroll-mt-20 px-6 py-24 sm:px-8">
      <h2 className="max-w-2xl font-display text-4xl font-medium leading-[0.98] tracking-[-0.035em] text-foreground sm:text-5xl">
        ¿Qué querés asegurar?
      </h2>
      <p className="mt-4 max-w-xl leading-relaxed text-foreground/70">
        Te explico qué cubre cada opción —y qué no— para que elijas con claridad.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {coverages.map((coverage, index) => {
          return (
            <Reveal key={coverage.title} delay={index * 60}>
              <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                <div className="relative aspect-[3/2] overflow-hidden bg-blush">
                  <Image
                    src={coverage.image}
                    alt={`Ilustración de ${coverage.title.toLowerCase()}`}
                    fill
                    sizes="(min-width: 1024px) 29vw, (min-width: 640px) 43vw, 100vw"
                    className="coverage-image object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col px-5 pb-6 pt-5 sm:px-6">
                  <h3 className="text-xl font-medium tracking-[-0.025em] text-foreground">{coverage.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {coverage.description}
                </p>
                {coverage.quoterLink ? (
                  <a
                    href={coverage.quoterLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable mt-5 inline-flex min-h-11 w-fit items-center rounded-md border border-control px-4 py-2 text-sm font-semibold text-control hover:bg-control hover:text-control-foreground"
                  >
                    Cotizá tu auto
                  </a>
                ) : null}
              </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
