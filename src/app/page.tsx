import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Coverages from "@/components/Coverages";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppFloatingButton from "@/components/WhatsAppFloatingButton";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero />
        <Coverages />
        <About />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
