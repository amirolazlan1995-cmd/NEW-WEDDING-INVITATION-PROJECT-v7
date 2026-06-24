import { NextRequest, NextResponse } from "next/server";

async function sha(value: string) {
  const data = new TextEncoder().encode(value);
  const hash = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hash)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

export async function middleware(request: NextRequest) {
  const protectedPaths = ["/api/settings", "/api/upload", "/api/rsvp/export"];
  if (!protectedPaths.some((path) => request.nextUrl.pathname.startsWith(path))) {
    return NextResponse.next();
  }

  const email = process.env.ADMIN_EMAIL;
  const secret = process.env.ADMIN_SESSION_SECRET;
  const token = request.cookies.get("wedding-admin")?.value;

  if (!email || !secret || !token) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const expected = await sha(`${email}:${secret}:${new Date().toDateString()}`);
  if (token !== expected) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/settings/:path*", "/api/upload/:path*", "/api/rsvp/export/:path*"]
};
