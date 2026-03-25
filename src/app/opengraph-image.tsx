import { ImageResponse } from "next/og";
import { siteContent } from "@/lib/site";

export const runtime = "edge";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  const { person, site } = siteContent;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 64,
          background: "linear-gradient(135deg, #030712 0%, #0f172a 45%, #042f2e 100%)",
          color: "#e2e8f0",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <p
            style={{
              fontSize: 18,
              letterSpacing: "0.35em",
              textTransform: "uppercase",
              color: "#5eead4",
              margin: 0,
            }}
          >
            Fintech · Digital payments · Product
          </p>
          <h1 style={{ fontSize: 64, lineHeight: 1.05, margin: 0, fontWeight: 600 }}>
            {person.fullName}
          </h1>
          <p style={{ fontSize: 28, color: "#cbd5f5", margin: 0, maxWidth: 900 }}>
            {person.headline} — {person.tagline}
          </p>
        </div>
        <p style={{ fontSize: 20, color: "#94a3b8", margin: 0 }}>{site.description}</p>
      </div>
    ),
    {
      ...size,
    },
  );
}
