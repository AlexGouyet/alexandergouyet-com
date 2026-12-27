import { ImageResponse } from "next/og";

export const alt = "Alexander Gouyet";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 96,
          background: "#0a0a0b",
          borderBottom: "16px solid #f97316",
          color: "#ededed",
        }}
      >
        <div style={{ fontSize: 96, letterSpacing: -3 }}>Alexander Gouyet</div>
        <div style={{ fontSize: 40, color: "#8a8d99", marginTop: 24 }}>
          AI Growth Engineer at Texas Sports Academy
        </div>
        <div style={{ fontSize: 32, color: "#f97316", marginTop: 72 }}>alexandergouyet.com</div>
      </div>
    ),
    size,
  );
}
