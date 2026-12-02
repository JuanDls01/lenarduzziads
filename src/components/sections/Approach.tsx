import { reasons, steps } from "@/content/site";

/* "Por qué trabajar conmigo" + "Cómo trabajo". */
export function Approach() {
  return (
    <section id="como-trabajo" className="py-20 sm:py-28">
      <div className="container-page">
        <h2 className="max-w-[16ch] font-display text-4xl leading-none font-extrabold tracking-[-0.03em] sm:text-5xl">
          {reasons.title}
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-line">
          {reasons.items.map((item) => (
            <div key={item.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
              <h3 className="font-display text-2xl font-bold tracking-tight">
                {item.title}
              </h3>
              <p className="mt-3 text-muted">{item.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-24 sm:mt-32">
          <h2 className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] sm:text-5xl">
            {steps.title}
          </h2>
          <ol className="relative mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <span
              aria-hidden="true"
              className="absolute top-7 right-0 left-0 hidden h-px bg-line lg:block"
            />
            {steps.items.map((step, index) => (
              <li key={step.title} className="relative">
                <span className="relative grid size-14 place-items-center rounded-full bg-brand font-display text-2xl font-extrabold text-on-brand ring-8 ring-paper">
                  {index + 1}
                </span>
                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
