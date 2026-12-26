export type Kind = 'movie' | 'show';
export type Ids = { imdb?: string; tmdb?: number; tvdb?: number };
export type Title = { kind: Kind; title: string; year?: number; ids: Ids };
export type Watch = { item: Title; season?: number; episode?: number; at?: string };
export type Rating = { item: Title; value: number; at?: string };

export type Library = {
  watched: Watch[];
  ratings: Rating[];
  watchlist: Title[];
  listed: Title[];
  unnumbered: string[];
};

export type Part = 'watched' | 'ratings' | 'watchlist';
export type PartPlan<T> = { add: T[]; present: number };
export type Plan = {
  watched: PartPlan<Watch>;
  ratings: PartPlan<Rating>;
  watchlist: PartPlan<Title>;
  unmatched: string[];
};

export type Progress = (text: string) => void;
export type Outcome = { sent: number; missing: number };

export const emptyLibrary = (): Library => ({ watched: [], ratings: [], watchlist: [], listed: [], unnumbered: [] });

const positive = (value: unknown) => {
  const n = Number(value);
  return Number.isInteger(n) && n > 0 ? n : undefined;
};

export function titleOf(kind: Kind, source: any): Title {
  const ids = source?.ids ?? {};
  const imdb = String(ids.imdb ?? source?.imdb_id ?? '');
  return {
    kind,
    title: source?.title || 'Untitled',
    year: positive(source?.year ?? source?.release_year),
    ids: {
      imdb: /^tt\d+$/.test(imdb) ? imdb : undefined,
      tmdb: positive(ids.tmdb),
      tvdb: positive(ids.tvdb ?? source?.tvdb_id),
    },
  };
}

const keysOf = ({ kind, ids }: Title) =>
  Object.entries(ids).filter(([, id]) => id).map(([name, id]) => `${kind}:${name}:${id}`);

const watchKeys = (watch: Watch) =>
  keysOf(watch.item).map(key => (watch.item.kind === 'show' ? `${key}:${watch.season}:${watch.episode}` : key));

function select<T>(source: T[], existing: Set<string>, keys: (entry: T) => string[], at: (entry: T) => string): PartPlan<T> {
  const taken = new Set<string>();
  const add: T[] = [];
  let present = 0;
  for (const entry of [...source].sort((a, b) => at(b).localeCompare(at(a)))) {
    const own = keys(entry);
    if (!own.length || own.some(key => taken.has(key))) continue;
    own.forEach(key => taken.add(key));
    if (own.some(key => existing.has(key))) present++;
    else add.push(entry);
  }
  return { add, present };
}

export function plan(from: Library, to: Library, parts: Part[]): Plan {
  const none = { add: [], present: 0 };
  const wants = (part: Part) => parts.includes(part);
  const unmatched = new Set<string>(wants('watched') ? from.unnumbered : []);
  const note = (part: Part, items: Title[]) => {
    if (wants(part)) items.filter(item => !keysOf(item).length).forEach(item => unmatched.add(item.title));
  };
  note('watched', from.watched.map(watch => watch.item));
  note('ratings', from.ratings.map(rating => rating.item));
  note('watchlist', from.watchlist);

  return {
    watched: wants('watched')
      ? select(from.watched, new Set(to.watched.flatMap(watchKeys)), watchKeys, watch => watch.at ?? '')
      : none,
    ratings: wants('ratings')
      ? select(from.ratings, new Set(to.ratings.flatMap(r => keysOf(r.item))), r => keysOf(r.item), r => r.at ?? '')
      : none,
    watchlist: wants('watchlist')
      ? select(from.watchlist, new Set([...to.watchlist, ...to.listed].flatMap(keysOf)), keysOf, () => '')
      : none,
    unmatched: [...unmatched].sort(),
  };
}

export const planSize = (p: Plan) => p.watched.add.length + p.ratings.add.length + p.watchlist.add.length;

export function* chunks<T>(list: T[], size: number) {
  for (let i = 0; i < list.length; i += size) yield list.slice(i, i + size);
}

const media = ({ title, year, ids }: Title) => ({ title, year, ids });

export function split<T>(entries: T[], item: (entry: T) => Title, extra: (entry: T) => object = () => ({})) {
  const body: { movies: object[]; shows: object[] } = { movies: [], shows: [] };
  for (const entry of entries) {
    const title = item(entry);
    body[title.kind === 'movie' ? 'movies' : 'shows'].push({ ...media(title), ...extra(entry) });
  }
  return body;
}

type Show = ReturnType<typeof media> & { seasons: { number: number; episodes: { number: number; watched_at?: string }[] }[] };

export function watchedBody(watches: Watch[], extra: object = {}) {
  const shows = new Map<string, Show>();
  for (const { item, season, episode, at } of watches) {
    if (item.kind !== 'show') continue;
    const key = keysOf(item).join();
    const show = shows.get(key) ?? { ...media(item), ...extra, seasons: [] };
    shows.set(key, show);
    let group = show.seasons.find(entry => entry.number === season);
    if (!group) show.seasons.push((group = { number: season!, episodes: [] }));
    group.episodes.push({ number: episode!, watched_at: at });
  }
  const films = watches.filter(watch => watch.item.kind === 'movie');
  return { ...split(films, watch => watch.item, watch => ({ watched_at: watch.at })), shows: [...shows.values()] };
}

export function countMissing(report: unknown): number {
  if (typeof report === 'number') return report;
  if (Array.isArray(report)) return report.reduce((sum: number, entry) => sum + (entry?.seasons || entry?.episodes ? countMissing(entry.seasons ?? entry.episodes) : 1), 0);
  if (report && typeof report === 'object') return Object.values(report).reduce((sum: number, value) => sum + countMissing(value), 0);
  return 0;
}
