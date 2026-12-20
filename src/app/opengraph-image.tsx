import { ImageResponse } from "next/og";

export const alt = "MoodFlow — Your feelings. Your memories. Your private space.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#F1E5D9",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 88px",
          color: "#3E302B",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <svg width="72" height="40" viewBox="0 0 120 64" fill="none">
            <path
              fill="#A86F68"
              d="M 46.8 25.4 C 48.6 27.6, 52.8 27.2, 53.8 24.4 C 55.2 20.6, 49.4 12.2, 34.8 11.4 C 19.6 10.6, 9.2 20.8, 9.2 33.4 C 9.2 46.4, 20.4 55.6, 34.4 54.4 C 45.8 53.4, 53.8 44.4, 60.4 33.8 C 66.2 24.5, 72.4 16.4, 83.2 12.6 C 73.6 13.8, 64.6 19.8, 57.6 30.2 C 51.0 40.0, 43.2 45.4, 34.4 45.4 C 24.8 45.4, 18.6 39.4, 18.6 32.6 C 18.6 24.6, 25.6 19.6, 34.2 19.8 C 41.2 20.0, 44.4 22.6, 46.8 25.4 Z"
            />
            <path
              fill="#A86F68"
              d="M 73.2 38.6 C 71.4 36.4, 67.2 36.8, 66.2 39.6 C 64.8 43.4, 70.6 51.8, 85.2 52.6 C 100.4 53.4, 110.8 43.2, 110.8 30.6 C 110.8 17.6, 99.6 8.4, 85.6 9.6 C 74.2 10.6, 66.2 19.6, 59.6 30.2 C 53.8 39.5, 47.6 47.6, 36.8 51.4 C 46.4 50.2, 55.4 44.2, 62.4 33.8 C 69.0 24.0, 76.8 18.6, 85.6 18.6 C 95.2 18.6, 101.4 24.6, 101.4 31.4 C 101.4 39.4, 94.4 44.4, 85.8 44.2 C 78.8 44.0, 75.6 41.4, 73.2 38.6 Z"
            />
          </svg>
          <span
            style={{
              fontSize: "28px",
              fontWeight: 600,
              fontFamily: "sans-serif",
              letterSpacing: "-0.02em",
            }}
          >
            MoodFlow
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              lineHeight: 1.06,
              letterSpacing: "-0.02em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Your feelings.</span>
            <span>Your memories.</span>
            <span style={{ fontStyle: "italic", color: "#A86F68" }}>
              Your private space.
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: "sans-serif",
            fontSize: "20px",
            color: "#655750",
          }}
        >
          <span>Private digital diary &amp; mood journal</span>
          <span>Google Play · Coming soon</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
