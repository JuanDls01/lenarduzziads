import Image from "next/image";

const insurers = [
  { name: "San Cristóbal Seguros", src: "/images/insurers/san-cristobal-seguros.svg" },
  { name: "San Cristóbal Retiro", src: "/images/insurers/san-cristobal-retiro.png" },
  { name: "Asociart ART", src: "/images/insurers/asociart-art.png" },
  { name: "Río Uruguay Seguros", src: "/images/insurers/rus.svg" },
  { name: "Victoria Seguros", src: "/images/insurers/victoria-seguros.svg" },
  { name: "PAX Assistance", src: "/images/insurers/pax-assistance.png" },
  { name: "Integrity Seguros", src: "/images/insurers/integrity-seguros.svg" },
];

function LogoSet({ hidden = false }: { hidden?: boolean }) {
  return (
    <div aria-hidden={hidden || undefined} className="insurer-logo-set">
      {insurers.map((insurer) => (
        <div key={insurer.name} className="relative h-9 w-32 shrink-0 grayscale">
          <Image src={insurer.src} alt={hidden ? "" : insurer.name} fill sizes="128px" className="object-contain" />
        </div>
      ))}
    </div>
  );
}

export default function InsurerMarquee() {
  return (
    <section aria-labelledby="insurers-title" className="overflow-hidden border-y border-foreground/15 bg-white py-8">
      <div className="mx-auto max-w-[88rem] px-6 sm:px-8">
        <div className="mb-7 flex items-center gap-5 sm:gap-7">
          <span aria-hidden="true" className="relative h-px flex-1 bg-foreground/30 after:absolute after:-right-0.5 after:top-1/2 after:size-1.5 after:-translate-y-1/2 after:rounded-full after:bg-foreground/60" />
          <h2 id="insurers-title" className="shrink-0 text-center text-lg tracking-[-0.02em]">Compañías con las que trabajo</h2>
          <span aria-hidden="true" className="relative h-px flex-1 bg-foreground/30 before:absolute before:-left-0.5 before:top-1/2 before:size-1.5 before:-translate-y-1/2 before:rounded-full before:bg-foreground/60" />
        </div>
        <div className="insurer-viewport mx-auto max-w-[72rem]" aria-label="Compañías aseguradoras">
          <div className="insurer-marquee">
            <LogoSet />
            <LogoSet hidden />
          </div>
        </div>
      </div>
    </section>
  );
}
