import { useEffect, useRef, useState } from 'react';
import { Check, CircleCheck, CircleHelp, CircleX, Link, LoaderCircle, RefreshCw, Search, Snail, Star, Wrench } from 'lucide-react';
import { loadMine, markSeen, newsFor, saveMine } from './uptime/mine';
import type { News } from './uptime/mine';
import { LABELS, findServices, inOrder, loadBoard, logoUrl, percent, shareUrl } from './uptime/status';
import type { Board, Service, State } from './uptime/status';

const EVERY = 120_000;
const SHOWN = ['Stremio', 'Nuvio', 'Metadata & Catalogs', 'Subtitles', 'Progress Trackers', 'Media Servers'];

const ICONS: Record<State, typeof CircleCheck> = { up: CircleCheck, slow: Snail, down: CircleX, maintenance: Wrench, unknown: CircleHelp };

const fromPath = () => decodeURIComponent(location.pathname.match(/^\/(?:u|uptime)\/(.+)/)?.[1] ?? '').split('/').filter(Boolean).join(' ');
const dayLook = (uptime: number | null) => (uptime === null ? 'none' : uptime >= 99 ? 'good' : uptime >= 90 ? 'fair' : 'bad');
const dateOf = (day: string) => new Date(`${day}T00:00:00Z`).toLocaleDateString('en', { month: 'short', day: 'numeric', timeZone: 'UTC' });

function headline(services: Service[]) {
  const bad = services.filter(service => service.state !== 'up');
  if (!bad.length) return 'Everything here is up';
  return bad.length === 1 ? `${bad[0].name} has a problem` : `${bad.length} services have a problem`;
}

function ServiceLogo({ service }: { service: Service }) {
  const [missing, setMissing] = useState(false);
  if (missing) return <span className="logo letter" aria-hidden="true">{service.name[0]}</span>;
  return <img className="logo" src={logoUrl(service)} alt="" loading="lazy" onError={() => setMissing(true)} />;
}

function Row({ service, mine, onMine }: { service: Service; mine: boolean; onMine: () => void }) {
  const Icon = ICONS[service.state];
  const [copied, setCopied] = useState(false);
  const share = () =>
    navigator.clipboard.writeText(shareUrl(service.name)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  return (
    <li className={`service ${service.state}`}>
      <ServiceLogo service={service} />
      <div className="service-name">
        <strong>{service.name}</strong>
        <small><Icon className="service-icon" size={14} aria-hidden="true" /> {LABELS[service.state]}{service.state === 'up' && service.latency ? `, ${service.latency} ms` : ''}</small>
      </div>
      <div className="days" aria-hidden="true">
        {service.days.map(day => (
          <i key={day.date} className={dayLook(day.uptime)} title={`${dateOf(day.date)}: ${percent(day.uptime)}`} />
        ))}
      </div>
      <span className="service-uptime">
        {percent(service.uptime)}<small>30 days</small>
      </span>
      <button type="button" className="undo" aria-label={copied ? 'Link copied' : `Copy the link to ${service.name}`} title="Copy link" onClick={share}>
        {copied ? <Check size={18} /> : <Link size={18} />}
      </button>
      <button type="button" className="undo" aria-pressed={mine} aria-label={`${service.name} in my services`} onClick={onMine}>
        <Star size={18} fill={mine ? 'currentColor' : 'none'} />
      </button>
      {service.problem && <p>{service.problem}</p>}
    </li>
  );
}

export default function Uptime() {
  const [board, setBoard] = useState<Board | null>(null);
  const [failed, setFailed] = useState(false);
  const [busy, setBusy] = useState(false);
  const [query, setQuery] = useState(fromPath);
  const [mine, setMine] = useState(loadMine);
  const [news, setNews] = useState<News[]>([]);
  const running = useRef<AbortController | null>(null);

  const refresh = async () => {
    running.current?.abort();
    const control = new AbortController();
    running.current = control;
    setBusy(true);
    try {
      const next = await loadBoard(control.signal);
      const before = loadMine();
      const seen = markSeen(before, next);
      const fresh = newsFor(before, next);
      setNews(old => [...old.filter(item => !fresh.some(({ id }) => id === item.id)), ...fresh]);
      setMine(seen);
      saveMine(seen);
      setBoard(next);
      setFailed(false);
    } catch {
      if (control.signal.aborted) return;
      setFailed(true);
    }
    setBusy(false);
  };

  useEffect(() => {
    let last = 0;
    const tick = () => {
      if (document.hidden || Date.now() - last < EVERY) return;
      last = Date.now();
      refresh();
    };
    tick();
    const timer = setInterval(tick, 5000);
    document.addEventListener('visibilitychange', tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', tick);
      running.current?.abort();
    };
  }, []);

  const toggle = ({ id, state }: Service) => {
    const { [id]: starred, ...rest } = loadMine();
    const next = starred ? rest : { ...rest, [id]: { state, at: Date.now() } };
    setMine(next);
    saveMine(next);
    setNews(news.filter(item => item.id !== id));
  };

  if (!board) {
    return failed ? (
      <div className="tool-action">
        <p className="tool-error" role="alert">The uptime service could not be reached.</p>
        <button type="button" className="btn small" onClick={refresh} disabled={busy}><RefreshCw size={15} /> Try again</button>
      </div>
    ) : <p role="status"><LoaderCircle className="turn" size={16} /> Checking services</p>;
  }

  const sorted = inOrder(board.services);
  const wanted = query.trim();
  const found = wanted ? findServices(sorted, wanted) : [];
  const own = sorted.filter(service => service.id in mine);
  const watched = found.length ? found : own.length ? own : sorted.filter(service => SHOWN.includes(service.group));
  const failing = own.length ? [] : watched.filter(service => service.state !== 'up');
  const sections: [string, Service[]][] = wanted
    ? [[found.length ? 'Found' : `Nothing found for “${wanted}”`, found]]
    : [
        ['Having problems', failing],
        ['My services', own],
        ...SHOWN.map(group => [group, sorted.filter(service => service.group === group && !failing.includes(service))] as [string, Service[]]),
      ];

  return (
    <div className="uptime">
      <div className="uptime-top">
        <div>
          <h2 role="status">{headline(watched)}</h2>
          <p className="tool-hint">
            {failed ? 'Could not refresh. ' : ''}Checked at {new Date(board.checkedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            {board.stale ? ', which is older than usual' : ''}
          </p>
        </div>
        <button type="button" className="btn small ghost" onClick={refresh} disabled={busy}><RefreshCw size={15} /> Refresh</button>
      </div>
      {news.length > 0 && (
        <div className="uptime-news" role="status">
          <strong>Since your last visit</strong>
          <ul>{news.map(item => <li key={item.id}>{item.text}</li>)}</ul>
        </div>
      )}
      <label className="uptime-search">
        <Search size={18} aria-hidden="true" />
        <input type="search" value={query} placeholder={`Search ${board.services.length} services`} aria-label="Search services" onChange={e => setQuery(e.target.value)} />
      </label>
      {sections.map(([title, services]) => (services.length > 0 || title === 'My services' || wanted) && (
        <section key={title}>
          <h3>{title}</h3>
          {title === 'My services' && !own.length && <p className="tool-hint">Search for the services you use and mark them with the star. They stay at the top in this browser, and you get a notice here if one goes down before your next visit.</p>}
          <ul>
            {services.map(service => <Row key={service.id} service={service} mine={service.id in mine} onMine={() => toggle(service)} />)}
          </ul>
        </section>
      ))}
    </div>
  );
}
