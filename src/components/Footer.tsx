import { siteConfig } from "@/lib/site-config";

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-white py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 text-sm text-foreground/60 sm:flex-row">
        <p>
          © {new Date().getFullYear()} {siteConfig.name} — {siteConfig.role}
        </p>
        <p>{siteConfig.location}</p>
      </div>
    </footer>
  );
}
