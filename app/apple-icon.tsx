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
          gap: 16,
          background: "#006A4E",
          borderRadius: 42,
        }}
      >
        <div
          style={{
            width: 22,
            height: 92,
            borderRadius: 99,
            background: "#FFFFFF",
          }}
        />
        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: 99,
            background: "#F42A41",
          }}
        />
        <div
          style={{
            width: 22,
            height: 92,
            borderRadius: 99,
            background: "#FFFFFF",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
