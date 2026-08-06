import { MapPin, Award, Users } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import Reveal from "@/components/Reveal";

const highlights = [
  {
    icon: MapPin,
    title: siteConfig.location,
    description: "Atención local, cercana y de confianza.",
  },
  {
    icon: Award,
    // TODO: agregar "Matrícula Nº XXXXX — SSN" cuando Romina pase el número.
    title: "Productora matriculada",
    description: "Asesoramiento profesional y responsable.",
  },
  {
    icon: Users,
    title: "Trato personalizado",
    description: "Cada cliente recibe la cobertura justa para su situación.",
  },
];

export default function About() {
  return (
    <section id="sobre-mi" className="scroll-mt-20 bg-white py-20">
      <Reveal>
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-semibold leading-[1.1] tracking-[-0.02em] text-brand-dark sm:text-4xl">
              Sobre mí
            </h2>
            <p className="mt-4 leading-relaxed text-foreground/70">
              Soy {siteConfig.name}, {siteConfig.role.toLowerCase()} en{" "}
              {siteConfig.location}. Mi trabajo es acompañarte a entender qué
              necesitás asegurar y ayudarte a elegir la cobertura adecuada,
              explicándote todo en lenguaje claro y estando presente en el
              momento en que más me necesites: al contratar y al usar tu
              seguro.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/70">
              Trabajo con varias compañías aseguradoras del país para
              ofrecerte distintas opciones y encontrar juntos la que mejor se
              ajuste a tu presupuesto y necesidades.
            </p>
          </div>
          <div className="grid gap-4">
            {highlights.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-xl border border-black/5 bg-background p-5"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand">
                  <item.icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-brand-dark">{item.title}</p>
                  <p className="text-sm leading-relaxed text-foreground/70">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
