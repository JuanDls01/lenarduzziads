import { policyReview, whatsappLink } from "@/content/site";
import { ButtonLink } from "@/components/ui/ButtonLink";

/* Placa violeta con texto grande, como los carruseles de Instagram. */
export function PolicyReview() {
  return (
    <section className="bg-brand text-on-brand">
      <div className="container-page grid gap-8 py-16 sm:py-20 md:grid-cols-[auto_1fr] md:items-end md:gap-14">
        <h2 className="font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
          {policyReview.title}
        </h2>
        <div className="flex flex-col items-start gap-6 md:pb-2">
          <p className="max-w-[38ch] text-xl leading-snug sm:text-2xl">
            {policyReview.text}
          </p>
          <ButtonLink
            href={whatsappLink(policyReview.message)}
            external
            variant="inverse"
          >
            {policyReview.cta}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
