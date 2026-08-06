"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "#coberturas", label: "Coberturas" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-background/80 backdrop-blur-sm transition-[border-color,box-shadow] duration-200 ${
        scrolled
          ? "border-black/5 shadow-[0_1px_2px_oklch(0_0_0/0.03),0_4px_12px_oklch(0_0_0/0.04)]"
          : "border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="#"
          className="font-display text-lg font-semibold tracking-[-0.01em] text-brand-dark"
        >
          {siteConfig.name}
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-foreground/80 sm:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-200 hover:text-brand-dark"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="pressable rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          Contactame
        </a>
      </div>
    </header>
  );
}
