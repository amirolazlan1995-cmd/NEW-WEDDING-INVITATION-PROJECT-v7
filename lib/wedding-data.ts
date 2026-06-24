export const wedding = {
  couple: {
    groom: "Mohamad Amirol Azlan bin Samsuddin",
    bride: "Adlin Fadhlina binti Roslan",
    short: "Amirol & Adlin"
  },
  date: "2026-12-12T11:00:00+08:00",
  dayLabel: "Sabtu",
  akadNikah: "10:00 pagi",
  reception: "12:00 tengah hari - 4:00 petang",
  venue: "The Grand Ballroom",
  address: "Kuala Lumpur, Malaysia",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=Kuala%20Lumpur%20Malaysia",
  dressCode: "Ivory, Champagne, Soft Gold",
  rsvpDeadline: "2026-11-28T23:59:59+08:00",
  musicUrl: "/music/instrumental.mp3",
  gift: {
    bankName: "Maybank",
    accountName: "Mohamad Amirol Azlan",
    accountNumber: "123456789012",
    duitNowQrUrl: "/gift/duitnow-qr.svg",
    registryUrl: ""
  },
  story: [
    {
      title: "How We Met",
      kicker: "Permulaan",
      body: "A quiet beginning that slowly became the kind of certainty people spend years hoping to find."
    },
    {
      title: "Engagement",
      kicker: "Janji",
      body: "A promise made with family, prayer, and the graceful confidence of a shared future."
    },
    {
      title: "Wedding Journey",
      kicker: "Walimatul Urus",
      body: "The next chapter begins with gratitude, beauty, and the people who made our lives fuller."
    }
  ],
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1400&q=85",
      alt: "Luxury ivory wedding table setting",
      width: 1400,
      height: 1900
    },
    {
      src: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1400&q=85",
      alt: "Elegant wedding couple portrait",
      width: 1400,
      height: 1750
    },
    {
      src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1400&q=85",
      alt: "Champagne ballroom wedding reception",
      width: 1400,
      height: 1050
    },
    {
      src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85",
      alt: "Minimal romantic wedding details",
      width: 1400,
      height: 1860
    },
    {
      src: "https://images.unsplash.com/photo-1529634891798-120b73f3d7ae?auto=format&fit=crop&w=1400&q=85",
      alt: "Luxury wedding rings and stationery",
      width: 1400,
      height: 1400
    }
  ],
  schedule: [
    { time: "10:00", title: "Akad Nikah", location: "Main Hall" },
    { time: "12:00", title: "Majlis Persandingan", location: "Grand Ballroom" },
    { time: "13:00", title: "Santapan", location: "Grand Ballroom" },
    { time: "15:30", title: "Photography Session", location: "Foyer" }
  ]
} as const;

export type Wedding = typeof wedding;
