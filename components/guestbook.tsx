"use client";

import { useState } from "react";
import { Heart, PenLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";

const initialWishes = [
  { name: "Family", message: "May this new chapter be filled with barakah, gentleness and joy." },
  { name: "Friends", message: "An elegant beginning to a beautiful forever." },
  { name: "Loved Ones", message: "Wishing you a marriage that feels calm, bright and deeply blessed." }
];

export function Guestbook({ guest }: { guest?: string | null }) {
  const [wishes, setWishes] = useState(initialWishes);

  function addWish(formData: FormData) {
    const name = String(formData.get("name") || guest || "Guest").trim();
    const message = String(formData.get("message") || "").trim();
    if (!message) return;
    setWishes((items) => [{ name, message }, ...items].slice(0, 12));
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[.9fr_1.1fr]">
      <form action={addWish} className="glass rounded-[8px] p-5 sm:p-8">
        <PenLine className="h-5 w-5 text-soft-gold" />
        <h3 className="mt-5 font-luxury text-4xl text-ink dark:text-porcelain">Guestbook</h3>
        <div className="mt-6 space-y-4">
          <Input name="name" placeholder="Nama" defaultValue={guest ?? ""} />
          <Textarea name="message" placeholder="Ucapan terbaik" required />
          <Button className="w-full">
            <Heart className="h-4 w-4" />
            Send Wish
          </Button>
        </div>
      </form>
      <div className="grid gap-3">
        {wishes.map((wish, index) => (
          <article key={`${wish.name}-${index}`} className="rounded-[8px] border border-champagne/30 bg-white/45 p-5 shadow-veil backdrop-blur-xl dark:bg-white/10">
            <p className="font-luxury text-xs uppercase tracking-[0.24em] text-soft-gold">{wish.name}</p>
            <p className="mt-3 leading-7 text-ink-soft dark:text-white/70">{wish.message}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
