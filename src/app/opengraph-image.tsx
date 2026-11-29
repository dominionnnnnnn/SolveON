import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default social share card (WhatsApp, LinkedIn, X, Slack...). Pages inherit it.
export default function Image() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0B0B0B",
        color: "#ffffff",
        padding: 80,
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 40, fontWeight: 700 }}
      >
        <div style={{ width: 20, height: 20, borderRadius: 10, background: "#4ade80" }} />
        {site.name}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ fontSize: 76, fontWeight: 700, lineHeight: 1.1, maxWidth: 980 }}>
          Software built around what you actually need
        </div>
        <div style={{ fontSize: 32, color: "#a3a3a3", maxWidth: 900 }}>{site.tagline}</div>
      </div>
      <div style={{ fontSize: 28, color: "#4ade80" }}>{site.url.replace(/^https?:\/\//, "")}</div>
    </div>,
    { ...size },
  );
}
