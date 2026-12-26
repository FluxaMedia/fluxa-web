import { COLORS, DOTS } from '../../bot/reply';
import { cachedBoard } from './server';
import { LABELS, findServices, logoUrl, percent, summary } from './status';
import type { Board, Service, State } from './status';

type Context = {
  request: Request;
  params: { path?: string[] };
  env: { ASSETS: { fetch: typeof fetch } };
  waitUntil: (work: Promise<unknown>) => void;
};
type Card = { title: string; text: string; image: string; state: State };

const safe = (value: string) => value.replace(/[&<>"]/g, char => `&#${char.charCodeAt(0)};`);

function cardFor(found: Service[], { checkedAt }: Board): Card | null {
  if (!found.length) return null;
  const time = `Checked at ${new Date(checkedAt).toISOString().slice(11, 16)} UTC.`;
  const [worst] = found;
  const image = logoUrl(worst);
  if (found.length === 1) {
    const { name, state, latency, uptime, problem } = worst;
    const now = state === 'up' && latency ? `${LABELS[state]}, ${latency} ms.` : `${LABELS[state]}. ${problem}`.trim();
    return { title: `${DOTS[state]} ${name}`, text: `${now}\n${percent(uptime)} in the last 30 days.\n${time}`, image, state };
  }
  const rows = found.slice(0, 8).map(({ name, state, uptime }) => `${DOTS[state]} ${name}: ${state === 'up' ? percent(uptime) : LABELS[state]}`);
  if (found.length > rows.length) rows.push(`and ${found.length - rows.length} more`);
  return { title: summary(found), text: [...rows, time].join('\n'), image, state: found.every(({ state }) => state === 'up') ? 'up' : 'slow' };
}

export async function onRequestGet(context: Context) {
  const { request, params, env } = context;
  const page = await env.ASSETS.fetch(new URL('/tools/uptime/', request.url).href);
  const wanted = (params.path ?? []).map(part => {
    try {
      return decodeURIComponent(part);
    } catch {
      return part;
    }
  }).join(' ').trim().slice(0, 100);
  const board = wanted ? await cachedBoard(context).catch(() => null) : null;
  const card = board && cardFor(findServices(board.services, wanted), board);
  if (!card) return page;

  const color = `#${COLORS[card.state].toString(16).padStart(6, '0')}`;
  const preview = /bot|facebookexternalhit|whatsapp/i.test(request.headers.get('user-agent') ?? '');
  const tags = [
    `<title>${safe(card.title)} · Fluxa</title>`,
    `<meta name="description" content="${safe(card.text)}" />`,
    '<meta property="og:site_name" content="Fluxa uptime" />',
    `<meta property="og:title" content="${safe(card.title)}" />`,
    `<meta property="og:description" content="${safe(card.text)}" />`,
    `<meta property="og:image" content="${safe(card.image)}" />`,
    '<meta name="twitter:card" content="summary" />',
    '<meta name="robots" content="noindex" />',
    preview && `<meta name="theme-color" content="${color}" />`,
  ].filter(Boolean).join('\n');
  const html = (await page.text())
    .replace(/<title>[\s\S]*?<\/title>/, '')
    .replace(/<meta name="description"[^>]*>/, '')
    .replace(preview ? /<meta name="theme-color"[^>]*>/ : /$^/, '')
    .replace('</head>', () => `${tags}\n</head>`);
  return new Response(html, { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache' } });
}
