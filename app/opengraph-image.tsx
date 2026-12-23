import { ImageResponse } from "next/og";

export const alt =
  "HELPER — Skilled Bangladeshi Manpower • Legal, Low-Cost Global Careers";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          padding: 64,
          background: "#00543E",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Subtle Bangladesh Rising Sun Accent */}
        <div
          style={{
            position: "absolute",
            right: -60,
            top: 90,
            width: 420,
            height: 420,
            borderRadius: 999,
            background: "#F42A41",
            opacity: 0.22,
          }}
        />

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                background: "#FFFFFF",
                color: "#006A4E",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 32,
                fontWeight: 900,
              }}
            >
              H
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: 1 }}>
                HELPER
              </span>
              <span
                style={{ fontSize: 14, color: "#D3ECE0", letterSpacing: 2 }}
              >
                BANGLADESH MANPOWER GUIDE
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: 999,
              background: "#F42A41",
              fontSize: 16,
              fontWeight: 700,
              color: "#FFFFFF",
            }}
          >
            100% Legal • Zero Brokers
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div
            style={{
              fontSize: 62,
              fontWeight: 900,
              lineHeight: 1.08,
              maxWidth: 920,
            }}
          >
            Go Abroad Legally &amp; Low-Cost — Without Brokers.
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#E6F4EE",
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            Overseas Job Search • ATS CVs • e-Passport, MOFA &amp; BMET •
            Direct Apply Worldwide
          </div>
        </div>

        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.22)",
            paddingTop: 24,
            fontSize: 18,
            color: "#D3ECE0",
          }}
        >
          <span>Doctors • Nurses • Engineers • IT • Skilled Manpower</span>
          <span style={{ fontWeight: 700, color: "#FFFFFF" }}>
            Abdur Rahman • YouTube &amp; Facebook Hub
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
