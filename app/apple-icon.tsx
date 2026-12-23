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
          position: "relative",
          background: "#006A4E",
          borderRadius: 36,
          color: "#FFFFFF",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 88,
            height: 88,
            borderRadius: 999,
            background: "#F42A41",
            top: 28,
            opacity: 0.92,
          }}
        />
        <div
          style={{
            position: "relative",
            fontSize: 88,
            fontWeight: 900,
            lineHeight: 1,
          }}
        >
          H
        </div>
        <div
          style={{
            position: "relative",
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: 3,
            color: "#E6F4EE",
            marginTop: 8,
          }}
        >
          HELPER
        </div>
      </div>
    ),
    { ...size }
  );
}
