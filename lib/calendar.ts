import { wedding } from "@/lib/wedding-data";
import { absoluteUrl } from "@/lib/utils";

export function createIcs() {
  const start = new Date(wedding.date);
  const end = new Date(start.getTime() + 5 * 60 * 60 * 1000);
  const stamp = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Amirol Adlin Wedding//Invitation//EN",
    "BEGIN:VEVENT",
    `UID:${absoluteUrl("/invite")}`,
    `DTSTAMP:${stamp(new Date())}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(end)}`,
    `SUMMARY:Walimatul Urus ${wedding.couple.short}`,
    `DESCRIPTION:You are cordially invited to the wedding of ${wedding.couple.groom} and ${wedding.couple.bride}.`,
    `LOCATION:${wedding.venue}, ${wedding.address}`,
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
}

export function googleCalendarUrl() {
  const start = new Date(wedding.date);
  const end = new Date(start.getTime() + 5 * 60 * 60 * 1000);
  const fmt = (date: Date) => date.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Walimatul Urus ${wedding.couple.short}`,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: `You are cordially invited to ${wedding.couple.short}'s wedding.`,
    location: `${wedding.venue}, ${wedding.address}`
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
