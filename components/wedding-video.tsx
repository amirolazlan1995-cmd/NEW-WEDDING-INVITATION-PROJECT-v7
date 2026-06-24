import { Play } from "lucide-react";

export function WeddingVideo() {
  return (
    <div className="relative overflow-hidden rounded-[8px] border border-champagne/30 bg-ink shadow-aureate">
      <div className="aspect-video bg-[radial-gradient(circle_at_50%_35%,rgba(216,189,127,.24),transparent_30%),linear-gradient(135deg,#171411,#2d261e_48%,#fbf7ef)]" />
      <div className="absolute inset-0 grid place-items-center">
        <div className="grid h-20 w-20 place-items-center rounded-full border border-champagne/50 bg-white/10 text-champagne backdrop-blur-xl">
          <Play className="h-8 w-8 fill-current" />
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6 text-white">
        <p className="font-luxury text-xs uppercase tracking-[0.3em] text-champagne">Wedding Film</p>
        <h3 className="mt-2 font-luxury text-4xl">A Cinematic Memory</h3>
      </div>
    </div>
  );
}
