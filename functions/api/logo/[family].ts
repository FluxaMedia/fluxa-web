import { TRACKER, familyOf, json } from '../../../src/tools/uptime/status';

type Context = { request: Request; params: { family: string }; waitUntil: (work: Promise<unknown>) => void };

const MAX_BYTES = 1024 * 1024;
const TRIES = 4;
const DAY = 86400;

const get = (url: string | URL, accept: string) =>
  fetch(url, { headers: { accept, 'user-agent': 'Mozilla/5.0 (compatible; FluxaLogos)' }, signal: AbortSignal.timeout(6000) });

const quietly = <T>(work: () => Promise<T>) => work().catch(() => null);

const manifestLogo = (url: URL) => quietly(async () => {
  const reply = await get(url, 'application/json');
  if (!reply.ok) return null;
  const { logo, icon, icons } = (await reply.json()) as any;
  const src = logo || icon || icons?.at(-1)?.src;
  return typeof src === 'string' ? new URL(src, reply.url || url) : null;
});

const pageIcon = (url: URL) => quietly(async () => {
  const reply = await get(url, 'text/html');
  const html = (await reply.text()).slice(0, 200_000);
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => tag);
  const find = (rel: RegExp) => links.find(tag => rel.test(tag))?.match(/href=["']?([^"'\s>]+)/i)?.[1];
  const href = find(/rel=["']?apple-touch-icon/i) ?? find(/rel=["']?(shortcut )?icon/i);
  return href ? new URL(href.replace(/&amp;/g, '&'), reply.url || url) : null;
});

const image = (url: URL | null) => quietly(async () => {
  if (!url || !/^https?:$/.test(url.protocol)) return null;
  const reply = await get(url, 'image/*');
  const type = reply.headers.get('content-type') ?? '';
  if (!reply.ok || !type.startsWith('image/')) return null;
  const body = await reply.arrayBuffer();
  return body.byteLength && body.byteLength <= MAX_BYTES ? { body, type } : null;
});

async function logoOf(page: string) {
  const url = new URL(page);
  const manifests = new Set([new URL('manifest.json', url.href.replace(/\/configure\/?$/, '/')).href, new URL('/manifest.json', url).href]);
  for (const manifest of manifests) {
    const found = await image(await manifestLogo(new URL(manifest)));
    if (found) return found;
  }
  return (await image(await pageIcon(url))) ?? (await image(new URL('/favicon.ico', url)));
}

export async function onRequestGet({ request, params, waitUntil }: Context) {
  const cache = (caches as any).default;
  const key = new Request(new URL(request.url).origin + new URL(request.url).pathname);
  const kept = await cache.match(key);
  if (kept) return kept;

  const headers = {
    'access-control-allow-origin': '*',
    'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
    'x-content-type-options': 'nosniff',
  };
  const data = await json(TRACKER).catch(() => null);
  if (!data) return new Response(null, { status: 502, headers });

  const pages: string[] = data.services.filter((row: any) => familyOf(row.name) === params.family).map((row: any) => row.url);
  let found = null;
  for (const page of pages.slice(0, TRIES)) if ((found = await quietly(() => logoOf(page)))) break;

  const reply = found
    ? new Response(found.body, { headers: { ...headers, 'content-type': found.type, 'cache-control': `public, max-age=${14 * DAY}` } })
    : new Response(null, { status: 404, headers: { ...headers, 'cache-control': `public, max-age=${DAY}` } });
  waitUntil(cache.put(key, reply.clone()));
  return reply;
}
