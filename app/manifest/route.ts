import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    name: "Walimatul Urus Amirol & Adlin",
    short_name: "Amirol & Adlin",
    start_url: "/invite",
    display: "standalone",
    background_color: "#fbf7ef",
    theme_color: "#d8bd7f",
    icons: [{ src: "/icons/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any maskable" }]
  });
}
