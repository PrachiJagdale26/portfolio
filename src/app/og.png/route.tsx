import { ImageResponse } from "next/og";
import { profile } from "@/content/profile";
import { site } from "@/content/site";

// Social preview image, rendered once at build time and exported as /og.png.
// A route with a real .png name (rather than the opengraph-image convention,
// which exports an extensionless file) gets the right content type on any
// static host, GitHub Pages included.
export const dynamic = "force-static";

const size = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0b0c0f",
          color: "#f4f2ed",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: 60,
            width: 520,
            height: 520,
            borderRadius: 9999,
            background: site.accent.dark,
          }}
        />
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 6, color: site.accent.textDark, textTransform: "uppercase" }}>
          {profile.roles[0]}
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 800, lineHeight: 0.95, letterSpacing: -4 }}>
          <span>{profile.firstName}</span>
          <span style={{ color: "#a6a39c" }}>{profile.lastName}</span>
        </div>
      </div>
    ),
    size,
  );
}
