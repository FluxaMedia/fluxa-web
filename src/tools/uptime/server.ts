import { NUVIO, TRACKER, boardFrom, json, nuvioServices } from './status';
import type { Board } from './status';

const FRESH = 60;

export async function cachedBoard({ request, waitUntil }: { request: Request; waitUntil: (work: Promise<unknown>) => void }): Promise<Board> {
  const cache = (caches as any).default;
  const key = new URL('/api/board', request.url).href;
  const kept = await cache.match(key);
  if (kept) return kept.json();
  const [data, nuvio] = await Promise.all([json(TRACKER), json(NUVIO).then(nuvioServices).catch(() => [])]);
  const board = boardFrom(data, nuvio);
  waitUntil(cache.put(key, Response.json(board, { headers: { 'cache-control': `max-age=${FRESH}` } })));
  return board;
}
