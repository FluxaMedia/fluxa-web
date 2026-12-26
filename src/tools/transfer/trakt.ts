import { chunks, countMissing, emptyLibrary, split, titleOf, watchedBody } from './library';
import type { Library, Outcome, Part, Plan, Progress } from './library';
import { request, sleep, startDevice, waitForDevice } from './http';
import type { Account, DeviceCode } from './http';

const API = 'https://api.trakt.tv';
const AUTH = 'https://auth.trakt.tv/oauth/device';
const CLIENT_ID: string = import.meta.env.PUBLIC_TRAKT_CLIENT_ID ?? '';
const PAGE = 250;

const call = (token: string, path: string, signal?: AbortSignal, body?: object) =>
  request('Trakt', API + path, {
    method: body ? 'POST' : 'GET',
    signal,
    headers: {
      authorization: `Bearer ${token}`,
      'content-type': 'application/json',
      'trakt-api-key': CLIENT_ID,
      'trakt-api-version': '2',
    },
    body: body && JSON.stringify(body),
  });

async function pages(token: string, path: string, signal: AbortSignal, seen: (count: number) => void) {
  const all: any[] = [];
  let last = '';
  for (let page = 1; ; page++) {
    const rows: any[] = (await call(token, `${path}?page=${page}&limit=${PAGE}`, signal)) ?? [];
    const first = JSON.stringify(rows[0] ?? null);
    if (!rows.length || first === last) return all;
    last = first;
    all.push(...rows);
    seen(all.length);
  }
}

export const trakt = {
  id: 'trakt' as const,
  name: 'Trakt',
  ready: !!CLIENT_ID,
  keeps: ['watched', 'ratings', 'watchlist'] as Part[],
  start: () => startDevice('Trakt', `${AUTH}/code`, { client_id: CLIENT_ID }),
  finish: (device: DeviceCode, signal: AbortSignal) =>
    waitForDevice(`${AUTH}/token`, { client_id: CLIENT_ID, code: device.code }, device, signal),
  who: async (token: string): Promise<string> => (await call(token, '/users/settings')).user.username,

  async read({ token }: Account, parts: Part[], progress: Progress, signal: AbortSignal): Promise<Library> {
    const library = emptyLibrary();
    const get = (path: string, label: string) => pages(token, path, signal, n => progress(`Reading Trakt ${label}: ${n}`));
    if (parts.includes('watched')) {
      for (const row of await get('/sync/history/movies', 'watched movies')) {
        library.watched.push({ item: titleOf('movie', row.movie), at: row.watched_at });
      }
      for (const row of await get('/sync/history/episodes', 'watched episodes')) {
        library.watched.push({ item: titleOf('show', row.show), season: row.episode.season, episode: row.episode.number, at: row.watched_at });
      }
    }
    for (const kind of ['movie', 'show'] as const) {
      if (parts.includes('ratings')) {
        for (const row of await get(`/sync/ratings/${kind}s`, `${kind} ratings`)) {
          library.ratings.push({ item: titleOf(kind, row[kind]), value: row.rating, at: row.rated_at });
        }
      }
      if (parts.includes('watchlist')) {
        for (const row of await get(`/sync/watchlist/${kind}s`, `${kind} watchlist`)) library.watchlist.push(titleOf(kind, row[kind]));
      }
    }
    return library;
  },

  async write({ token }: Account, plan: Plan, step: (sent: number, outcome: Outcome) => void, signal: AbortSignal) {
    const send = async (path: string, body: object, count: number) => {
      const reply = await call(token, path, signal, body);
      step(count, { sent: count, missing: countMissing(reply?.not_found) });
      await sleep(1100, signal);
    };
    for (const part of chunks(plan.watched.add, 250)) await send('/sync/history', watchedBody(part), part.length);
    for (const part of chunks(plan.ratings.add, 250)) {
      await send('/sync/ratings', split(part, r => r.item, r => ({ rating: Math.max(1, Math.round(r.value)), rated_at: r.at })), part.length);
    }
    for (const part of chunks(plan.watchlist.add, 250)) await send('/sync/watchlist', split(part, item => item), part.length);
  },
};
