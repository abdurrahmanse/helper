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
          borderRadius: 44,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 41,
            left: 71,
            width: 38,
            height: 38,
            borderRadius: 999,
            background: "#F42A41",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 45,
            left: 43,
            width: 20,
            height: 90,
            borderRadius: 10,
            background: "#FFFFFF",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 45,
            right: 43,
            width: 20,
            height: 90,
            borderRadius: 10,
            background: "#FFFFFF",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 91,
            left: 54,
            width: 72,
            height: 19,
            borderRadius: 9.5,
            background: "#FFFFFF",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
