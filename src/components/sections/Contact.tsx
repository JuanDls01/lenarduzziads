import { contact, site, whatsappLink } from "@/content/site";
import {
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { ButtonLink } from "@/components/ui/ButtonLink";

const socialLinks = [
  { ...site.social.instagram, Icon: InstagramIcon },
  { ...site.social.facebook, Icon: FacebookIcon },
  { ...site.social.tiktok, Icon: TikTokIcon },
].filter((link) => link.url);

export function Contact() {
  return (
    <section id="contacto" className="bg-brand py-20 text-on-brand sm:py-28">
      <div className="container-page">
        <h2 className="font-display text-[clamp(2.8rem,7vw,5.5rem)] leading-[0.9] font-black tracking-[-0.02em] uppercase">
          {contact.title}
        </h2>
        <p className="mt-6 max-w-[48ch] text-xl">{contact.lead}</p>

        <div className="mt-14 grid gap-12 border-t border-on-brand/30 pt-10 md:grid-cols-2">
          <div className="flex flex-col items-start gap-3">
            <h3 className="text-sm font-semibold">WhatsApp</h3>
            <p className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
              {site.whatsapp.display}
            </p>
            <p className="max-w-[40ch] opacity-85">
              {contact.whatsappText} {site.hours}.
            </p>
            <ButtonLink href={whatsappLink()} external variant="inverse" className="mt-3">
              <WhatsAppIcon className="size-5" />
              {contact.whatsappCta}
            </ButtonLink>
          </div>
          <div className="flex min-w-0 flex-col items-start gap-3">
            <h3 className="text-sm font-semibold">Mail</h3>
            <p className="font-display text-2xl font-bold tracking-tight break-all sm:text-3xl">
              {site.email}
            </p>
            <p className="max-w-[40ch] opacity-85">{contact.emailText}</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-flex min-h-12 items-center rounded-full border-[1.5px] border-on-brand px-6 font-semibold transition-colors hover:bg-on-brand/10"
            >
              {contact.emailCta}
            </a>
          </div>
        </div>

        {socialLinks.length > 0 && (
          <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-on-brand/30 pt-8">
            <p className="opacity-85">{contact.socialText}</p>
            <ul className="flex flex-wrap gap-2">
              {socialLinks.map(({ handle, url, Icon }) => (
                <li key={url}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener"
                    className="inline-flex min-h-12 items-center gap-2.5 rounded-full border-[1.5px] border-on-brand/50 px-5 font-semibold transition-colors hover:bg-on-brand/10"
                  >
                    <Icon className="size-5" />
                    {handle}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
