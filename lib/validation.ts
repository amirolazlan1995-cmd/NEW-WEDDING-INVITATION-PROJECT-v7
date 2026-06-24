import { z } from "zod";

export const rsvpSchema = z.object({
  name: z.string().min(2).max(120),
  phone: z.string().min(7).max(32),
  guestCount: z.coerce.number().int().min(0).max(10),
  message: z.string().max(700).optional().or(z.literal("")),
  attendance: z.enum(["HADIR", "TIDAK_HADIR"]),
  guestSlug: z.string().max(160).optional()
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});
