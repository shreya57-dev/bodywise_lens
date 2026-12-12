function readText(env, name) {
  const value = env?.[name];
  if (typeof value !== 'string') {
    return '';
  }
  return value.trim();
}

export function readAssistantConfig(env = process.env) {
  const apiKey = readText(env, 'ASSISTANT_API_KEY');
  const model = readText(env, 'ASSISTANT_MODEL');
  const baseUrl = readText(env, 'ASSISTANT_BASE_URL').replace(/\/+$/, '');

  if (!apiKey || !model || !baseUrl) {
    return { ok: false };
  }

  let url;
  try {
    url = new URL(baseUrl);
  } catch {
    return { ok: false };
  }

  if (url.protocol !== 'https:' && url.protocol !== 'http:') {
    return { ok: false };
  }

  if (url.username || url.password || url.href.includes(apiKey)) {
    return { ok: false };
  }

  return {
    ok: true,
    apiKey,
    model,
    baseUrl: `${url.origin}${url.pathname.replace(/\/+$/, '')}`,
  };
}
