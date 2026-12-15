const LOCAL_DEV_ORIGIN = 'http://localhost:5173';

export function readClientOrigins(env = process.env) {
  const raw = env.CLIENT_ORIGINS;
  const source = raw == null || String(raw).trim() === '' ? LOCAL_DEV_ORIGIN : String(raw);
  const origins = [];
  for (const part of source.split(',')) {
    const origin = part.trim();
    if (origin && !origins.includes(origin)) {
      origins.push(origin);
    }
  }
  return origins;
}
