import { ImageResponse } from "next/og";
import { profile } from "@/data/site";

/**
 * Social share preview (LinkedIn, Facebook, WhatsApp, X…), generated at build time.
 * Mirrors the site: grid background, "TH" logo, the headline with a lime highlight.
 */
export const alt = `${profile.name} — Full-stack MERN developer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#0B0D0E";
const PAPER = "#F2F3EF";
const LIME = "#C6F432";
const VOLT = "#2B4BFF";
const DIM = "#5E646B";

export default function OpenGraphImage() {
  const tags = ["MongoDB", "Express", "React", "Next.js", "Node.js"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: PAPER,
          backgroundImage:
            "linear-gradient(to right, rgba(11,13,14,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(11,13,14,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: INK,
          fontFamily: "sans-serif",
        }}
      >
        {/* Logo row */}
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 64,
              height: 64,
              background: INK,
              color: LIME,
              fontSize: 26,
              fontWeight: 700,
              fontFamily: "monospace",
            }}
          >
            TH
          </div>
          <div style={{ display: "flex", fontSize: 34, fontWeight: 700 }}>
            taslimul<span style={{ color: VOLT }}>.com</span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, lineHeight: 1.02, letterSpacing: -3 }}>
          <div style={{ display: "flex" }}>I engineer</div>
          <div style={{ display: "flex" }}>
            <span style={{ background: LIME, padding: "0 14px" }}>web apps</span>
          </div>
          <div style={{ display: "flex" }}>that ship fast.</div>
        </div>

        {/* Footer row */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontSize: 28, color: DIM }}>
            {profile.name} · Full-stack MERN developer
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            {tags.map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  border: `2px solid ${INK}`,
                  padding: "6px 12px",
                  fontSize: 20,
                  fontFamily: "monospace",
                }}
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
