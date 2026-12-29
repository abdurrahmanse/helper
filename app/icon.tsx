import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 9,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 7,
            left: 12.5,
            width: 7,
            height: 7,
            borderRadius: 999,
            background: "#F42A41",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 8,
            left: 7.5,
            width: 3.6,
            height: 16,
            borderRadius: 2,
            background: "#FFFFFF",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 8,
            right: 7.5,
            width: 3.6,
            height: 16,
            borderRadius: 2,
            background: "#FFFFFF",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 16,
            left: 9.5,
            width: 13,
            height: 3.4,
            borderRadius: 2,
            background: "#FFFFFF",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
