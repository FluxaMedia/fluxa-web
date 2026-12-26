import { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, Check, Copy, Download, ExternalLink, LoaderCircle, TriangleAlert } from 'lucide-react';
import { stopped } from './transfer/http';
import type { Account, DeviceCode } from './transfer/http';
import { plan as compare, planSize } from './transfer/library';
import type { Library, Part, Plan, Title } from './transfer/library';
import { mdblist } from './transfer/mdblist';
import { nuvio } from './transfer/nuvio';
import type { Profile } from './transfer/nuvio';
import { simkl } from './transfer/simkl';
import { trakt } from './transfer/trakt';
import { ProfilePick } from './ProfilePick';
import { Logo, ServicePicker } from './ServicePicker';
import { save } from './save';

const SERVICES = { trakt, simkl, nuvio, mdblist };
type ServiceId = keyof typeof SERVICES;
type Accounts = Partial<Record<ServiceId, Account>>;

const PARTS: [Part, string, string][] = [
  ['watched', 'Watched', 'Movies and episodes, with the date you last watched them'],
  ['ratings', 'Ratings', 'Your scores for movies and shows'],
  ['watchlist', 'Watchlist', 'Movies and shows you plan to watch'],
];

const message = (err: unknown) => (err as Error).message || 'Something went wrong. Try again.';
const plural = (n: number, word: string) => `${n.toLocaleString('en')} ${word}${n === 1 ? '' : 's'}`;

function CodeSignIn({ id, side, onDone }: { id: 'trakt' | 'simkl' | 'nuvio'; side: string; onDone: (account: Account) => void }) {
  const service = SERVICES[id];
  const [device, setDevice] = useState<DeviceCode | null>(null);
  const [choice, setChoice] = useState<{ token: string; profiles: Profile[] } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const abort = useRef<AbortController>(undefined);

  useEffect(() => () => abort.current?.abort(), []);

  if (!service.ready) return <p className="tool-hint">{service.name} is not set up on this site yet.</p>;

  const connect = async () => {
    const control = new AbortController();
    abort.current = control;
    setBusy(true);
    setError('');
    setCopied(false);
    try {
      const started = await service.start();
      if (control.signal.aborted) return;
      setDevice(started);
      const token = await service.finish(started, control.signal);
      if (service.id !== 'nuvio') return onDone({ token, name: await service.who(token) });
      const profiles = await service.profiles(token);
      if (!profiles.length) throw new Error('This Nuvio account has no profiles yet. Create one in Nuvio first.');
      if (profiles.length > 1 || profiles[0].locked) setChoice({ token, profiles });
      else onDone({ token, name: profiles[0].name, profile: profiles[0].id });
    } catch (err) {
      if (!stopped(err)) setError(message(err));
      if (!control.signal.aborted) {
        setDevice(null);
        setBusy(false);
      }
    }
  };

  if (choice) return <ProfilePick {...choice} side={side} onDone={onDone} />;

  if (device) {
    return (
      <div className="device" role="status">
        <p>Open {service.name}, sign in there and enter this code:</p>
        <button
          type="button"
          className="device-code"
          aria-label={`Copy code ${device.userCode}`}
          onClick={() => navigator.clipboard.writeText(device.userCode).then(() => setCopied(true), () => {})}
        >
          {device.userCode} {copied ? <Check size={18} /> : <Copy size={18} />}
        </button>
        <a className="btn small" href={device.url} target="_blank" rel="noreferrer">Open {service.name} <ExternalLink size={15} /></a>
        <button
          type="button"
          className="btn small ghost"
          onClick={() => {
            abort.current?.abort();
            setDevice(null);
            setBusy(false);
          }}
        >
          Cancel
        </button>
        <p className="tool-hint"><LoaderCircle className="turn" size={14} /> Waiting for you to approve</p>
      </div>
    );
  }

  return (
    <>
      <button type="button" className="btn small" disabled={busy} onClick={connect}><Logo id={id} /> {busy ? 'Connecting' : `Connect ${service.name}`}</button>
      {error && <p className="tool-error" role="alert">{error}</p>}
    </>
  );
}

function KeySignIn({ side, onDone }: { side: string; onDone: (account: Account) => void }) {
  const [key, setKey] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const connect = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!key.trim()) return setError('Paste your API key first.');
    setBusy(true);
    setError('');
    try {
      onDone({ token: key.trim(), name: await mdblist.who(key.trim()) });
    } catch (err) {
      setError(message(err));
      setBusy(false);
    }
  };

  return (
    <form className="key-form" onSubmit={connect}>
      <label htmlFor={`mdblist-key-${side}`}>MDBList API key</label>
      <input
        id={`mdblist-key-${side}`}
        type="password"
        autoComplete="off"
        value={key}
        onChange={e => setKey(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={`mdblist-hint-${side}`}
      />
      <p id={`mdblist-hint-${side}`} className="tool-hint">
        Find it in your <a href="https://mdblist.com/preferences/" target="_blank" rel="noreferrer">MDBList preferences</a>.
      </p>
      <button className="btn small" disabled={busy}><Logo id="mdblist" /> {busy ? 'Connecting' : 'Connect MDBList'}</button>
      {error && <p className="tool-error" role="alert">{error}</p>}
    </form>
  );
}

function Side({ label, value, other, accounts, locked, onPick, onAccount }: {
  label: string;
  value: ServiceId;
  other: ServiceId;
  accounts: Accounts;
  locked: boolean;
  onPick: (id: ServiceId) => void;
  onAccount: (id: ServiceId, account?: Account) => void;
}) {
  const service = SERVICES[value];
  const account = accounts[value];
  return (
    <section className="side" aria-label={`${label} ${service.name}`}>
      <ServicePicker
        label={label}
        value={value}
        options={Object.values(SERVICES).map(({ id, name }) => ({ id, name, disabled: id === other }))}
        locked={locked}
        onPick={onPick}
      />
      {account ? (
        <div className="side-account">
          <span><Check size={16} /> Connected as <strong>{account.name}</strong></span>
          <button type="button" className="link-btn" disabled={locked} onClick={() => onAccount(value)}>Disconnect</button>
        </div>
      ) : value === 'mdblist' ? (
        <KeySignIn side={label} onDone={done => onAccount(value, done)} />
      ) : (
        <CodeSignIn key={value} id={value} side={label} onDone={done => onAccount(value, done)} />
      )}
    </section>
  );
}

const named = (item: Title) => item.title + (item.year ? ` (${item.year})` : '');

function rows(plan: Plan, part: Part) {
  if (part === 'watchlist') return plan.watchlist.add.map(named);
  if (part === 'ratings') return plan.ratings.add.map(r => `${named(r.item)}: ${r.value}/10`);
  return plan.watched.add.map(w => named(w.item) + (w.item.kind === 'show' ? ` S${w.season}E${w.episode}` : ''));
}

function Names({ summary, list }: { summary: string; list: string[] }) {
  return (
    <details className="names">
      <summary>{summary}</summary>
      <ul>{list.slice(0, 200).map((name, i) => <li key={i}>{name}</li>)}</ul>
      {list.length > 200 && <p className="tool-hint">And {(list.length - 200).toLocaleString('en')} more.</p>}
    </details>
  );
}

type Ready = { plan: Plan; from: ServiceId; to: ServiceId; before: Library };
type Result = { sent: number; missing: number; error?: string };

export default function Transfer() {
  const [from, setFrom] = useState<ServiceId>('trakt');
  const [to, setTo] = useState<ServiceId>('simkl');
  const [accounts, setAccounts] = useState<Accounts>({});
  const [wanted, setWanted] = useState<Part[]>(['watched', 'ratings', 'watchlist']);
  const [ready, setReady] = useState<Ready | null>(null);
  const [result, setResult] = useState<Result | null>(null);
  const [work, setWork] = useState<'reading' | 'copying' | null>(null);
  const [status, setStatus] = useState('');
  const [done, setDone] = useState(0);
  const [error, setError] = useState('');
  const abort = useRef<AbortController>(undefined);

  useEffect(() => () => abort.current?.abort(), []);
  useEffect(() => {
    if (work !== 'copying') return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [work]);

  const reset = () => {
    setReady(null);
    setResult(null);
    setError('');
  };
  const change = (fn: () => void) => {
    fn();
    reset();
  };

  const source = accounts[from];
  const target = accounts[to];
  const connected = !!source && !!target;
  const without = (part: Part) => [from, to].find(id => !SERVICES[id].keeps.includes(part));
  const parts = wanted.filter(part => !without(part));

  const check = async () => {
    if (!source || !target) return;
    const control = new AbortController();
    abort.current = control;
    reset();
    setWork('reading');
    try {
      const have = await SERVICES[from].read(source, parts, setStatus, control.signal);
      const before = await SERVICES[to].read(target, parts, setStatus, control.signal);
      setReady({ plan: compare(have, before, parts), from, to, before });
    } catch (err) {
      if (!stopped(err)) setError(message(err));
    }
    setWork(null);
  };

  const copy = async () => {
    if (!ready || !target) return;
    const control = new AbortController();
    abort.current = control;
    const total = { sent: 0, missing: 0 };
    let failure: string | undefined;
    setWork('copying');
    setDone(0);
    try {
      await SERVICES[ready.to].write(target, ready.plan, (_, outcome) => {
        total.sent += outcome.sent;
        total.missing += outcome.missing;
        setDone(total.sent);
      }, control.signal);
    } catch (err) {
      failure = stopped(err) ? 'You stopped the copy.' : message(err);
    }
    setWork(null);
    setReady(null);
    setResult({ ...total, error: failure });
  };

  const size = ready ? planSize(ready.plan) : 0;

  return (
    <div className="transfer">
      <div className="sides">
        <Side label="From" value={from} other={to} accounts={accounts} locked={!!work}
          onPick={id => change(() => setFrom(id))} onAccount={(id, account) => change(() => setAccounts(a => ({ ...a, [id]: account })))} />
        <button type="button" className="swap" aria-label="Swap the two services" disabled={!!work} onClick={() => change(() => { setFrom(to); setTo(from); })}>
          <ArrowLeftRight size={20} />
        </button>
        <Side label="To" value={to} other={from} accounts={accounts} locked={!!work}
          onPick={id => change(() => setTo(id))} onAccount={(id, account) => change(() => setAccounts(a => ({ ...a, [id]: account })))} />
      </div>

      <fieldset className="parts" disabled={!!work}>
        <legend>What to copy</legend>
        {PARTS.map(([id, label, hint]) => {
          const missing = without(id);
          return (
            <label key={id} className={missing && 'off'}>
              <input
                type="checkbox"
                checked={parts.includes(id)}
                disabled={!!missing}
                onChange={e => change(() => setWanted(e.target.checked ? [...wanted, id] : wanted.filter(p => p !== id)))}
              />
              <span><strong>{label}</strong><small>{missing ? `${SERVICES[missing].name} does not keep ratings` : hint}</small></span>
            </label>
          );
        })}
      </fieldset>

      {!ready && !result && !work && (
        <div className="tool-action">
          <button type="button" className="btn" disabled={!connected || !parts.length} onClick={check}>Compare accounts</button>
          <p className="tool-hint">{connected ? 'Nothing is changed yet. You see the list first.' : 'Connect both accounts to continue.'}</p>
        </div>
      )}

      {work && (
        <div className="tool-action">
          <button type="button" className="btn ghost" onClick={() => abort.current?.abort()}>Stop</button>
          <div className="working">
            <p role="status">{work === 'reading' ? status || 'Reading your accounts' : `Copying ${done.toLocaleString('en')} of ${size.toLocaleString('en')}. Keep this page open.`}</p>
            {work === 'copying' && <progress max={size} value={done} aria-label="Copied so far" />}
          </div>
        </div>
      )}

      {error && <p className="tool-error" role="alert">{error}</p>}

      {ready && work !== 'copying' && (
        <section className="preview" aria-label="What will be copied">
          <h2>{size ? `${plural(size, 'item')} to add to ${SERVICES[ready.to].name}` : `${SERVICES[ready.to].name} already has everything`}</h2>
          <table>
            <thead><tr><th scope="col">List</th><th scope="col">To add</th><th scope="col">Already there</th></tr></thead>
            <tbody>
              {PARTS.filter(([id]) => parts.includes(id)).map(([id, label]) => (
                <tr key={id}>
                  <th scope="row">{label}</th>
                  <td>{ready.plan[id].add.length.toLocaleString('en')}</td>
                  <td>{ready.plan[id].present.toLocaleString('en')}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {PARTS.filter(([id]) => ready.plan[id].add.length).map(([id, label]) => (
            <Names key={id} summary={`${label}: see the list`} list={rows(ready.plan, id)} />
          ))}
          {ready.plan.unmatched.length > 0 && (
            <Names summary={`${plural(ready.plan.unmatched.length, 'item')} cannot be matched and will be skipped`} list={ready.plan.unmatched} />
          )}
          {ready.to === 'simkl' && ready.plan.ratings.add.length > 0 && (
            <p className="tool-note"><TriangleAlert size={18} /> Simkl puts every title you rate on one of your lists. A released movie you rated but never marked as watched becomes completed there.</p>
          )}
          {size > 0 && (
            <div className="tool-action">
              <button type="button" className="btn" onClick={copy}>Copy {plural(size, 'item')}</button>
              <button type="button" className="btn ghost" onClick={() => save(`${ready.to}-backup.json`, JSON.stringify(ready.before, null, 2), 'application/json')}>
                <Download size={18} /> Save a list of what {SERVICES[ready.to].name} has now
              </button>
            </div>
          )}
        </section>
      )}

      {result && (
        <section className="preview" aria-label="Result" role="status">
          <h2>{result.error ? 'The copy did not finish' : 'Copy finished'}</h2>
          <p>
            {plural(result.sent - result.missing, 'item')} accepted by {SERVICES[to].name}.
            {result.missing > 0 && ` ${plural(result.missing, 'item')} could not be found there.`}
          </p>
          {result.error && <p className="tool-error" role="alert">{result.error} Compare again to continue where it left off.</p>}
          <div className="tool-action"><button type="button" className="btn ghost" onClick={check}>Compare again</button></div>
        </section>
      )}
    </div>
  );
}
