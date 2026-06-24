import Image from "next/image";
import { QrCode } from "lucide-react";

export function CheckInCard({ guest }: { guest?: string | null }) {
  return (
    <div className="glass mx-auto max-w-2xl rounded-[8px] p-6 text-center sm:p-8">
      <QrCode className="mx-auto h-5 w-5 text-soft-gold" />
      <p className="mt-5 font-luxury text-xs uppercase tracking-[0.32em] text-soft-gold">Guest QR Check-In</p>
      <h3 className="mt-3 font-luxury text-4xl text-ink dark:text-porcelain">Your Private Invitation Code</h3>
      <p className="mx-auto mt-4 max-w-md leading-7 text-ink-soft dark:text-white/68">
        Present this QR at registration for a smooth arrival experience.
      </p>
      <Image
        src={`/api/qr${guest ? `?guest=${encodeURIComponent(guest)}` : ""}`}
        alt="QR Code invitation"
        width={180}
        height={180}
        className="mx-auto mt-6 rounded-[8px] border border-champagne/30 bg-white p-2"
      />
    </div>
  );
}
