"use client";

import { useEffect, useMemo, useState } from "react";

type CountdownProps = { date: string };

export function Countdown({ date }: CountdownProps) {
  const target = useMemo(() => new Date(date).getTime(), [date]);
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const minutes = Math.floor((diff / 60000) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const items = [
    ["Days", days],
    ["Hours", hours],
    ["Minutes", minutes],
    ["Seconds", seconds]
  ] as const;

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-4" aria-label="Wedding countdown">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-[8px] border border-champagne/35 bg-white/45 p-3 text-center shadow-veil backdrop-blur-xl dark:bg-white/10">
          <div className="font-luxury text-2xl text-ink sm:text-4xl dark:text-porcelain">{String(value).padStart(2, "0")}</div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.22em] text-ink-soft dark:text-white/60">{label}</div>
        </div>
      ))}
    </div>
  );
}
