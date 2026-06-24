import Image from "next/image";
import { MapPin } from "lucide-react";
import { Actions } from "@/components/actions";
import { CheckInCard } from "@/components/check-in-card";
import { Countdown } from "@/components/countdown";
import { DetailsGrid } from "@/components/details-grid";
import { Gallery } from "@/components/gallery";
import { Guestbook } from "@/components/guestbook";
import { GiftSection } from "@/components/gift-section";
import { MusicPlayer } from "@/components/music-player";
import { RsvpForm } from "@/components/rsvp-form";
import { ScrollOrchestra } from "@/components/scroll-orchestra";
import { StoryTimeline } from "@/components/story-timeline";
import { Button } from "@/components/ui/button";
import { WeddingVideo } from "@/components/wedding-video";
import { YachtJourneyBackdrop } from "@/components/yacht-journey-backdrop";
import { formatGuestName } from "@/lib/utils";
import { wedding } from "@/lib/wedding-data";

export default async function InvitePage({ searchParams }: { searchParams: Promise<{ guest?: string }> }) {
  const params = await searchParams;
  const guest = formatGuestName(params.guest ?? null);

  return (
    <main className="yacht-film relative min-h-screen overflow-hidden bg-[#07090c] text-porcelain">
      <YachtJourneyBackdrop />
      <ScrollOrchestra />
      <MusicPlayer src={wedding.musicUrl} />

      <section id="main-invitation" className="relative z-10 grid min-h-screen place-items-center px-4 py-12">
        <div className="glass reveal w-full max-w-4xl rounded-[8px] px-5 py-10 text-center sm:px-12 sm:py-14">
          <p className="font-luxury text-sm uppercase tracking-[0.38em] text-soft-gold">Walimatul Urus</p>
          <h1 className="mt-6 font-display text-6xl leading-[.9] text-porcelain sm:text-8xl lg:text-9xl">
            Mohamad Amirol Azlan
            <span className="block text-4xl italic text-soft-gold sm:text-6xl">&</span>
            Adlin Fadhlina
          </h1>
          <div className="mx-auto my-8 gold-line" />
          <p className="mx-auto max-w-2xl text-base leading-8 text-white/72">
            {guest ? `Dear ${guest}, you are cordially invited to celebrate our wedding.` : "You are cordially invited to celebrate our wedding."}
          </p>
          <Button asChild className="mt-8" variant="gold">
            <a href="#countdown">Enter Our Story</a>
          </Button>
        </div>
      </section>

      <section id="countdown" className="luxury-section reveal relative z-10">
        <div className="section-inner glass rounded-[8px] p-5 text-center sm:p-10">
          <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Countdown</p>
          <h2 className="mt-3 font-luxury text-5xl text-porcelain sm:text-7xl">The Sail Begins Soon</h2>
          <div className="mx-auto mt-8 max-w-3xl">
            <Countdown date={wedding.date} />
          </div>
        </div>
      </section>

      <section className="luxury-section reveal relative z-10">
        <div className="section-inner glass rounded-[8px] p-5 sm:p-10">
          <div className="mb-10 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Wedding Details</p>
            <h2 className="mt-3 font-luxury text-5xl text-porcelain sm:text-7xl">The Celebration</h2>
          </div>
          <DetailsGrid />
        </div>
      </section>

      <section className="luxury-section reveal relative z-10">
        <div className="section-inner glass rounded-[8px] p-5 sm:p-10">
          <div className="mb-12 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Our Story</p>
            <h2 className="mt-3 font-luxury text-5xl text-porcelain sm:text-7xl">A Quiet Kind of Forever</h2>
          </div>
          <StoryTimeline items={wedding.story} />
        </div>
      </section>

      <section className="luxury-section reveal relative z-10">
        <div className="section-inner glass rounded-[8px] p-5 sm:p-10">
          <div className="mb-10 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Gallery</p>
            <h2 className="mt-3 font-luxury text-5xl text-porcelain sm:text-7xl">Ivory, Gold, Light</h2>
          </div>
          <Gallery images={wedding.gallery} />
        </div>
      </section>

      <section className="luxury-section reveal relative z-10">
        <div className="section-inner glass grid gap-8 rounded-[8px] p-5 sm:p-10 lg:grid-cols-2">
          <div>
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">RSVP</p>
            <h2 className="mt-3 font-luxury text-5xl text-porcelain sm:text-7xl">Kindly Respond</h2>
            <p className="mt-6 max-w-md leading-8 text-white/68">
              Please confirm before {new Date(wedding.rsvpDeadline).toLocaleDateString("ms-MY", { day: "numeric", month: "long", year: "numeric" })}.
            </p>
          </div>
          <div className="glass rounded-[8px] p-5 sm:p-8">
            <RsvpForm guest={guest} />
          </div>
        </div>
      </section>

      <section className="luxury-section reveal relative z-10">
        <div className="section-inner glass rounded-[8px] p-5 sm:p-10">
          <div className="mb-10 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Location</p>
            <h2 className="mt-3 font-luxury text-5xl text-porcelain sm:text-7xl">Arrival by the Water</h2>
          </div>
          <div className="rounded-[8px] border border-champagne/30 bg-black/28 p-4 shadow-veil backdrop-blur-xl">
            <div className="mb-4 flex items-center gap-2 text-sm text-white/65">
              <MapPin className="h-4 w-4 text-soft-gold" />
              {wedding.address}
            </div>
            <iframe
              title="Google Maps"
              src={`https://www.google.com/maps?q=${encodeURIComponent(wedding.address)}&output=embed`}
              className="h-72 w-full rounded-[8px] border-0"
              loading="lazy"
            />
            <div className="mt-5">
              <Actions address={wedding.address} mapsUrl={wedding.mapsUrl} title={`Walimatul Urus ${wedding.couple.short}`} />
            </div>
          </div>
        </div>
      </section>

      <section className="luxury-section reveal relative z-10">
        <div className="section-inner glass rounded-[8px] p-5 sm:p-10">
          <div className="mb-10 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Gift</p>
            <h2 className="mt-3 font-luxury text-5xl text-porcelain sm:text-7xl">With Gratitude</h2>
          </div>
          <GiftSection />
        </div>
      </section>

      <section className="luxury-section reveal relative z-10">
        <div className="section-inner glass rounded-[8px] p-5 sm:p-10">
          <div className="mb-10 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Wedding Video</p>
            <h2 className="mt-3 font-luxury text-5xl text-porcelain sm:text-7xl">The Opening Film</h2>
          </div>
          <WeddingVideo />
        </div>
      </section>

      <section className="luxury-section reveal relative z-10">
        <div className="section-inner glass rounded-[8px] p-5 sm:p-10">
          <div className="mb-10 text-center">
            <p className="font-luxury text-xs uppercase tracking-[0.34em] text-soft-gold">Guestbook</p>
            <h2 className="mt-3 font-luxury text-5xl text-porcelain sm:text-7xl">Best Wishes Wall</h2>
          </div>
          <Guestbook guest={guest} />
        </div>
      </section>

      <section className="luxury-section reveal relative z-10">
        <div className="section-inner">
          <CheckInCard guest={guest} />
        </div>
      </section>

      <footer className="relative z-10 px-4 pb-16 pt-24 text-center">
        <div className="mx-auto flex max-w-xl flex-col items-center gap-4">
          <p className="font-editorial text-4xl leading-tight text-porcelain sm:text-6xl">Toward the horizon, together.</p>
          <p className="max-w-md text-sm leading-7 text-white/64">A final quiet sail beneath the stars, with gratitude for every soul joining this journey.</p>
          <Image src={`/api/qr${guest ? `?guest=${encodeURIComponent(guest)}` : ""}`} alt="QR Code invitation" width={150} height={150} className="rounded-[8px] border border-champagne/30 bg-white p-2" />
          <Button asChild variant="gold">
            <a href="#top">Mohamad Amirol Azlan & Adlin Fadhlina</a>
          </Button>
        </div>
      </footer>
    </main>
  );
}
