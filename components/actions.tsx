"use client";

import { CalendarPlus, Copy, MessageCircle, Navigation, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { googleCalendarUrl } from "@/lib/calendar";

export function Actions({ address, mapsUrl, title }: { address: string; mapsUrl: string; title: string }) {
  const url = typeof window === "undefined" ? "" : window.location.href;

  async function copy(text: string) {
    await navigator.clipboard.writeText(text);
  }

  async function share() {
    if (navigator.share) {
      await navigator.share({ title, url });
    } else {
      await copy(url);
    }
  }

  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button asChild variant="gold">
        <a href={mapsUrl} target="_blank" rel="noreferrer">
          <Navigation className="h-4 w-4" />
          Navigation
        </a>
      </Button>
      <Button variant="ghost" onClick={() => copy(address)}>
        <Copy className="h-4 w-4" />
        Copy Address
      </Button>
      <Button asChild variant="ghost">
        <a href={googleCalendarUrl()} target="_blank" rel="noreferrer">
          <CalendarPlus className="h-4 w-4" />
          Google Calendar
        </a>
      </Button>
      <Button asChild variant="ghost">
        <a href="/api/calendar.ics">
          <CalendarPlus className="h-4 w-4" />
          Apple Calendar
        </a>
      </Button>
      <Button variant="ghost" onClick={share}>
        <Share2 className="h-4 w-4" />
        Share
      </Button>
      <Button asChild variant="ghost">
        <a href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`} target="_blank" rel="noreferrer">
          <MessageCircle className="h-4 w-4" />
          WhatsApp
        </a>
      </Button>
    </div>
  );
}
