import { CalendarDays, Clock, MapPin, Shirt, Timer } from "lucide-react";
import { wedding } from "@/lib/wedding-data";

const details = [
  ["Tarikh", new Date(wedding.date).toLocaleDateString("ms-MY", { day: "numeric", month: "long", year: "numeric" }), CalendarDays],
  ["Hari", wedding.dayLabel, CalendarDays],
  ["Masa", wedding.reception, Clock],
  ["Akad Nikah", wedding.akadNikah, Clock],
  ["Majlis Persandingan", wedding.reception, Timer],
  ["Lokasi", wedding.venue, MapPin],
  ["Dress Code", wedding.dressCode, Shirt],
  ["RSVP Deadline", new Date(wedding.rsvpDeadline).toLocaleDateString("ms-MY", { day: "numeric", month: "long", year: "numeric" }), Timer]
] as const;

export function DetailsGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {details.map(([label, value, Icon]) => (
        <article key={label} className="rounded-[8px] border border-champagne/30 bg-white/45 p-5 shadow-veil backdrop-blur-xl dark:bg-white/10">
          <Icon className="h-5 w-5 text-soft-gold" />
          <p className="mt-5 text-xs uppercase tracking-[0.28em] text-ink-soft dark:text-white/55">{label}</p>
          <p className="mt-2 font-luxury text-2xl leading-tight text-ink dark:text-porcelain">{value}</p>
        </article>
      ))}
    </div>
  );
}
