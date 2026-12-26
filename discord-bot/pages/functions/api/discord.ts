import type { Answer } from '../../../../src/bot/docs';
import { helpReply, serviceChoices, topicChoices, uptimeReply } from '../../../../src/bot/reply';
import { cachedBoard } from '../../../../src/tools/uptime/server';

const PUBLIC_KEY = '9ddd7551d71e767355ee6ee1dfc37e41069754bd8844e5e9786c7293d549c534';
const LOCALES = ['en', 'tr'];
const REPLY_WITHIN = 2300;

type Context = { request: Request; env: { ASSETS: { fetch: typeof fetch } }; waitUntil: (work: Promise<unknown>) => void };

const bytes = (hex: string) => Uint8Array.from(hex.match(/../g) ?? [], pair => parseInt(pair, 16));

async function fromDiscord(request: Request, body: string) {
  const signature = request.headers.get('x-signature-ed25519') ?? '';
  const time = request.headers.get('x-signature-timestamp') ?? '';
  if (!/^[0-9a-f]{128}$/i.test(signature)) return false;
  const key = await crypto.subtle.importKey('raw', bytes(PUBLIC_KEY), 'Ed25519', false, ['verify']);
  return crypto.subtle.verify('Ed25519', key, bytes(signature), new TextEncoder().encode(time + body));
}

const inTime = <T>(work: Promise<T>) =>
  Promise.race([work, new Promise<never>((_, reject) => setTimeout(reject, REPLY_WITHIN))]);

async function answers({ request, env }: Context, locale: string): Promise<Answer[]> {
  const language = LOCALES.find(code => locale.startsWith(code)) ?? 'en';
  const reply = await env.ASSETS.fetch(new URL(`/${language}.json`, request.url).href);
  return reply.json();
}

export async function onRequestPost(context: Context) {
  const body = await context.request.text();
  if (!(await fromDiscord(context.request, body))) return new Response('Bad signature', { status: 401 });

  const { type, data, locale = 'en' } = JSON.parse(body);
  if (type === 1) return Response.json({ type: 1 });

  const typed = String(data.options?.[0]?.value ?? '').trim();
  const typing = type === 4;
  try {
    if (data.name === 'uptime') {
      const now = await inTime(cachedBoard(context));
      return Response.json(typing ? { type: 8, data: { choices: serviceChoices(now, typed) } } : { type: 4, data: uptimeReply(now, typed) });
    }
    const wiki = await inTime(answers(context, locale));
    return Response.json(typing ? { type: 8, data: { choices: topicChoices(wiki, typed) } } : { type: 4, data: helpReply(wiki, typed) });
  } catch {
    if (typing) return Response.json({ type: 8, data: { choices: [] } });
    return Response.json({ type: 4, data: { content: 'That did not load. Try again in a minute.', flags: 64 } });
  }
}
