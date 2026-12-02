import { reviews, reviewsSection } from "@/content/site";

/* Solo aparece cuando hay reseñas reales cargadas en src/content/site.ts. */
export function Reviews() {
  if (reviews.length === 0) return null;

  return (
    <section className="border-t border-line py-20 sm:py-28">
      <div className="container-page">
        <h2 className="font-display text-4xl leading-none font-extrabold tracking-[-0.03em] sm:text-5xl">
          {reviewsSection.title}
        </h2>
        <ul className="mt-12 grid gap-10 md:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.text}>
              <figure className="flex h-full flex-col gap-4 border-t-2 border-brand pt-6">
                <blockquote className="text-xl leading-snug">
                  “{review.text}”
                </blockquote>
                <figcaption className="mt-auto text-sm text-muted">
                  <span className="font-semibold text-ink">{review.author}</span>
                  {" · "}
                  {review.place}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
