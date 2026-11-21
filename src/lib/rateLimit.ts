const store = new Map<string, { count: number; windowStart: number }>();

export interface RateLimitResult {
  allowed: boolean;
  limit: number;
  remaining: number;
  resetAt: number;
}

export function rateLimit({
  identifier,
  limit = 60,
  windowMs = 60 * 1000,
}: {
  identifier: string;
  limit?: number;
  windowMs?: number;
}): RateLimitResult {
  const now = Date.now();
  const entry = store.get(identifier);

  if (!entry || now - entry.windowStart >= windowMs) {
    store.set(identifier, { count: 1, windowStart: now });
    return { allowed: true, limit, remaining: Math.max(0, limit - 1), resetAt: now + windowMs };
  }

  entry.count += 1;
  return {
    allowed: entry.count <= limit,
    limit,
    remaining: Math.max(0, limit - entry.count),
    resetAt: entry.windowStart + windowMs,
  };
}

export function getClientIp(req: Request): string {
  const xff = req.headers.get("x-forwarded-for");
  if (xff) return xff.split(",")[0].trim();
  return "unknown";
}

export function enforceRateLimit(req: Request, opts: { identifier?: string; limit?: number; windowMs?: number } = {}): RateLimitResult | null {
  const id = opts.identifier ?? getClientIp(req);
  return rateLimit({ identifier: id, limit: opts.limit, windowMs: opts.windowMs });
}
