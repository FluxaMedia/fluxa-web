import type { Board, State } from './status';

const KEY = 'fluxa-uptime';

type Seen = { state: State; at: number };
export type Mine = Record<string, Seen>;
export type News = { id: string; name: string; state: State; text: string };

export function loadMine(): Mine {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {};
  } catch {
    return {};
  }
}

export function saveMine(mine: Mine) {
  try {
    localStorage.setItem(KEY, JSON.stringify(mine));
  } catch {}
}

const NOW: Partial<Record<State, string>> = {
  down: 'is down',
  slow: 'is slow or only partly working',
  maintenance: 'is in maintenance',
  up: 'is up again',
};

export function newsFor(mine: Mine, board: Board): News[] {
  const news: News[] = [];
  for (const { id, name, state, upSince } of board.services) {
    const seen = mine[id];
    const text = NOW[state];
    if (!seen || !text) continue;
    const tell = (words: string) => news.push({ id, name, state, text: words });
    if (seen.state !== state && (state !== 'up' || seen.state === 'down')) tell(`${name} ${text}`);
    else if (state === 'up' && upSince > seen.at) tell(`${name} was down while you were away. It ${text}`);
  }
  return news;
}

export function markSeen(mine: Mine, board: Board): Mine {
  const next = { ...mine };
  for (const { id, state } of board.services) if (next[id]) next[id] = { state, at: board.checkedAt };
  return next;
}
