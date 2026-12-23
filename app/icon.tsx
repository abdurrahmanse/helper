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
          gap: 3,
          background: "#006A4E",
          borderRadius: 9,
        }}
      >
        <div
          style={{
            width: 4,
            height: 16,
            borderRadius: 99,
            background: "#FFFFFF",
          }}
        />
        <div
          style={{
            width: 6,
            height: 6,
            borderRadius: 99,
            background: "#F42A41",
          }}
        />
        <div
          style={{
            width: 4,
            height: 16,
            borderRadius: 99,
            background: "#FFFFFF",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
