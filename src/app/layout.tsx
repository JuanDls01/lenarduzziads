import type { Metadata, Viewport } from "next";
import { Gabarito, Hanken_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { coverages, site } from "@/content/site";
import "./globals.css";

const gabarito = Gabarito({
  variable: "--font-gabarito",
  subsets: ["latin"],
  display: "swap",
});

const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

const title = `${site.name} | ${site.role}`;
const description = `${site.name}, ${site.role} con atención en todo el país. ${coverages
  .map((c) => c.name)
  .join(", ")}. Matrícula SSN ${site.ssnNumber}.`;

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#romina-lenarduzzi`,
      name: site.name,
      url: site.url,
      jobTitle: site.role,
      email: site.email,
      telephone: `+${site.whatsapp.number}`,
      sameAs: [site.social.instagram.url, site.social.tiktok.url],
      areaServed: { "@type": "Country", name: "Argentina" },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Matrícula de Productora Asesora de Seguros",
        identifier: site.ssnNumber,
      },
      knowsAbout: coverages.map((c) => `Seguro de ${c.name}`),
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.name}` },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    locale: "es_AR",
    siteName: `${site.name} · Seguros`,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = {
  themeColor: "#724cc5",
  viewportFit: "cover",
};

/*
  Aplica el modo guardado antes de pintar, para que no parpadee.
  Claro por defecto; oscuro solo si la persona lo eligió con el botón.
*/
const themeScript = `try{if(localStorage.getItem("romi-tema")==="dark")document.documentElement.dataset.theme="dark"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      data-theme="light"
      suppressHydrationWarning
      className={`${gabarito.variable} ${hanken.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-paper font-sans text-[1.0625rem] leading-relaxed text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
