import { ImageResponse } from "next/og";

export const alt = "Nearvo — Everything Nearby. All in One Place. | Kerala Classifieds & Services";
export const size = { width: 1200, height: 630 };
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
          padding: 72,
          background: "linear-gradient(135deg, #040D33 0%, #0d1d5c 55%, #8200D4 100%)",
          color: "#FFFFFF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 999,
              background:
                "linear-gradient(135deg, #FFB100 0%, #FF6B00 35%, #FF007A 70%, #8200D4 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 900,
              color: "#FFFFFF",
            }}
          >
            N
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 52, fontWeight: 900, letterSpacing: -1 }}>
              Nearvo
            </span>
            <span style={{ fontSize: 22, color: "#FFB100", fontWeight: 700 }}>
              nearvo.in · Kerala
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 960 }}>
          <span style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.08 }}>
            Everything Nearby. All in One Place.
          </span>
          <span style={{ fontSize: 28, color: "#E2E8F0", lineHeight: 1.35 }}>
            Buy &amp; sell used electronics, cars, bikes, furniture, plots or hire local
            services — tuition, plumbers, electricians, home nurses &amp; cooks across Kerala.
          </span>
        </div>

        <div style={{ display: "flex", gap: 16 }}>
          {["Free Ads", "Distance Sort", "English & Malayalam", "All 14 Districts"].map(
            (chip) => (
              <div
                key={chip}
                style={{
                  background: "rgba(255,255,255,0.14)",
                  border: "1px solid rgba(255,255,255,0.28)",
                  borderRadius: 999,
                  padding: "10px 22px",
                  fontSize: 20,
                  fontWeight: 700,
                  color: "#FFFFFF",
                }}
              >
                {chip}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
