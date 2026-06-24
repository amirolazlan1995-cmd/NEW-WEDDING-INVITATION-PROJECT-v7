# Amirol & Adlin Luxury Wedding Invitation

A production-ready Next.js wedding invitation for Mohamad Amirol Azlan bin Samsuddin and Adlin Fadhlina binti Roslan.

## Stack

- Next.js 16, React 19, TypeScript
- TailwindCSS, ShadCN-style primitives, Framer Motion, GSAP, Lucide Icons
- Prisma ORM, Supabase Storage, API routes
- PWA, offline page, SEO, Open Graph, structured data

## Setup

1. Copy `.env.example` to `.env.local`.
2. Add Supabase and database values.
3. Run `npm install`.
4. Run `npx prisma migrate dev`.
5. Run `npm run dev`.

## Admin

Visit `/admin`. Configure event details, gift details, gallery items, guest list, music, schedule, and RSVP exports.

## Deploy

Deploy directly to Vercel. Add the same environment variables in Vercel Project Settings, then run Prisma migration against your production database.
