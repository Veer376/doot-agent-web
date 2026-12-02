import { ImageResponse } from "next/og";

export const alt =
  "DootAgent: agents that use tools, keep state, and pause for a human decision";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fafafa",
          color: "#111111",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg
            width="88"
            height="88"
            viewBox="0 0 120 120"
          >
            <circle
              cx="43"
              cy="60"
              r="26"
              fill="#6b6b6b"
              stroke="#fafafa"
              strokeWidth="3"
            />
            <circle
              cx="77"
              cy="60"
              r="26"
              fill="#111111"
              stroke="#fafafa"
              strokeWidth="3"
            />
          </svg>
          <span style={{ fontSize: 52, fontWeight: 700 }}>DootAgent</span>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 64,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: -1.5,
            maxWidth: 1000,
          }}
        >
          Agents that use tools, keep state, and pause for a human decision.
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#555555" }}>
          LangGraph · FastAPI · PostgreSQL checkpoints · Redis stream replay
        </div>
      </div>
    ),
    size,
  );
}
