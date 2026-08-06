import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

const navLinks = [
  { href: "#coberturas", label: "Coberturas" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-background/80 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="#" className="text-lg font-bold text-brand-dark">
          {siteConfig.name}
        </Link>
        <nav className="hidden gap-8 text-sm font-medium text-foreground/80 sm:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-brand-dark"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#contacto"
          className="rounded-full bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-dark"
        >
          Contactame
        </a>
      </div>
    </header>
  );
}
