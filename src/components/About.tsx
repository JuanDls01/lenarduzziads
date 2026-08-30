import { Check } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export default function About() {
  return (
    <section id="sobre-mi" className="scroll-mt-20 bg-blue py-24">
      <div className="mx-auto grid max-w-[72rem] gap-12 px-6 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <h2 className="font-display text-4xl font-medium leading-[0.98] tracking-[-0.035em] text-foreground sm:text-5xl">
              Sobre mí
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80">
              Soy {siteConfig.name}, {siteConfig.role.toLowerCase()} en{" "}
              {siteConfig.location}. Te acompaño a entender qué necesitás
              asegurar y a comparar opciones entre distintas compañías.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-foreground/80">
              Te explico cada cobertura en lenguaje claro y sigo cerca cuando
              necesitás usar tu seguro o revisar alternativas.
            </p>
          </div>
          <div className="border-t border-foreground/25">
            <p className="border-b border-foreground/25 py-5 text-lg font-medium">{siteConfig.ssnRegistration}</p>
            <p className="border-b border-foreground/25 py-5 text-lg font-medium">Atención en Santa Fe Capital</p>
            <p className="flex gap-3 border-b border-foreground/25 py-5 text-lg font-medium">
              <Check aria-hidden="true" className="mt-1 size-4 shrink-0" />
              Opciones explicadas de forma simple
            </p>
          </div>
        </div>
    </section>
  );
}
