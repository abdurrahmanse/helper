import { ImageResponse } from "next/og";

export const alt = "HELPER — Your Guide to Global Careers";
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
          padding: 64,
          background:
            "linear-gradient(135deg, #061326 0%, #0F2C59 58%, #1D4ED8 100%)",
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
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
                color: "#0F2C59",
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
              <span style={{ fontSize: 14, color: "#BFDBFE", letterSpacing: 2 }}>
                YOUR GUIDE TO GLOBAL CAREERS
              </span>
            </div>
          </div>

          <div
            style={{
              padding: "10px 20px",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.25)",
              background: "rgba(255,255,255,0.1)",
              fontSize: 16,
              fontWeight: 600,
              color: "#DBEAFE",
            }}
          >
            Independent Guidance • Zero Middlemen
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 900,
              lineHeight: 1.08,
              maxWidth: 920,
            }}
          >
            Global Careers, Guided Without Brokers.
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#DBEAFE",
              maxWidth: 880,
              lineHeight: 1.4,
            }}
          >
            ATS CVs • Passports &amp; Attestation • Direct Employer Portals •
            Work Visas &amp; PR
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            paddingTop: 24,
            fontSize: 18,
            color: "#BFDBFE",
          }}
        >
          <span>Doctors • Nurses • Engineers • IT • Skilled Professionals</span>
          <span style={{ fontWeight: 700, color: "#FFFFFF" }}>
            YouTube &amp; Facebook Career Hub
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
