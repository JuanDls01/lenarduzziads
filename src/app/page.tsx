import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { Coverages } from "@/components/sections/Coverages";
import { PolicyReview } from "@/components/sections/PolicyReview";
import { QuoteForm } from "@/components/sections/QuoteForm";
import { Approach } from "@/components/sections/Approach";
import { About } from "@/components/sections/About";
import { Reviews } from "@/components/sections/Reviews";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppFab } from "@/components/sections/WhatsAppFab";

/*
  Orden de las secciones de la home. Para mover una sección, se mueve
  su línea acá. Cada sección vive en src/components/sections/ y toma
  sus textos de src/content/site.ts.
*/
export default function Home() {
  return (
    <>
      <a
        href="#inicio"
        className="sr-only fixed top-4 left-4 z-50 rounded-full bg-brand px-5 py-3 font-semibold text-on-brand focus:not-sr-only"
      >
        Ir al contenido
      </a>
      <Header />
      <main id="inicio" className="flex-1">
        <Hero />
        <Coverages />
        <PolicyReview />
        <QuoteForm />
        <Approach />
        <About />
        <Reviews />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
