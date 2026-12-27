import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Xander-Grills-Me: pitch your app idea and get grilled";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const REPLIES = ["Coaches", "Parents", "Honestly, me"];

export default async function Image() {
  const geist = await readFile(path.join(process.cwd(), "assets/Geist-SemiBold.ttf"));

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
          background: "linear-gradient(135deg, #ff8a3d 0%, #f97316 45%, #c2410c 100%)",
          color: "#0a0a0b",
          fontFamily: "Geist",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34 }}>Xander-Grills-Me</div>
          <div style={{ fontSize: 108, letterSpacing: -5, lineHeight: 1, marginTop: 20 }}>
            Got an app idea?
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
          <div
            style={{
              display: "flex",
              background: "#0a0a0b",
              color: "#ededed",
              fontSize: 52,
              letterSpacing: -1,
              padding: "30px 42px",
              borderRadius: "40px 40px 40px 8px",
            }}
          >
            Cool. Who is it actually for?
          </div>
          <div style={{ display: "flex", gap: 18, marginTop: 26 }}>
            {REPLIES.map((reply) => (
              <div
                key={reply}
                style={{
                  display: "flex",
                  background: "#fff7ed",
                  fontSize: 36,
                  padding: "18px 34px",
                  borderRadius: 999,
                }}
              >
                {reply}
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Geist", data: geist, weight: 600, style: "normal" }] },
  );
}
