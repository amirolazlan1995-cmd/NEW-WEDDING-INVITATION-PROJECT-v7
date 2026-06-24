import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashIp, rateLimit } from "@/lib/rate-limit";
import { rsvpSchema } from "@/lib/validation";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const ipHash = hashIp(ip);
  const limit = rateLimit(ipHash);

  if (!limit.ok) {
    return NextResponse.json({ error: "Too many RSVP attempts. Please try again later." }, { status: 429 });
  }

  const body = await request.json().catch(() => null);
  const parsed = rsvpSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Please check your RSVP details." }, { status: 400 });
  }

  const rsvp = await prisma.rsvp.create({
    data: {
      ...parsed.data,
      message: parsed.data.message || null,
      ipHash,
      userAgent: request.headers.get("user-agent")
    }
  });

  return NextResponse.json({ ok: true, id: rsvp.id });
}

export async function GET() {
  const rows = await prisma.rsvp.findMany({ orderBy: { createdAt: "desc" }, take: 200 });
  return NextResponse.json(rows);
}
