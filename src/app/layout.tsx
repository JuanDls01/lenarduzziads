import type { Metadata } from "next";
import { Geist, Fraunces } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz"],
});

const title = "Romina Lenarduzzi | Productora Asesora de Seguros en Santa Fe";
const description =
  "Romina Lenarduzzi, Productora Asesora de Seguros en Santa Fe Capital. Seguros de auto, hogar, moto, comercio, accidentes personales y retiro.";

export const metadata: Metadata = {
  // TODO: reemplazar por el dominio real al publicar.
  metadataBase: new URL("https://rominalenarduzzi.com.ar"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "es_AR",
    siteName: "Romina Lenarduzzi — Seguros",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
