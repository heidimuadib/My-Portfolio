import { ImageResponse } from "next/og";

export const contentType = "image/png";
export const size = { width: 64, height: 64 };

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
          background: "#e8502d",
          color: "#fffaf4",
          fontFamily: "serif",
          fontSize: 38,
          fontStyle: "italic",
          fontWeight: 600,
        }}
      >
        P
      </div>
    ),
    size
  );
}
