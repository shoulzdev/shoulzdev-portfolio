import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.brand}: ${site.name}, Software Engineer`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0c",
          color: "#ecebe6",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          border: "2px solid #2b2b33",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#8f8f9b" }}>
          <span>{site.name}</span>
          <span>Software Engineer</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 120, fontWeight: 800, lineHeight: 0.95 }}>
          <span>ENGINEERING IDEAS</span>
          <span>
            INTO <span style={{ color: "#8b5cff", marginLeft: 24 }}>REALITY.</span>
          </span>
        </div>
        <div style={{ fontSize: 48, fontWeight: 800, letterSpacing: 8, color: "#b9a0ff" }}>{site.brand}</div>
      </div>
    ),
    size,
  );
}
