import { ArrowRight, ArrowUpRight } from "lucide-react";
import {
  coverages,
  coveragesSection,
  insurers,
  whatsappLink,
} from "@/content/site";
import { coverageIcons } from "@/components/icons";

export function Coverages() {
  return (
    <section id="coberturas" className="border-t border-line py-20 sm:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[22rem_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] sm:text-5xl">
            {coveragesSection.title}
          </h2>
          <p className="mt-5 max-w-[40ch] text-lg text-muted">
            {coveragesSection.lead}
          </p>
          <div className="mt-10 border-t border-line pt-5">
            <h3 className="text-sm font-semibold">
              {coveragesSection.insurersTitle}
            </h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
              {insurers.join(" · ")}
            </p>
          </div>
        </div>

        <ul className="grid border-t border-line sm:grid-cols-2 sm:gap-x-10">
          {coverages.map((coverage) => {
            const Icon = coverageIcons[coverage.icon];
            return (
              <li
                key={coverage.name}
                className="flex gap-4 border-b border-line py-6"
              >
                <span className="grid size-11 shrink-0 place-items-center rounded-full bg-brand text-on-brand">
                  <Icon className="size-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <h3 className="font-display text-xl font-bold tracking-tight">
                    {coverage.name}
                  </h3>
                  <p className="text-muted">{coverage.description}</p>
                  <div className="mt-1 flex flex-wrap gap-x-5 gap-y-1">
                    <a
                      href="#cotizar"
                      data-pick={coverage.name}
                      className="inline-flex items-center gap-1 font-semibold text-brand-text underline-offset-4 hover:underline"
                    >
                      Consultar
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                    {coverage.onlineQuoter && (
                      <a
                        href={coverage.onlineQuoter.url}
                        target="_blank"
                        rel="noopener"
                        className="inline-flex items-center gap-1 font-semibold text-brand-text underline-offset-4 hover:underline"
                      >
                        {coverage.onlineQuoter.label}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
          <li className="flex flex-col gap-1.5 border-b border-line py-6 sm:col-span-2">
            <h3 className="font-display text-xl font-bold tracking-tight">
              {coveragesSection.otherTitle}
            </h3>
            <p className="max-w-[60ch] text-muted">{coveragesSection.otherText}</p>
            <a
              href={whatsappLink(coveragesSection.otherMessage)}
              target="_blank"
              rel="noopener"
              className="mt-1 inline-flex items-center gap-1 self-start font-semibold text-brand-text underline-offset-4 hover:underline"
            >
              {coveragesSection.otherCta}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
