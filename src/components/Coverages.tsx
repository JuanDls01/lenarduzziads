import {
  Car,
  Home,
  Bike,
  HeartPulse,
  Store,
  PiggyBank,
  type LucideIcon,
} from "lucide-react";
import { coverages } from "@/lib/site-config";
import Reveal from "@/components/Reveal";

const icons: Record<string, LucideIcon> = {
  Auto: Car,
  Hogar: Home,
  Moto: Bike,
  "Accidentes Personales": HeartPulse,
  "Integral de Comercio": Store,
  "Seguro de Retiro": PiggyBank,
};

export default function Coverages() {
  return (
    <section id="coberturas" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20">
      <h2 className="text-center font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-brand-dark sm:text-4xl">
        ¿Qué querés asegurar?
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center leading-relaxed text-foreground/70">
        Trabajo con varias aseguradoras y te explico qué cubre cada opción — y
        qué no — antes de contratar.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {coverages.map((coverage, index) => {
          const Icon = icons[coverage.title];
          return (
            <Reveal key={coverage.title} delay={index * 60}>
              <div className="flex h-full flex-col rounded-[20px] border border-black/5 bg-white p-6 shadow-[0_1px_2px_oklch(0_0_0/0.04),0_4px_12px_oklch(0_0_0/0.05)] transition-shadow duration-200 hover:shadow-[0_1px_2px_oklch(0_0_0/0.04),0_8px_20px_oklch(0_0_0/0.07)]">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-tint text-brand">
                  {Icon ? <Icon className="h-5 w-5" /> : null}
                </div>
                <h3 className="text-lg font-bold text-brand-dark">
                  {coverage.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">
                  {coverage.description}
                </p>
                {coverage.quoterLink ? (
                  <a
                    href={coverage.quoterLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pressable mt-4 inline-flex w-fit items-center rounded-full bg-brand-tint px-4 py-2 text-sm font-semibold text-brand-dark hover:bg-brand/15"
                  >
                    Cotizar
                  </a>
                ) : null}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
