import { NextResponse } from "next/server";
import { createIcs } from "@/lib/calendar";

export async function GET() {
  return new NextResponse(createIcs(), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="amirol-adlin-wedding.ics"'
    }
  });
}
