import { chunks, countMissing, emptyLibrary, split, titleOf, watchedBody } from './library';
import type { Library, Outcome, Part, Plan, Progress, Title } from './library';
import { request, sleep, startDevice, waitForDevice } from './http';
import type { Account, DeviceCode } from './http';

const API = 'https://api.simkl.com';
const CLIENT_ID: string = import.meta.env.PUBLIC_SIMKL_CLIENT_ID ?? '';
const EPISODES = 'extended=full_anime_seasons,full_seasons_tmdb&episode_watched_at=yes&include_all_episodes=yes';

const call = (token: string, path: string, signal?: AbortSignal, body?: object) => {
  const url = new URL(API + path);
  url.searchParams.set('client_id', CLIENT_ID);
  url.searchParams.set('app-name', 'fluxa');
  url.searchParams.set('app-version', '1.0');
  return request('Simkl', url.href, {
    method: body ? 'POST' : 'GET',
    signal,
    headers: { authorization: `Bearer ${token}`, ...(body && { 'content-type': 'application/json' }) },
    body: body && JSON.stringify(body),
  });
};

const covers = (seasons: (number | number[])[], season: number) =>
  seasons.some(entry => (Array.isArray(entry) ? season >= entry[0] && season <= entry[entry.length - 1] : entry === season));

function addEpisodes(library: Library, row: any, item: Title) {
  const others = (row.show.ext_ids?.tmdb ?? []).filter((entry: any) => Number(entry.ext_id) !== item.ids.tmdb);
  for (const season of row.seasons ?? []) {
    const other = others.find((entry: any) => covers(entry.seasons ?? [], season.number));
    for (const episode of season.episodes ?? []) {
      const place = episode.tmdb ?? episode.tvdb;
      if (!place || other?.episodes) {
        library.unnumbered.push(`${item.title} S${season.number}E${episode.number}`);
        continue;
      }
      const owner = other && episode.tmdb ? { ...item, ids: { tmdb: Number(other.ext_id) } } : item;
      library.watched.push({ item: owner, season: place.season, episode: place.episode, at: episode.watched_at ?? row.last_watched_at ?? undefined });
    }
  }
}

export const simkl = {
  id: 'simkl' as const,
  name: 'Simkl',
  ready: !!CLIENT_ID,
  keeps: ['watched', 'ratings', 'watchlist'] as Part[],
  start: () => startDevice('Simkl', `${API}/oauth2/device`, { client_id: CLIENT_ID, scope: 'media:read media:write' }),
  finish: (device: DeviceCode, signal: AbortSignal) =>
    waitForDevice(
      `${API}/oauth2/token`,
      { grant_type: 'urn:ietf:params:oauth:grant-type:device_code', client_id: CLIENT_ID, device_code: device.code },
      device,
      signal
    ),
  who: async (token: string): Promise<string> => (await call(token, '/users/settings')).user.name,

  async read({ token }: Account, parts: Part[], progress: Progress, signal: AbortSignal): Promise<Library> {
    const library = emptyLibrary();
    for (const type of ['movies', 'shows', 'anime']) {
      progress(`Reading Simkl ${type}`);
      const query = type !== 'movies' && parts.includes('watched') ? `?${EPISODES}` : '';
      const reply = await call(token, `/sync/all-items/${type}/all${query}`, signal);
      for (const row of reply?.[type] ?? []) {
        const film = type === 'movies' || row.anime_type === 'movie';
        const item = titleOf(film ? 'movie' : 'show', row.movie ?? row.show);
        library.listed.push(item);
        if (row.status === 'plantowatch') library.watchlist.push(item);
        if (row.user_rating) library.ratings.push({ item, value: row.user_rating, at: row.user_rated_at ?? undefined });
        if (!film) addEpisodes(library, row, item);
        else if (row.status === 'completed') library.watched.push({ item, at: row.last_watched_at ?? undefined });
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
    for (const part of chunks(plan.watched.add, 250)) {
      await send('/sync/history', watchedBody(part, { use_tmdb_seasons: true }), part.length);
    }
    for (const part of chunks(plan.ratings.add, 250)) {
      await send('/sync/ratings', split(part, r => r.item, r => ({ rating: Math.max(1, Math.round(r.value)), rated_at: r.at })), part.length);
    }
    for (const part of chunks(plan.watchlist.add, 250)) {
      await send('/sync/add-to-list', split(part, item => item, () => ({ to: 'plantowatch' })), part.length);
    }
  },
};
