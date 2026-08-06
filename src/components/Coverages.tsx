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
    <section id="coberturas" className="mx-auto max-w-6xl px-6 py-20">
      <h2 className="text-center text-3xl font-extrabold text-brand-dark sm:text-4xl">
        Conocé nuestras coberturas
      </h2>
      <p className="mx-auto mt-3 max-w-xl text-center text-foreground/70">
        Trabajo con las mejores compañías del mercado para ofrecerte la
        cobertura que mejor se adapta a tu necesidad.
      </p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {coverages.map((coverage) => {
          const Icon = icons[coverage.title];
          return (
            <div
              key={coverage.title}
              className="rounded-2xl border-t-4 border-brand bg-white p-6 shadow-sm shadow-black/5 transition-shadow hover:shadow-md"
            >
              <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand/10 text-brand-dark">
                {Icon ? <Icon className="h-5 w-5" /> : null}
              </div>
              <h3 className="text-lg font-bold text-brand-dark">
                {coverage.title}
              </h3>
              <p className="mt-2 text-sm text-foreground/70">
                {coverage.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
