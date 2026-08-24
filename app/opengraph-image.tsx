import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#1c2a21",
          color: "#f6efe1",
          fontFamily: "serif",
        }}
      >
        <div
          style={{
            fontSize: 20,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#d9af6d",
            marginBottom: 28,
            display: "flex",
          }}
        >
          {`${site.address.street} · New Orleans`}
        </div>
        <div style={{ fontSize: 92, display: "flex" }}>{site.name}</div>
        <div style={{ fontSize: 26, marginTop: 26, color: "#c9bba9" }}>
          A Boutique Mansion at the Edge of the French Quarter
        </div>
      </div>
    ),
    { ...size }
  );
}
