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
          alignItems: "center",
          justifyContent: "center",
          background: "#006A4E",
          borderRadius: 42,
        }}
      >
        <div
          style={{
            width: 108,
            height: 108,
            borderRadius: 999,
            background: "#F42A41",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            fontSize: 66,
            fontWeight: 900,
            fontFamily: "system-ui, sans-serif",
          }}
        >
          H
        </div>
      </div>
    ),
    { ...size }
  );
}
