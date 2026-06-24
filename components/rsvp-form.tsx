"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

export function RsvpForm({ guest }: { guest?: string | null }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function submit(formData: FormData) {
    setStatus("loading");
    setMessage("");
    const payload = {
      name: String(formData.get("name") ?? ""),
      phone: String(formData.get("phone") ?? ""),
      guestCount: Number(formData.get("guestCount") ?? 1),
      message: String(formData.get("message") ?? ""),
      attendance: String(formData.get("attendance") ?? "HADIR"),
      guestSlug: guest ?? undefined
    };
    const response = await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (response.ok) {
      setStatus("success");
      setMessage("Terima kasih. RSVP anda telah diterima.");
    } else {
      const data = await response.json().catch(() => null);
      setStatus("error");
      setMessage(data?.error ?? "Maaf, RSVP tidak dapat dihantar sekarang.");
    }
  }

  return (
    <form action={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="name" placeholder="Nama" defaultValue={guest ?? ""} required />
        <Input name="phone" placeholder="No Telefon" inputMode="tel" required />
      </div>
      <div className="grid gap-4 sm:grid-cols-[.7fr_1.3fr]">
        <Input name="guestCount" type="number" min={0} max={10} defaultValue={1} placeholder="Bilangan Tetamu" required />
        <div className="grid grid-cols-2 gap-3">
          <label className="flex h-12 items-center justify-center rounded-[8px] border border-champagne/40 bg-white/45 text-sm backdrop-blur-xl">
            <input className="mr-2 accent-soft-gold" type="radio" name="attendance" value="HADIR" defaultChecked />
            Hadir
          </label>
          <label className="flex h-12 items-center justify-center rounded-[8px] border border-champagne/40 bg-white/45 text-sm backdrop-blur-xl">
            <input className="mr-2 accent-soft-gold" type="radio" name="attendance" value="TIDAK_HADIR" />
            Tidak Hadir
          </label>
        </div>
      </div>
      <Textarea name="message" placeholder="Ucapan" />
      <Button className="w-full" disabled={status === "loading"}>
        <Send className="h-4 w-4" />
        {status === "loading" ? "Menghantar" : "Hantar RSVP"}
      </Button>
      {message ? <p className="text-center text-sm text-ink-soft dark:text-white/70">{message}</p> : null}
    </form>
  );
}
