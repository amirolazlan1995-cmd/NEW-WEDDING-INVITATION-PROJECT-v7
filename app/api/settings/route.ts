import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = await request.json();
  const setting = await prisma.weddingSetting.upsert({
    where: { id: "main" },
    update: {
      groomName: body.groomName,
      brideName: body.brideName,
      date: body.date ? new Date(body.date) : undefined,
      dayLabel: body.dayLabel,
      akadTime: body.akadTime,
      receptionTime: body.receptionTime,
      venueName: body.venueName,
      address: body.address,
      mapsUrl: body.mapsUrl,
      dressCode: body.dressCode,
      rsvpDeadline: body.rsvpDeadline ? new Date(body.rsvpDeadline) : undefined,
      musicUrl: body.musicUrl,
      bankName: body.bankName,
      bankAccountName: body.bankAccountName,
      bankAccountNumber: body.bankAccountNumber,
      registryUrl: body.registryUrl
    },
    create: {
      id: "main",
      groomName: body.groomName ?? "Mohamad Amirol Azlan bin Samsuddin",
      brideName: body.brideName ?? "Adlin Fadhlina binti Roslan",
      date: body.date ? new Date(body.date) : new Date("2026-12-12T11:00:00+08:00"),
      dayLabel: body.dayLabel ?? "Sabtu",
      akadTime: body.akadTime ?? "10:00 pagi",
      receptionTime: body.receptionTime ?? "12:00 tengah hari - 4:00 petang",
      venueName: body.venueName ?? "The Grand Ballroom",
      address: body.address ?? "Kuala Lumpur, Malaysia",
      mapsUrl: body.mapsUrl ?? "https://www.google.com/maps/search/?api=1&query=Kuala%20Lumpur%20Malaysia",
      dressCode: body.dressCode ?? "Ivory, Champagne, Soft Gold",
      rsvpDeadline: body.rsvpDeadline ? new Date(body.rsvpDeadline) : new Date("2026-11-28T23:59:59+08:00"),
      musicUrl: body.musicUrl,
      bankName: body.bankName,
      bankAccountName: body.bankAccountName,
      bankAccountNumber: body.bankAccountNumber,
      registryUrl: body.registryUrl
    }
  });

  return NextResponse.json(setting);
}

export async function GET() {
  const setting = await prisma.weddingSetting.findUnique({ where: { id: "main" } });
  return NextResponse.json(setting);
}
