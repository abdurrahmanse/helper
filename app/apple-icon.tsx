import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #07152B 0%, #0F2C59 55%, #1D4ED8 100%)",
          borderRadius: 36,
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 900, lineHeight: 1 }}>H</div>
        <div
          style={{
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: 3,
            color: "#BFDBFE",
            marginTop: 4,
          }}
        >
          HELPER
        </div>
      </div>
    ),
    { ...size }
  );
}
