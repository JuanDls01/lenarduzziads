import Header from "@/components/Header";
import Hero from "@/components/Hero";
import InsurerMarquee from "@/components/InsurerMarquee";
import Coverages from "@/components/Coverages";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export default function Home() {
  return (
    <>
      <a
        href="#contenido"
        className="sr-only fixed left-4 top-4 z-[60] rounded-md bg-control px-4 py-3 text-sm font-semibold text-control-foreground focus:not-sr-only"
      >
        Ir al contenido
      </a>
      <Header />
      <main id="contenido" className="flex-1">
        <Hero />
        <InsurerMarquee />
        <Coverages />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
