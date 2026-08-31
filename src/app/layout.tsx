import type { Metadata } from "next";
import { Geist, Newsreader } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const title = "Romina Lenarduzzi | Seguros en Santa Fe";
const description =
  "Asesoramiento en seguros de auto, hogar, moto, comercio, accidentes personales y retiro en Santa Fe Capital. Soy Romina Lenarduzzi, Productora Asesora.";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.url}/#romina-lenarduzzi`,
      name: siteConfig.name,
      url: siteConfig.url,
      jobTitle: siteConfig.role,
      email: siteConfig.email,
      telephone: `+${siteConfig.whatsappNumber}`,
      areaServed: {
        "@type": "City",
        name: "Santa Fe Capital",
        containedInPlace: {
          "@type": "Country",
          name: "Argentina",
        },
      },
      hasCredential: {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "Matrícula de Productora Asesora de Seguros",
        identifier: "67142",
      },
      knowsAbout: [
        "Seguros de auto",
        "Seguros de hogar",
        "Seguros de moto",
        "Accidentes personales",
        "Seguro integral de comercio",
        "Seguro de retiro",
      ],
    },
  ],
};

export const metadata: Metadata = {
  // TODO: reemplazar por el dominio real al publicar.
  metadataBase: new URL(siteConfig.url),
  title: {
    default: title,
    template: "%s | Romina Lenarduzzi",
  },
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title,
    description,
    url: "/",
    type: "website",
    locale: "es_AR",
    siteName: "Romina Lenarduzzi — Seguros",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/twitter-image"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-AR"
      className={`${geistSans.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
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
