const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;
const hits = new Map();

export function resetAssistantRateLimit() {
  hits.clear();
}

export function assistantRateLimit(req, res, next) {
  const now = Date.now();
  const key = req.ip || req.socket?.remoteAddress || 'unknown';
  const recent = (hits.get(key) || []).filter((time) => now - time < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return res.status(429).json({
      success: false,
      message: 'Too many requests. Try again later.',
    });
  }

  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 1000) {
    for (const [address, times] of hits) {
      const active = times.filter((time) => now - time < WINDOW_MS);
      if (active.length === 0) {
        hits.delete(address);
      } else {
        hits.set(address, active);
      }
    }
  }

  return next();
}
