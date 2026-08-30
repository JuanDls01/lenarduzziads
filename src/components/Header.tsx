"use client";

import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#coberturas", label: "Seguros", hasIndicator: true },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Esperamos a que el hero quede detrás de todo el header antes de
    // transparentarlo; así no asoma el fondo general entre ambos.
    const onScroll = () => setScrolled(window.scrollY > 84);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`mx-auto max-w-[88rem] rounded-2xl border px-5 backdrop-blur-md transition-colors duration-200 sm:px-9 ${
          scrolled
          ? "border-black/15 bg-background/80"
          : "border-black/10 bg-background/80"
      }`}
      >
      <div className="flex items-center justify-between py-2 sm:py-[1.15rem]">
        <Link
          href="#"
          className="text-xl font-medium tracking-[-0.04em] text-foreground sm:text-[1.35rem]"
        >
          Romi Lenarduzzi
        </Link>
        <nav aria-label="Navegación principal" className="hidden items-center gap-8 text-sm font-medium text-foreground lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex items-center gap-1.5 transition-opacity duration-200 hover:opacity-60"
            >
              {link.label}
              {link.hasIndicator ? <ChevronDown aria-hidden="true" className="size-3.5" /> : null}
            </a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="pressable inline-flex min-h-10 items-center rounded-md border border-control/80 bg-background px-5 py-2 text-[0.8125rem] font-semibold text-control hover:bg-control hover:text-control-foreground sm:min-h-11 sm:px-6 sm:text-sm"
        >
          Hablemos
        </a>
      </div>
      </div>
    </header>
  );
}
