import { ImageResponse } from "next/og";

/** Home-screen icon for iPhone / iPad ("Add to Home Screen"). Same monogram as the favicon. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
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
          fontSize: 84,
          fontWeight: 700,
          letterSpacing: -3,
          fontFamily: "monospace",
        }}
      >
        TH
      </div>
    ),
    size,
  );
}
