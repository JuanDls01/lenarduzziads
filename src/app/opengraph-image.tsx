import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

/*
  Imagen que aparece al compartir el link (WhatsApp, Facebook, etc).
  Excepción a la regla de "nada de style inline": el generador de
  imágenes de Next (Satori) solo entiende estilos inline.
  Los colores son los mismos tokens de src/app/globals.css.
*/
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const brand = "#724cc5";
const lilac = "#9a89bd";

export default async function Image() {
  const photo = await readFile(
    join(process.cwd(), "public/images/portraits/romina-lenarduzzi.png"),
  );
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 90px",
          background: brand,
          color: "#fff",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 640 }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1, letterSpacing: -2 }}>
            {site.shortName}
          </div>
          <div style={{ fontSize: 38, marginTop: 24 }}>{site.role}</div>
          <div style={{ fontSize: 28, marginTop: 40, opacity: 0.85 }}>
            {`${site.area} · Mat. SSN ${site.ssnNumber}`}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            width: 400,
            height: 400,
            borderRadius: 400,
            background: lilac,
            padding: 34,
          }}
        >
          <img
            src={photoSrc}
            alt=""
            width={332}
            height={332}
            style={{ borderRadius: 332, objectFit: "cover", objectPosition: "50% 28%" }}
          />
        </div>
      </div>
    ),
    size,
  );
}
