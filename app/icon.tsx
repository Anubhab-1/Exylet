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
          flexDirection: "column",
          justifyContent: "center",
          gap: "4px",
          background: "#141210",
          padding: "6px",
          borderRadius: "6px",
        }}
      >
        <div
          style={{
            width: "20px",
            height: "4px",
            background: "#E9A15F",
          }}
        />
        <div
          style={{
            width: "14px",
            height: "4px",
            background: "#FAF7F1",
          }}
        />
        <div
          style={{
            width: "20px",
            height: "4px",
            background: "#D73525",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
