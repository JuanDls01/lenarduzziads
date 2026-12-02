import { about } from "@/content/site";

export function About() {
  return (
    <section id="sobre-mi" className="border-t border-line py-20 sm:py-28">
      <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <figure>
          <blockquote className="font-display text-[clamp(2rem,4.4vw,3.4rem)] leading-[1.05] font-bold tracking-[-0.025em] text-brand-text">
            <span aria-hidden="true">“</span>
            {about.quote}
            <span aria-hidden="true">”</span>
          </blockquote>
        </figure>

        <div className="flex flex-col gap-5">
          <h2 className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] sm:text-5xl">
            {about.title}
          </h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="max-w-[58ch] text-lg text-muted">
              {paragraph}
            </p>
          ))}
          <ul className="mt-2 flex flex-wrap gap-2">
            {about.facts.map((fact) => (
              <li
                key={fact}
                className="rounded-full bg-surface px-4 py-1.5 text-[0.95rem] font-medium"
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
