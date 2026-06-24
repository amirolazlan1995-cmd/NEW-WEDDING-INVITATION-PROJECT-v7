import QRCode from "qrcode";
import { NextRequest, NextResponse } from "next/server";
import { absoluteUrl } from "@/lib/utils";

export async function GET(request: NextRequest) {
  const guest = request.nextUrl.searchParams.get("guest");
  const path = guest ? `/invite?guest=${encodeURIComponent(guest)}` : "/invite";
  const dataUrl = await QRCode.toDataURL(absoluteUrl(path), {
    width: 900,
    margin: 2,
    color: {
      dark: "#171411",
      light: "#fffdf8"
    }
  });
  const base64 = dataUrl.split(",")[1];
  return new NextResponse(Buffer.from(base64, "base64"), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400"
    }
  });
}
