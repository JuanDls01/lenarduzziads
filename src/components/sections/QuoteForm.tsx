"use client";

import { useEffect, useState } from "react";
import { coverages, quote, whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";

/*
  Cotizador rápido. No envía nada a ningún servidor: con lo que la
  persona completa arma un mensaje y abre WhatsApp listo para mandar.

  Cualquier link de la página con data-pick="<nombre del seguro>"
  (los círculos de la portada, "Consultar" en coberturas) elige ese
  seguro acá antes de bajar al cotizador.
*/
export function QuoteForm() {
  const [type, setType] = useState(coverages[0].name);
  const [name, setName] = useState("");
  const [place, setPlace] = useState("");
  const [detail, setDetail] = useState("");
  const [extra, setExtra] = useState("");

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const link = (event.target as Element).closest<HTMLElement>("[data-pick]");
      const picked = link?.dataset.pick;
      if (picked && coverages.some((c) => c.name === picked)) setType(picked);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const coverage = coverages.find((c) => c.name === type) ?? coverages[0];

  let message = `Hola Romina${name.trim() ? `, soy ${name.trim()}` : ""}. Quiero cotizar un seguro de ${type}.`;
  if (detail.trim()) message += ` ${coverage.quoteQuestion}: ${detail.trim()}.`;
  if (place.trim()) message += ` Localidad: ${place.trim()}.`;
  if (extra.trim()) message += ` ${extra.trim()}`;

  const field =
    "min-h-12 w-full rounded-xl border border-line bg-paper px-4 py-3 text-base text-ink placeholder:text-muted/80 transition-colors focus:border-brand focus:outline-none focus-visible:outline-none";
  const label = "text-sm font-semibold";

  return (
    <section id="cotizar" className="bg-surface py-20 sm:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] sm:text-5xl">
            {quote.title}
          </h2>
          <p className="mt-5 max-w-[44ch] text-lg text-muted">{quote.lead}</p>
        </div>

        <form
          onSubmit={(event) => event.preventDefault()}
          className="grid gap-5 sm:grid-cols-2"
        >
          <fieldset className="sm:col-span-2">
            <legend className={label}>{quote.typeLabel}</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {coverages.map((c) => (
                <label
                  key={c.name}
                  className="cursor-pointer rounded-full border border-line bg-paper px-4 py-2 text-[0.95rem] font-medium transition-[color,background-color,border-color,scale] duration-150 ease-out-strong hover:border-brand active:scale-[0.97] motion-reduce:active:scale-100 has-checked:border-brand has-checked:bg-brand has-checked:text-on-brand has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand"
                >
                  <input
                    type="radio"
                    name="tipo"
                    value={c.name}
                    checked={type === c.name}
                    onChange={() => setType(c.name)}
                    className="sr-only"
                  />
                  {c.shortName}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="flex flex-col gap-2">
            <label htmlFor="q-name" className={label}>
              {quote.nameLabel}
            </label>
            <input
              id="q-name"
              autoComplete="given-name"
              placeholder={quote.namePlaceholder}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={field}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="q-place" className={label}>
              {quote.placeLabel}
            </label>
            <input
              id="q-place"
              autoComplete="address-level2"
              placeholder={quote.placePlaceholder}
              value={place}
              onChange={(e) => setPlace(e.target.value)}
              className={field}
            />
          </div>
          {/*
            La pregunta cambia según el seguro elegido. Con key={type} se
            vuelve a montar y aparece con un fundido corto, así se nota el
            cambio en vez de saltar de golpe.
          */}
          <div key={type} className="flex animate-fade flex-col gap-2 sm:col-span-2">
            <label htmlFor="q-detail" className={label}>
              {coverage.quoteQuestion}
            </label>
            <input
              id="q-detail"
              placeholder={coverage.quoteExample}
              value={detail}
              onChange={(e) => setDetail(e.target.value)}
              className={field}
            />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <label htmlFor="q-extra" className={label}>
              {quote.extraLabel}
            </label>
            <textarea
              id="q-extra"
              rows={3}
              placeholder={quote.extraPlaceholder}
              value={extra}
              onChange={(e) => setExtra(e.target.value)}
              className={`${field} resize-y`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
            <ButtonLink href={whatsappLink(message)} external>
              <WhatsAppIcon className="size-5" />
              {quote.submit}
            </ButtonLink>
            <span className="text-sm text-muted">{quote.note}</span>
          </div>
        </form>
      </div>
    </section>
  );
}
