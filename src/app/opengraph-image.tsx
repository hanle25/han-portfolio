import { ImageResponse } from "next/og";

export const alt =
  "Han Le, data science and machine learning, seeking data science / ML internships";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "black",
          color: "white",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 8,
            color: "#a3a3a3",
          }}
        >
          HANLE.DEV
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, letterSpacing: -4, color: "#faff00" }}>
            Han Le
          </div>
          <div style={{ fontSize: 52, marginTop: 8 }}>
            Data Science &amp; Machine Learning
          </div>
        </div>

        <div style={{ fontSize: 30, color: "#a3a3a3" }}>
          Seeking Data Science / ML Internships · Cal Poly Pomona · May 2027
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
