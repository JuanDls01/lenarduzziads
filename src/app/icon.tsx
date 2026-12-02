import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

/*
  Favicon: la cara de Romi dentro del aro lila, como su foto de perfil
  de Instagram. Usa public/images/portraits/romina-lenarduzzi-face.png.
  Excepción a "nada de style inline": Satori solo entiende estilos inline.
*/
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export async function faceDataUrl() {
  const file = await readFile(
    join(process.cwd(), "public/images/portraits/romina-lenarduzzi-face.png"),
  );
  return `data:image/png;base64,${file.toString("base64")}`;
}

export default async function Icon() {
  const face = await faceDataUrl();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          borderRadius: "50%",
          background: "#9a89bd",
          padding: 5,
        }}
      >
        <img
          src={face}
          alt=""
          width={54}
          height={54}
          style={{ borderRadius: "50%", border: "2px solid #724cc5" }}
        />
      </div>
    ),
    size,
  );
}
