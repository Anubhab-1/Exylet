import { ImageResponse } from "next/og";

export const alt = "EXYLET — Independent Web Design Studio";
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
          background: "#141210",
          color: "#FAF7F1",
          padding: "64px 72px",
          position: "relative",
        }}
      >
        {/* Subtle Warm Amber Glow */}
        <div
          style={{
            position: "absolute",
            right: "-120px",
            top: "-80px",
            width: "640px",
            height: "640px",
            borderRadius: "9999px",
            background:
              "radial-gradient(circle, rgba(233,161,95,0.22) 0%, rgba(215,53,37,0.08) 45%, transparent 70%)",
          }}
        />

        {/* Top Bar: 3-bar EXYLET mark + eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            zIndex: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "6px",
              }}
            >
              <div
                style={{ width: "36px", height: "6px", background: "#E9A15F" }}
              />
              <div
                style={{ width: "24px", height: "6px", background: "#FAF7F1" }}
              />
              <div
                style={{ width: "36px", height: "6px", background: "#D73525" }}
              />
            </div>
            <span
              style={{
                fontSize: "28px",
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: "#FAF7F1",
              }}
            >
              EXYLET
            </span>
          </div>

          <span
            style={{
              fontSize: "16px",
              fontWeight: 600,
              letterSpacing: "0.22em",
              color: "#E9A15F",
            }}
          >
            INDEPENDENT WEB DESIGN STUDIO
          </span>
        </div>

        {/* Main Display Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "920px",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontSize: "64px",
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              color: "#FAF7F1",
            }}
          >
            Your business deserves a website that works as hard as you do.
          </div>
          <div
            style={{
              width: "160px",
              height: "8px",
              background: "#D73525",
            }}
          />
        </div>

        {/* Bottom Capabilities Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(250, 247, 241, 0.16)",
            paddingTop: "24px",
            fontSize: "15px",
            fontWeight: 600,
            letterSpacing: "0.2em",
            color: "rgba(250, 247, 241, 0.7)",
            zIndex: 10,
          }}
        >
          <span>WEB DESIGN · E-COMMERCE · LANDING PAGES · REDESIGN · SEO</span>
          <span style={{ color: "#E9A15F" }}>OPEN FOR NEW PROJECTS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
