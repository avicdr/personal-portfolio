import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site";

const size = { width: 1200, height: 630 };

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#0a0a0b",
          backgroundImage:
            "radial-gradient(circle at 75% 0%, rgba(139,92,246,0.35), transparent 55%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: "white",
              color: "#0a0a0b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 32,
              fontWeight: 700,
            }}
          >
            O
          </div>
          <span style={{ fontSize: 28, color: "#a1a1aa" }}>{siteConfig.handle}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1.05, maxWidth: 900 }}>
            Building the quiet machinery behind great software.
          </div>
          <div style={{ fontSize: 32, color: "#a1a1aa" }}>
            {siteConfig.name} · {siteConfig.role}
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 24, color: "#71717a" }}>
          <span>React</span>
          <span>·</span>
          <span>Next.js</span>
          <span>·</span>
          <span>Rust</span>
          <span>·</span>
          <span>Distributed Systems</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
