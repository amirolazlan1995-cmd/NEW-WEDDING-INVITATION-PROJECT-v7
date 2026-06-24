"use client";

import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MusicPlayer({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const ambience = useRef<{ context: AudioContext; gain: GainNode; oscillators: OscillatorNode[] } | null>(null);
  const [muted, setMuted] = useState(true);
  const [volume, setVolume] = useState(0.42);

  function ensureAmbience() {
    if (ambience.current) return ambience.current;
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    const context = new AudioContextClass();
    const gain = context.createGain();
    gain.gain.value = 0;
    gain.connect(context.destination);
    const frequencies = [196, 246.94, 329.63, 392];
    const oscillators = frequencies.map((frequency, index) => {
      const oscillator = context.createOscillator();
      const filter = context.createBiquadFilter();
      oscillator.type = index % 2 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      filter.type = "lowpass";
      filter.frequency.value = 620;
      oscillator.connect(filter);
      filter.connect(gain);
      oscillator.start();
      return oscillator;
    });
    ambience.current = { context, gain, oscillators };
    return ambience.current;
  }

  useEffect(() => {
    const saved = localStorage.getItem("wedding-music-muted");
    const savedVolume = localStorage.getItem("wedding-music-volume");
    const shouldMute = saved ? saved === "true" : true;
    const nextVolume = savedVolume ? Number(savedVolume) : 0.42;
    setMuted(shouldMute);
    setVolume(Number.isFinite(nextVolume) ? nextVolume : 0.42);
  }, []);

  useEffect(() => {
    if (!audio.current) return;
    audio.current.muted = muted;
    audio.current.volume = volume;
    localStorage.setItem("wedding-music-muted", String(muted));
    localStorage.setItem("wedding-music-volume", String(volume));
    const ambient = ambience.current;
    if (ambient) {
      ambient.gain.gain.setTargetAtTime(muted ? 0 : volume * 0.035, ambient.context.currentTime, 0.4);
    }
    if (!muted) {
      audio.current.play().catch(() => undefined);
      ambience.current?.context.resume().catch(() => undefined);
    }
  }, [muted, volume]);

  useEffect(() => {
    return () => {
      ambience.current?.oscillators.forEach((oscillator) => oscillator.stop());
      ambience.current?.context.close().catch(() => undefined);
    };
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full border border-champagne/30 bg-white/45 p-2 shadow-veil backdrop-blur-xl dark:bg-black/35">
      <audio ref={audio} src={src} loop preload="none" />
      <Button
        size="icon"
        variant="ghost"
        onClick={() => {
    ensureAmbience();
          setMuted((value) => !value);
        }}
        aria-label={muted ? "Play music" : "Mute music"}
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
      </Button>
      <input
        aria-label="Music volume"
        className="h-1 w-24 accent-soft-gold"
        type="range"
        min="0"
        max="1"
        step="0.01"
        value={volume}
        onChange={(event) => {
          ensureAmbience();
          setVolume(Number(event.target.value));
          setMuted(false);
        }}
      />
    </div>
  );
}
