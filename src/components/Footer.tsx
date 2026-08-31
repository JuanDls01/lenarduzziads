import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t border-foreground/15 bg-background py-8">
      <div className="mx-auto flex max-w-[88rem] flex-col items-center justify-between gap-2 px-6 text-sm text-foreground/65 sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {siteConfig.name} — {siteConfig.role}
        </p>
        <p>Hecho con {"<3"} por <a className="underline decoration-foreground/30 underline-offset-4 hover:decoration-foreground" href="https://juanidls.dev/?utm_source=romina-lenarduzzi&utm_medium=referral&utm_campaign=footer-credit" target="_blank" rel="noopener noreferrer">juanidls.dev</a></p>
      </div>
    </footer>
  );
}
