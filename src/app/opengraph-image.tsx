import { PROFILE, PUBLICATION } from "@/data/cv"
import { ImageResponse } from "next/og"

export const dynamic = "force-static"
export const alt = "Do Ly Anh Kiet — AI Engineer Portfolio"
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = "image/png"

export default function Image() {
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
          backgroundColor: "#06060A",
          backgroundImage:
            "radial-gradient(circle at 82% 24%, rgba(56, 189, 248, 0.24), transparent 45%), radial-gradient(circle at 20% 85%, rgba(234, 138, 87, 0.16), transparent 45%)",
          color: "#F3F1EB",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: "0.18em",
            color: "#9D9FA9",
          }}
        >
          <span>{PROFILE.name.toUpperCase()}</span>
          <span>{PROFILE.role.toUpperCase()}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 66,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
            }}
          >
            Intelligence, Engineered.
          </div>
          <div
            style={{
              fontSize: 34,
              fontWeight: 400,
              color: "#C4C6D0",
              letterSpacing: "-0.01em",
            }}
          >
            From Research to Production.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.14)",
            paddingTop: 28,
            fontSize: 20,
            color: "#D4D6DF",
          }}
        >
          <span>Ofivi AI · Grounded RAG · Degraded OCR</span>
          <span style={{ color: "#38BDF8" }}>
            {PUBLICATION.venue} Q1 ({PUBLICATION.year})
          </span>
        </div>
      </div>
    ),
    { ...size }
  )
}
