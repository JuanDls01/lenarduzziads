import { ImageResponse } from "next/og";
import { faceDataUrl } from "./icon";

/* Ícono para "agregar a inicio" en iPhone. iOS redondea las esquinas solo. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const face = await faceDataUrl();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#9a89bd",
        }}
      >
        <img
          src={face}
          alt=""
          width={150}
          height={150}
          style={{ borderRadius: "50%", border: "4px solid #724cc5" }}
        />
      </div>
    ),
    size,
  );
}
