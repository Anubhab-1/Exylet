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
          justifyContent: "center",
          gap: "20px",
          background: "#141210",
          padding: "36px",
          borderRadius: "36px",
        }}
      >
        <div
          style={{
            width: "108px",
            height: "22px",
            background: "#E9A15F",
          }}
        />
        <div
          style={{
            width: "76px",
            height: "22px",
            background: "#FAF7F1",
          }}
        />
        <div
          style={{
            width: "108px",
            height: "22px",
            background: "#D73525",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
