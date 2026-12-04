import { site, ssn } from "@/content/site";

export function Footer() {
  return (
    <footer className="bg-deep pt-14 pb-[calc(3.5rem+env(safe-area-inset-bottom))] text-sm text-on-deep">
      <div className="container-page grid gap-10 md:grid-cols-[1.2fr_1fr_1.2fr]">
        <div className="flex flex-col gap-2">
          <p className="font-display text-xl font-extrabold text-on-brand">
            {site.shortName}
          </p>
          <p>
            {site.role} · Matrícula SSN {site.ssnNumber}
          </p>
          <p>{site.area}</p>
        </div>
        <ul className="flex flex-col gap-2">
          <li>
            <a href="#coberturas" className="hover:text-on-brand">Coberturas</a>
          </li>
          <li>
            <a href="#cotizar" className="hover:text-on-brand">Cotizá</a>
          </li>
          <li>
            <a href={site.onlineQuoter.url} target="_blank" rel="noopener" className="hover:text-on-brand">
              {site.onlineQuoter.label}
            </a>
          </li>
          <li>
            <a href={site.social.instagram.url} target="_blank" rel="noopener" className="hover:text-on-brand">
              Instagram {site.social.instagram.handle}
            </a>
          </li>
          {site.social.tiktok.url && (
            <li>
              <a href={site.social.tiktok.url} target="_blank" rel="noopener" className="hover:text-on-brand">
                TikTok {site.social.tiktok.handle}
              </a>
            </li>
          )}
        </ul>
        <div className="rounded-2xl border border-on-brand/15 p-5 text-[0.82rem] leading-relaxed">
          <p className="font-semibold text-on-brand">{ssn.title}</p>
          {ssn.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      </div>
      <div className="container-page mt-12 flex flex-col justify-between gap-2 border-t border-on-brand/15 pt-6 text-[0.82rem] sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.role}
        </p>
        <p>
          Hecho con {"<3"} por{" "}
          <a
            href="https://juanidls.dev/?utm_source=romina-lenarduzzi&utm_medium=referral&utm_campaign=footer-credit"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-on-deep/40 underline-offset-4 hover:text-on-brand hover:decoration-on-brand"
          >
            juanidls.dev
          </a>
        </p>
      </div>
    </footer>
  );
}
