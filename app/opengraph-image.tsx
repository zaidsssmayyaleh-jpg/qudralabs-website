import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Qudra Labs — Production AI, built by senior practitioners";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * OG card. Editorial layout: brand mark + name top-left, headline at
 * display scale on a deep canvas, terracotta hairline at the foot.
 * Uses system fonts (no external font fetch) so the edge function stays
 * fast and resilient.
 */
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          backgroundColor: "#090706",
          color: "#f6efe7",
          padding: "72px 80px",
          fontFamily:
            "system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 22 }}
        >
          <svg width="48" height="48" viewBox="0 0 64 64">
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              fill="#f6efe7"
              d="M 32 4 A 28 28 0 1 0 32 60 A 28 28 0 1 0 32 4 Z M 32 16 A 16 16 0 1 1 32 48 A 16 16 0 1 1 32 16 Z"
            />
            <path fill="#f6efe7" d="M 38 42 L 56 60 L 50 66 L 32 48 Z" />
            <circle cx="25" cy="29" r="3.6" fill="#db6143" />
            <circle cx="39" cy="29" r="3.6" fill="#db6143" />
          </svg>
          <div style={{ fontSize: 32, fontWeight: 600, letterSpacing: "-0.02em" }}>
            Qudra Labs
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontSize: 18,
              color: "#a8a09a",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
            }}
          >
            Vol. 01 · Practice Brief
          </div>
        </div>

        <div
          style={{
            marginTop: 100,
            fontSize: 96,
            lineHeight: 1.0,
            letterSpacing: "-0.04em",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <span>Enterprise AI</span>
          <span>capability,</span>
          <span style={{ color: "#db6143" }}>built and deployed.</span>
        </div>

        <div
          style={{
            marginTop: "auto",
            paddingTop: 36,
            borderTop: "1px solid #2a221f",
            display: "flex",
            justifyContent: "space-between",
            color: "#9a928c",
            fontSize: 18,
            letterSpacing: "0.06em",
            textTransform: "uppercase",
          }}
        >
          <span>Dallas, TX · US · MENA</span>
          <span>qudralabs.ai</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
