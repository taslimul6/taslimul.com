import { ImageResponse } from "next/og";

/** Browser-tab favicon: the "TH" monogram from the logo (lime on near-black). */
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#0B0D0E",
          color: "#C6F432",
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: -0.5,
          fontFamily: "monospace",
        }}
      >
        TH
      </div>
    ),
    size,
  );
}
