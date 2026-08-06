import { MapPin, Award, Users } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

const highlights = [
  {
    icon: MapPin,
    title: siteConfig.location,
    description: "Atención local, cercana y de confianza.",
  },
  {
    icon: Award,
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
    <section id="sobre-mi" className="bg-white py-20">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div>
          <h2 className="text-3xl font-extrabold text-brand-dark sm:text-4xl">
            Sobre mí
          </h2>
          <p className="mt-4 text-foreground/70">
            Soy {siteConfig.name}, {siteConfig.role.toLowerCase()} en{" "}
            {siteConfig.location}. Mi trabajo es acompañarte a entender qué
            necesitás asegurar y ayudarte a elegir la cobertura adecuada,
            explicándote todo en lenguaje claro y estando presente en el
            momento en que más me necesites: al contratar y al usar tu
            seguro.
          </p>
          <p className="mt-4 text-foreground/70">
            Trabajo con las principales compañías aseguradoras del país para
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
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-dark">
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-brand-dark">{item.title}</p>
                <p className="text-sm text-foreground/70">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
