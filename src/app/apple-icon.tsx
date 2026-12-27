import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#040D33",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 36,
        }}
      >
        <div
          style={{
            width: 112,
            height: 112,
            borderRadius: 999,
            background: "linear-gradient(135deg, #FFB100 0%, #FF6B00 35%, #FF007A 70%, #8200D4 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#FFFFFF",
            fontSize: 66,
            fontWeight: 800,
          }}
        >
          N
        </div>
      </div>
    ),
    { ...size }
  );
}
