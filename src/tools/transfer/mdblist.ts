import { chunks, countMissing, emptyLibrary, split, titleOf, watchedBody } from './library';
import type { Library, Outcome, Part, Plan, Progress } from './library';
import { request, sleep } from './http';
import type { Account } from './http';

const API = 'https://api.mdblist.com';
const RELAY = 'https://fluxamedia.pages.dev/api/mdblist';
const PAGE = 1000;
const BUCKETS = ['movies', 'shows', 'seasons', 'episodes'];

const get = (key: string, path: string, params: Record<string, string> = {}, signal?: AbortSignal) =>
  request('MDBList', `${API}${path}?${new URLSearchParams({ apikey: key, ...params })}`, { signal });

async function pages(key: string, path: string, signal: AbortSignal, seen: (count: number) => void) {
  const all: Record<string, any[]> = {};
  let count = 0;
  let next: Record<string, string> = {};
  for (;;) {
    const reply = await get(key, path, { limit: String(PAGE), ...next }, signal);
    let got = 0;
    for (const bucket of BUCKETS) {
      const rows = reply?.[bucket] ?? [];
      all[bucket] = [...(all[bucket] ?? []), ...rows];
      got += rows.length;
    }
    count += got;
    seen(count);
    const cursor = reply?.pagination?.next_cursor;
    if (!got || (cursor ? cursor === next.cursor : got < PAGE)) return all;
    next = cursor ? { cursor } : { offset: String(count) };
  }
}

const titled = (kind: 'movie' | 'show', source: any) =>
  titleOf(kind, { ...source, ids: { ...source?.ids, tmdb: source?.ids?.tmdb ?? source?.id } });

export const mdblist = {
  id: 'mdblist' as const,
  name: 'MDBList',
  ready: true,
  keeps: ['watched', 'ratings', 'watchlist'] as Part[],
  who: async (key: string): Promise<string> => {
    const user = await get(key, '/user');
    return user.username || user.name;
  },

  async read({ token: key }: Account, parts: Part[], progress: Progress, signal: AbortSignal): Promise<Library> {
    const library = emptyLibrary();
    const load = (path: string, label: string) => pages(key, path, signal, n => progress(`Reading MDBList ${label}: ${n}`));
    if (parts.includes('watched')) {
      const rows = await load('/sync/watched', 'watched');
      for (const row of rows.movies) library.watched.push({ item: titled('movie', row.movie), at: row.last_watched_at ?? row.watched_at });
      for (const row of rows.episodes) {
        const { show, season, number } = row.episode;
        library.watched.push({ item: titled('show', show), season, episode: number, at: row.last_watched_at ?? row.watched_at });
      }
    }
    if (parts.includes('ratings')) {
      const rows = await load('/sync/ratings', 'ratings');
      for (const kind of ['movie', 'show'] as const) {
        for (const row of rows[`${kind}s`]) library.ratings.push({ item: titled(kind, row[kind] ?? row), value: row.rating, at: row.rated_at });
      }
    }
    if (parts.includes('watchlist')) {
      const rows = await load('/watchlist/items', 'watchlist');
      for (const kind of ['movie', 'show'] as const) library.watchlist.push(...rows[`${kind}s`].map(row => titled(kind, row)));
    }
    return library;
  },

  async write({ token: key }: Account, plan: Plan, step: (sent: number, outcome: Outcome) => void, signal: AbortSignal) {
    const send = async (path: string, body: object, count: number) => {
      const reply = await request('MDBList', RELAY + path, {
        method: 'POST',
        signal,
        headers: { 'content-type': 'application/json', 'x-mdblist-key': key },
        body: JSON.stringify(body),
      });
      step(count, { sent: count, missing: countMissing(reply?.not_found) || countMissing(reply?.errors) });
      await sleep(500, signal);
    };
    for (const part of chunks(plan.watched.add, 250)) await send('/sync/watched', watchedBody(part), part.length);
    for (const part of chunks(plan.ratings.add, 250)) {
      await send('/sync/ratings', split(part, r => r.item, r => ({ rating: r.value, rated_at: r.at })), part.length);
    }
    for (const part of chunks(plan.watchlist.add, 250)) await send('/watchlist/items/add', split(part, item => item), part.length);
  },
};
