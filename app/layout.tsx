import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Cormorant_Garamond, Manrope, Playfair_Display } from "next/font/google";
import "./globals.css";
import { PwaRegister } from "@/components/pwa-register";
import { wedding } from "@/lib/wedding-data";
import { absoluteUrl } from "@/lib/utils";

const cormorant = Cormorant_Garamond({ subsets: ["latin"], variable: "--font-cormorant", display: "swap" });
const bodoni = Bodoni_Moda({ subsets: ["latin"], variable: "--font-bodoni", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fbf7ef"
};

export const metadata: Metadata = {
  metadataBase: new URL(absoluteUrl()),
  title: {
    default: `Walimatul Urus ${wedding.couple.short}`,
    template: `%s | ${wedding.couple.short}`
  },
  description: `Luxury digital wedding invitation for ${wedding.couple.groom} and ${wedding.couple.bride}.`,
  applicationName: `Wedding ${wedding.couple.short}`,
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: `Walimatul Urus ${wedding.couple.short}`,
    description: "You are cordially invited to celebrate our wedding.",
    url: absoluteUrl("/invite"),
    siteName: `Wedding ${wedding.couple.short}`,
    images: [{ url: "/og-image.svg", width: 1200, height: 630, alt: `Walimatul Urus ${wedding.couple.short}` }],
    locale: "ms_MY",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: `Walimatul Urus ${wedding.couple.short}`,
    description: "You are cordially invited to celebrate our wedding.",
    images: ["/og-image.svg"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: `Walimatul Urus ${wedding.couple.short}`,
    startDate: wedding.date,
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: wedding.venue,
      address: wedding.address
    },
    organizer: {
      "@type": "Person",
      name: wedding.couple.short
    }
  };

  return (
    <html lang="ms" suppressHydrationWarning>
      <body className={`${cormorant.variable} ${bodoni.variable} ${playfair.variable} ${manrope.variable} font-sans antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <PwaRegister />
        {children}
      </body>
    </html>
  );
}
