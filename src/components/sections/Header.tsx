import { site } from "@/content/site";
import { ThemeToggle } from "@/components/ThemeToggle";
import { ButtonLink } from "@/components/ui/ButtonLink";

const links = [
  { href: "#coberturas", label: "Coberturas" },
  { href: "#sobre-mi", label: "Sobre mí" },
  { href: "#como-trabajo", label: "Cómo trabajo" },
  { href: "#contacto", label: "Contacto" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="container-page flex min-h-18 items-center justify-between gap-4">
        <a href="#inicio" className="flex flex-col leading-tight">
          <span className="font-display text-xl font-extrabold tracking-tight">
            {site.shortName}
          </span>
          <span className="text-xs text-muted">{site.role}</span>
        </a>
        <nav aria-label="Principal" className="flex items-center gap-1 sm:gap-2">
          <ul className="mr-2 hidden items-center gap-6 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[0.95rem] text-muted underline-offset-4 transition-colors hover:text-ink hover:underline"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <ThemeToggle />
          <ButtonLink href="#cotizar" className="min-h-11 px-5">
            Cotizá
          </ButtonLink>
        </nav>
      </div>
    </header>
  );
}
