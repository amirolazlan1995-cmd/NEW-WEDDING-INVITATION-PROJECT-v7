import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

function csvEscape(value: unknown) {
  const text = String(value ?? "");
  return `"${text.replace(/"/g, '""')}"`;
}

export async function GET() {
  const rows = await prisma.rsvp.findMany({ orderBy: { createdAt: "desc" } });
  const header = ["Name", "Phone", "Guest Count", "Attendance", "Message", "Guest", "Created At"];
  const csv = [
    header.map(csvEscape).join(","),
    ...rows.map((row) =>
      [row.name, row.phone, row.guestCount, row.attendance, row.message, row.guestSlug, row.createdAt.toISOString()].map(csvEscape).join(",")
    )
  ].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="rsvp-export.csv"'
    }
  });
}
