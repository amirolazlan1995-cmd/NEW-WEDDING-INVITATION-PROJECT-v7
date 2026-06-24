import { createHash, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { loginSchema } from "@/lib/validation";

function sha(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export async function POST(request: NextRequest) {
  const parsed = loginSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid login." }, { status: 400 });

  const expectedEmail = process.env.ADMIN_EMAIL;
  const expectedHash = process.env.ADMIN_PASSWORD_HASH;
  const secret = process.env.ADMIN_SESSION_SECRET;

  if (!expectedEmail || !expectedHash || !secret) {
    return NextResponse.json({ error: "Admin environment variables are missing." }, { status: 500 });
  }

  const hash = sha(parsed.data.password);
  const validEmail = parsed.data.email.toLowerCase() === expectedEmail.toLowerCase();
  const validPassword = timingSafeEqual(Buffer.from(hash), Buffer.from(expectedHash));

  if (!validEmail || !validPassword) {
    return NextResponse.json({ error: "Invalid login." }, { status: 401 });
  }

  const token = sha(`${expectedEmail}:${secret}:${new Date().toDateString()}`);
  const cookieStore = await cookies();
  cookieStore.set("wedding-admin", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });
  return NextResponse.json({ ok: true });
}
