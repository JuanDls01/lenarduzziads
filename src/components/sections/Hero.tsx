import Image from "next/image";
import {
  coverages,
  coveragesSection,
  hero,
  site,
  whatsappLink,
} from "@/content/site";
import { coverageIcons, WhatsAppIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";
import portrait from "../../../public/images/portraits/romina-lenarduzzi.png";

export function Hero() {
  return (
    <section className="overflow-hidden pt-10 pb-12 sm:pt-16 sm:pb-16">
      <div className="container-page grid items-center gap-12 md:grid-cols-[1.15fr_1fr] md:gap-10">
        <div className="animate-rise">
          <h1 className="font-display text-[clamp(2.6rem,6.6vw,5.4rem)] leading-[0.98] font-extrabold tracking-[-0.035em]">
            {hero.title}{" "}
            <span className="text-brand-text">{hero.titleHighlight}</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-lg text-muted sm:text-xl">
            {hero.lead}
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={whatsappLink()} external>
              <WhatsAppIcon className="size-5" />
              {hero.primaryCta}
            </ButtonLink>
            <ButtonLink href="#cotizar" variant="outline">
              {hero.secondaryCta}
            </ButtonLink>
          </div>
          <p className="mt-8 text-sm text-muted">
            {hero.note}
          </p>
        </div>

        <Seal />
      </div>

      <Highlights />
    </section>
  );
}

/*
  El sello: la foto de Romi dentro del aro lila con texto circular,
  igual que su foto de perfil de Instagram. El texto gira muy lento.
*/
function Seal() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[31rem] animate-rise [animation-delay:120ms] md:mr-0">
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 size-full"
        aria-hidden="true"
      >
        <circle cx="200" cy="200" r="198" className="fill-lilac" />
        <path
          id="seal-path"
          d="M200,200 m-172,0 a172,172 0 1,1 344,0 a172,172 0 1,1 -344,0"
          fill="none"
        />
        <g className="origin-center animate-seal">
          <text className="fill-on-brand font-display text-[19px] font-semibold tracking-[0.2em] uppercase">
            <textPath href="#seal-path" textLength="1076" lengthAdjust="spacing">
              {hero.sealText}
            </textPath>
          </text>
        </g>
      </svg>
      <div className="absolute inset-[13%] overflow-hidden rounded-full bg-brand ring-[6px] ring-brand">
        <Image
          src={portrait}
          alt={`${site.name}, ${site.role}`}
          priority
          sizes="(min-width: 768px) 22rem, 80vw"
          className="size-full object-cover object-[50%_28%]"
        />
      </div>
    </div>
  );
}

/*
  Fila de coberturas con círculos violetas, como las historias
  destacadas de Instagram. Tocar uno lleva al cotizador con ese
  seguro ya elegido (ver QuoteForm).
*/
function Highlights() {
  return (
    <div className="container-page mt-14 sm:mt-16">
      <h2 className="font-display text-lg font-bold">
        {coveragesSection.highlightsTitle}
      </h2>
      <ul className="-mx-5 mt-5 flex snap-x gap-3 overflow-x-auto px-5 pb-3 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:gap-x-2 sm:gap-y-6 sm:overflow-visible sm:px-0">
        {coverages.map((coverage) => {
          const Icon = coverageIcons[coverage.icon];
          return (
            <li key={coverage.name} className="shrink-0 snap-start">
              <a
                href="#cotizar"
                data-pick={coverage.name}
                className="group flex w-21 flex-col items-center gap-2.5 text-center"
              >
                <span className="grid size-18 place-items-center rounded-full bg-brand text-on-brand ring-2 ring-transparent ring-offset-[3px] ring-offset-paper transition-[box-shadow,scale] duration-300 ease-out-strong group-hover:ring-lilac group-focus-visible:ring-lilac group-active:scale-95">
                  <Icon className="size-8" strokeWidth={1.4} aria-hidden="true" />
                </span>
                <span className="text-[0.7rem] leading-tight font-bold tracking-[0.06em] uppercase">
                  {coverage.shortName}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
