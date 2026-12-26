const PATHS = ['sync/watched', 'sync/ratings', 'watchlist/items/add'];
const ORIGINS = ['https://fluxamedia.pages.dev', 'https://fluxamedia.github.io'];
const MAX_BODY = 1024 * 1024;

type Context = { request: Request; params: { path?: string[] } };

export async function onRequest({ request, params }: Context) {
  const origin = request.headers.get('origin') ?? '';
  if (!ORIGINS.includes(origin)) return new Response(null, { status: 403 });

  const headers = {
    'access-control-allow-origin': origin,
    'access-control-allow-headers': 'content-type, x-mdblist-key',
    'access-control-allow-methods': 'POST',
    'cache-control': 'no-store',
    'content-type': 'application/json',
    vary: 'origin',
  };
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });

  const path = (params.path ?? []).join('/');
  const key = request.headers.get('x-mdblist-key');
  if (request.method !== 'POST' || !PATHS.includes(path)) return new Response('{}', { status: 404, headers });
  if (!key) return new Response('{}', { status: 401, headers });

  const body = await request.text();
  if (body.length > MAX_BODY) return new Response('{}', { status: 413, headers });

  const reply = await fetch(`https://api.mdblist.com/${path}?${new URLSearchParams({ apikey: key })}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body,
  });
  return new Response(reply.body, { status: reply.status, headers });
}
