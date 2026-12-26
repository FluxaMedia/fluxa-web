import { chunks, emptyLibrary, titleOf } from './library';
import type { Library, Outcome, Part, Plan, Progress, Title } from './library';
import { request, sleep, stopped } from './http';
import type { Account, DeviceCode } from './http';

const API = 'https://api.nuvio.tv';
const KEY = 'sb_publishable_1Clq8rlTVACkdcZuqr6_AD__xUUC_EN';
const LINK = 'https://nuvio.tv/link';
const LIBRARY_PAGE = 500;
const WATCHED_PAGE = 900;

export type Profile = { id: number; name: string; locked: boolean };

const call = (path: string, body: object, token?: string, signal?: AbortSignal) =>
  request('Nuvio', API + path, {
    method: 'POST',
    signal,
    headers: { apikey: KEY, 'content-type': 'application/json', ...(token && { authorization: `Bearer ${token}` }) },
    body: JSON.stringify(body),
  });

const rpc = (name: string, body: object, token?: string, signal?: AbortSignal) => call(`/rest/v1/rpc/${name}`, body, token, signal);
const first = (reply: any) => (Array.isArray(reply) ? reply[0] : reply);

async function pages(size: number, load: (page: number) => Promise<any[]>, seen: (count: number) => void) {
  const all: any[] = [];
  for (let page = 0; ; page++) {
    const rows = (await load(page)) ?? [];
    all.push(...rows);
    seen(all.length);
    if (rows.length < size) return all;
  }
}

function titled(row: any): Title {
  const [scheme, number] = String(row.content_id).split(':');
  return titleOf(row.content_type === 'movie' ? 'movie' : 'show', {
    title: row.name || row.title || row.content_id,
    year: String(row.release_info ?? '').match(/\d{4}/)?.[0],
    ids: { imdb: scheme, [scheme]: number },
  });
}

function contentId({ ids }: Title) {
  if (ids.imdb) return ids.imdb;
  return ids.tmdb ? `tmdb:${ids.tmdb}` : null;
}

const typeOf = (item: Title) => (item.kind === 'movie' ? 'movie' : 'series');
const art = (item: Title, shape: string) => (item.ids.imdb ? `https://images.metahub.space/${shape}/medium/${item.ids.imdb}/img` : null);

export const nuvio = {
  id: 'nuvio' as const,
  name: 'Nuvio',
  ready: true,
  keeps: ['watched', 'watchlist'] as Part[],

  async start(): Promise<DeviceCode> {
    const nonce = crypto.randomUUID();
    const row = first(await rpc('start_device_login_session', {
      p_device_nonce: nonce,
      p_redirect_base_url: LINK,
      p_device_type: 'tv',
      p_device_name: 'Fluxa',
    }));
    return {
      code: row.device_code,
      userCode: row.user_code,
      url: row.verification_uri_complete ?? row.verification_uri,
      interval: Math.min(10, Math.max(2, row.poll_interval_seconds || 3)),
      expiresAt: Date.parse(row.expires_at) || Date.now() + 300_000,
      nonce,
    };
  },

  async finish(device: DeviceCode, signal: AbortSignal): Promise<string> {
    while (Date.now() < device.expiresAt) {
      await sleep(device.interval * 1000, signal);
      const row = first(await rpc('poll_tv_login_session', { p_code: device.code, p_device_nonce: device.nonce }, undefined, signal).catch(err => {
        if (stopped(err)) throw err;
        return null;
      }));
      const status = String(row?.status ?? 'pending').trim().toLowerCase();
      if (row?.approved || status === 'approved') {
        const session = await call('/functions/v1/tv-logins-exchange', { code: device.code, device_nonce: device.nonce }, undefined, signal);
        return session.access_token;
      }
      if (status !== 'pending') throw new Error('The sign-in was declined or the code is no longer valid. Try again.');
    }
    throw new Error('The code expired. Try again.');
  },

  async profiles(token: string): Promise<Profile[]> {
    const rows: any[] = (await rpc('sync_pull_profiles', {}, token)) ?? [];
    return rows
      .map(row => ({ id: row.profile_index, name: row.name || `Profile ${row.profile_index}`, locked: !!row.pin_enabled }))
      .sort((a, b) => a.id - b.id);
  },

  async unlock(token: string, profile: number, pin: string): Promise<boolean> {
    const reply = first(await rpc('verify_profile_pin', { p_profile_id: profile, p_pin: pin }, token));
    return reply === true || reply?.unlocked === true;
  },

  async read({ token, profile }: Account, parts: Part[], progress: Progress, signal: AbortSignal): Promise<Library> {
    const library = emptyLibrary();
    if (parts.includes('watched')) {
      const rows = await pages(
        WATCHED_PAGE,
        page => rpc('sync_pull_watched_items', { p_profile_id: profile, p_page: page + 1, p_page_size: WATCHED_PAGE }, token, signal),
        n => progress(`Reading Nuvio watched: ${n}`)
      );
      const split = new Set(rows.filter(row => row.episode != null).map(row => row.content_id));
      for (const row of rows) {
        const item = titled(row);
        const at = row.watched_at ? new Date(row.watched_at).toISOString() : undefined;
        if (item.kind === 'movie') library.watched.push({ item, at });
        else if (row.season != null && row.episode != null) library.watched.push({ item, season: row.season, episode: row.episode, at });
        else if (!split.has(row.content_id)) library.unnumbered.push(item.title);
      }
    }
    if (parts.includes('watchlist')) {
      const rows = await pages(
        LIBRARY_PAGE,
        page => rpc('sync_pull_library', { p_profile_id: profile, p_limit: LIBRARY_PAGE, p_offset: page * LIBRARY_PAGE }, token, signal),
        n => progress(`Reading Nuvio library: ${n}`)
      );
      library.watchlist.push(...rows.map(titled));
    }
    return library;
  },

  async write({ token, profile }: Account, plan: Plan, step: (sent: number, outcome: Outcome) => void, signal: AbortSignal) {
    const send = async <T,>(name: string, entries: T[], pack: (entry: T) => object | null) => {
      const items = entries.map(pack).filter(entry => entry !== null);
      if (items.length) await rpc(name, { p_profile_id: profile, p_items: items }, token, signal);
      step(entries.length, { sent: entries.length, missing: entries.length - items.length });
      await sleep(500, signal);
    };
    for (const part of chunks(plan.watched.add, 250)) {
      await send('sync_push_watched_items', part, ({ item, season, episode, at }) => {
        const id = contentId(item);
        if (!id) return null;
        return {
          content_id: id,
          content_type: typeOf(item),
          title: item.title,
          ...(item.kind === 'show' && { season, episode }),
          watched_at: (at && Date.parse(at)) || Date.now(),
        };
      });
    }
    for (const part of chunks(plan.watchlist.add, 250)) {
      await send('sync_push_library_items', part, item => {
        const id = contentId(item);
        if (!id) return null;
        return {
          content_id: id,
          content_type: typeOf(item),
          name: item.title,
          poster: art(item, 'poster'),
          background: art(item, 'background'),
          description: null,
          release_info: item.year ? String(item.year) : null,
          imdb_rating: null,
          genres: [],
          poster_shape: 'POSTER',
          addon_base_url: null,
          added_at: Date.now(),
        };
      });
    }
  },
};
