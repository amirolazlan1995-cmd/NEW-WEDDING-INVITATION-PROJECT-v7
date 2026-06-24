import { createHash } from "crypto";

const hits = new Map<string, { count: number; resetAt: number }>();

export function hashIp(value: string) {
  return createHash("sha256").update(`${value}:${process.env.ADMIN_SESSION_SECRET ?? "wedding"}`).digest("hex");
}

export function rateLimit(key: string) {
  const now = Date.now();
  const windowMs = Number(process.env.RATE_LIMIT_WINDOW_SECONDS ?? 60) * 1000;
  const max = Number(process.env.RATE_LIMIT_MAX_REQUESTS ?? 5);
  const current = hits.get(key);

  if (!current || current.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return { ok: true, remaining: max - 1 };
  }

  current.count += 1;
  hits.set(key, current);
  return { ok: current.count <= max, remaining: Math.max(0, max - current.count) };
}
