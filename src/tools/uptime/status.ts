export const TRACKER = 'https://uptime.ibbylabs.dev/v1/status';
export const NUVIO = 'https://status.nuvio.tv/api/status';
const API: string = import.meta.env?.PUBLIC_API_URL || 'https://fluxamedia.pages.dev/api';

export type State = 'up' | 'slow' | 'down' | 'maintenance' | 'unknown';
export type Service = {
  id: string;
  name: string;
  group: string;
  state: State;
  latency: number | null;
  upSince: number;
  uptime: number | null;
  days: { date: string; uptime: number | null }[];
  problem: string;
};
export type Board = { checkedAt: number; stale: boolean; services: Service[] };

export const LABELS: Record<State, string> = {
  up: 'Up', slow: 'Slow or partly working', down: 'Down', maintenance: 'Maintenance', unknown: 'Not known',
};
const ORDER: State[] = ['down', 'slow', 'maintenance', 'unknown', 'up'];

const STATES: Record<string, State> = {
  UP: 'up', DEGRADED: 'slow', DOWN: 'down', MAINTENANCE: 'maintenance',
  operational: 'up', degraded: 'slow', outage: 'down', maintenance: 'maintenance',
};

const number = (value: unknown) => (typeof value === 'number' ? value : null);

const squash = (value: string) => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

export const percent = (value: number | null) =>
  value === null ? 'No data' : `${value >= 99.995 ? 100 : (Math.floor(value * 100) / 100).toFixed(2)}%`;
export const familyOf = (name: string) => squash(name.replace(/\(.*?\)/g, ''));
export const instanceOf = (name: string) => squash(name.match(/\((.*?)\)/)?.[1] ?? '');
export const shareUrl = (name: string) =>
  ['https://fluxamedia.pages.dev/u', familyOf(name), instanceOf(name)].filter(Boolean).join('/');

export function logoUrl({ name, group }: Service) {
  const site = API.replace(/\/api$/, '');
  if (group === 'Nuvio') return `${site}/logos/nuvio-mark.png`;
  if (/^trakt/i.test(name)) return `${site}/logos/trakt.png`;
  return `${API}/logo/${familyOf(name)}`;
}

function tracked(row: any): Service {
  const state = STATES[row.displayState] ?? 'unknown';
  const notes = [row.knownIssue, state === 'slow' ? row.degradedImpact : row.impact];
  return {
    id: row.id,
    name: row.name,
    group: row.group,
    state,
    latency: number(row.last?.latency),
    upSince: Date.parse(row.upSince) || 0,
    uptime: number(row.uptimeWindows?.d30),
    days: (row.days ?? []).map((day: any) => ({ date: day.date, uptime: number(day.uptime) })),
    problem: state === 'up' ? '' : notes.find(note => typeof note === 'string') ?? '',
  };
}

export function nuvioServices(data: any): Service[] {
  return data.components.map((row: any) => {
    const state = STATES[row.status] ?? 'unknown';
    const days = row.daily.slice(-30).map((day: any) => ({ date: day.date, uptime: number(day.uptime) }));
    const known = days.flatMap((day: any) => day.uptime ?? []);
    const outages = data.pastIncidents.filter((incident: any) => incident.title === `${row.name} outage` || incident.title === `${row.name} down`);
    return {
      id: `nuvio-${row.id}`,
      name: row.name.startsWith('Nuvio') ? row.name : `Nuvio ${row.name}`,
      group: 'Nuvio',
      state,
      latency: number(row.latencyMs) && Math.round(row.latencyMs),
      upSince: Math.max(0, ...outages.map((incident: any) => Date.parse(incident.resolvedAt) || 0)),
      uptime: known.length ? known.reduce((sum: number, value: number) => sum + value, 0) / known.length : null,
      days,
      problem: state === 'up' ? '' : row.summary,
    };
  });
}

export const inOrder = (services: Service[]) =>
  [...services].sort((a, b) => ORDER.indexOf(a.state) - ORDER.indexOf(b.state) || a.name.localeCompare(b.name));

export function findServices(services: Service[], wanted: string): Service[] {
  const whole = squash(wanted);
  const exact = services.filter(({ name }) => squash(name) === whole);
  if (exact.length) return exact;
  const words = wanted.split(/\s+/).map(squash).filter(Boolean);
  return inOrder(services.filter(({ name, group }) => squash(name).includes(whole) || words.every(word => squash(name + group).includes(word))));
}

export function summary(found: Service[]) {
  const [{ name, group }] = found;
  const same = found.every(other => familyOf(other.name) === familyOf(name));
  const title = same ? name.replace(/\s*\(.*?\)/g, '') : found.every(other => other.group === group) ? group : 'Services';
  return `${title}: ${found.filter(({ state }) => state === 'up').length} of ${found.length} up`;
}

export function boardFrom(data: any, nuvio: Service[]): Board {
  const services = data.services.filter((row: any) => !row.hideFromStatusPage && !(nuvio.length && row.group === 'Nuvio')).map(tracked);
  return { checkedAt: Date.parse(data.generatedAt), stale: !!data.freshness?.stale, services: [...services, ...nuvio] };
}

export async function json(url: string, signal?: AbortSignal) {
  const limit = AbortSignal.timeout(15_000);
  const reply = await fetch(url, { signal: signal ? AbortSignal.any([signal, limit]) : limit });
  if (!reply.ok) throw new Error(`${new URL(url).host} answered ${reply.status}`);
  return reply.json() as any;
}

export async function loadBoard(signal: AbortSignal): Promise<Board> {
  const [data, nuvio] = await Promise.all([json(TRACKER, signal), json(`${API}/nuvio`, signal).catch(() => [])]);
  return boardFrom(data, nuvio);
}
