import { useEffect, useState } from 'react';
import { Bookmark, Check, Copy, Download, House, Link, Play, RotateCcw, Search, Settings, TriangleAlert } from 'lucide-react';
import { COLORS, DEFAULTS, PRESETS, RANGES, fromHash, hardToRead, skinFile, themeCode, toHash } from './theme';
import type { Theme } from './theme';
import { save } from './save';

const STILLS = ['frame3', 'frame5', 'frame6', 'frame8'];

function Preview({ theme, base }: { theme: Theme; base: string }) {
  const still = (name: string) => `${base}/feature-media/${name}.jpg`.replace(/\/{2,}/g, '/');
  const vars = Object.fromEntries(Object.entries(theme).map(([name, value]) => [`--${name}`, value]));
  return (
    <div className="mock" style={vars as React.CSSProperties} role="img" aria-label="Example Fluxa home screen with your theme">
      <div className="mock-rail"><i className="on"><House /></i><i><Search /></i><i><Bookmark /></i><i><Settings /></i></div>
      <div className="mock-page">
        <div className="mock-hero">
          <img src={still('frame1')} alt="" />
          <div>
            <b>Big Buck Bunny</b>
            <p>A gentle giant takes on three bullies in the forest.</p>
            <span className="mock-btn main"><Play /> Play</span>
            <span className="mock-btn">Details</span>
          </div>
        </div>
        <div className="mock-chips"><span className="on">For you</span><span>Movies</span><span>Shows</span></div>
        <b className="mock-title">Continue watching</b>
        <div className="mock-row">
          {STILLS.map((name, i) => (
            <div className="mock-card" key={name}>
              <span><img src={still(name)} alt="" /><i style={{ width: `${70 - i * 15}%` }} /></span>
              <b>Chapter {i + 1}</b>
              <small>{12 - i * 2} min left</small>
            </div>
          ))}
        </div>
        <div className="mock-panel">
          <div><b>Play the next episode</b><small>Starts by itself when one ends</small></div>
          <span className="mock-switch" />
        </div>
        <div className="mock-panel raised">
          <div><b>Remove this profile</b><small>This cannot be undone</small></div>
          <em>Remove</em>
        </div>
      </div>
    </div>
  );
}

export default function ThemeMaker({ base }: { base: string }) {
  const [theme, setTheme] = useState<Theme>(DEFAULTS);
  const [name, setName] = useState('My theme');
  const [copied, setCopied] = useState('');
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const load = () => setTheme(fromHash(location.hash));
    load();
    window.addEventListener('hashchange', load);
    return () => window.removeEventListener('hashchange', load);
  }, []);

  const apply = (next: Theme) => {
    setTheme(next);
    setCopied('');
    const hash = toHash(next);
    history.replaceState(null, '', hash ? `#${hash}` : location.pathname);
  };
  const set = (key: string, value: string) => apply({ ...theme, [key]: value });

  const copy = (what: string, text: string) =>
    navigator.clipboard.writeText(text).then(
      () => {
        setCopied(what);
        setFailed(false);
      },
      () => setFailed(true)
    );

  const code = themeCode(theme);
  const problems = hardToRead(theme);

  return (
    <div className="maker">
      <div className="maker-controls">
        <section>
          <h2>Start from</h2>
          <div className="presets">
            {PRESETS.map(([label, values]) => {
              const full = { ...DEFAULTS, ...values };
              return (
                <button type="button" key={label} aria-pressed={toHash(full) === toHash(theme)} onClick={() => apply(full)}>
                  <span style={{ background: full.background }}><i style={{ background: full.accent }} /></span>{label}
                </button>
              );
            })}
          </div>
        </section>
        <section>
          <h2>Colors</h2>
          <div className="colors">
            {COLORS.map(c => (
              <label key={c.name}>
                <input type="color" value={theme[c.name].toLowerCase()} onChange={e => set(c.name, e.target.value.toUpperCase())} />
                <span>{c.label}<small>{theme[c.name]}</small></span>
              </label>
            ))}
          </div>
          {problems.length > 0 && (
            <p className="tool-note" role="status"><TriangleAlert size={18} /> Hard to read: {problems.join(', ').toLowerCase()}. Pick colors that are further apart.</p>
          )}
        </section>
        <section>
          <h2>Shape and size</h2>
          {RANGES.map(r => (
            <label className="slider" key={r.name}>
              <span>{r.label}<output>{r.unit ? theme[r.name] : `${Math.round(parseFloat(theme[r.name]) * 100)}%`}</output></span>
              <input type="range" min={r.min} max={r.max} step={r.step} value={parseFloat(theme[r.name])} onChange={e => set(r.name, e.target.value + r.unit)} />
            </label>
          ))}
        </section>
        <button type="button" className="btn small ghost" disabled={!code} onClick={() => apply({ ...DEFAULTS })}><RotateCcw size={15} /> Reset everything</button>
      </div>

      <div className="maker-result">
        <Preview theme={theme} base={base} />
        <p className="tool-hint">Illustration of the Home screen. The app looks a little different on each device.</p>
        <section className="use">
          <h2>Use it in Fluxa</h2>
          <p>Copy the theme code, then open <strong>Settings, Theme</strong> in Fluxa and paste it. Needs Fluxa 0.4.2 or newer.</p>
          <code className="theme-code">{code || 'Change something to get a code.'}</code>
          <div className="tool-action">
            <button type="button" className="btn" disabled={!code} onClick={() => copy('code', code)}>
              {copied === 'code' ? <Check size={18} /> : <Copy size={18} />} {copied === 'code' ? 'Copied' : 'Copy theme code'}
            </button>
            <button type="button" className="btn ghost" disabled={!code} onClick={() => copy('link', location.href)}>
              {copied === 'link' ? <Check size={18} /> : <Link size={18} />} {copied === 'link' ? 'Copied' : 'Copy share link'}
            </button>
          </div>
          {failed && <p className="tool-error" role="alert">Your browser blocked copying. Select the text and copy it yourself.</p>}
          <details className="names">
            <summary>Save it as a skin file instead</summary>
            <p className="tool-hint">For sharing a skin people install from a link.</p>
            <div className="skin-save">
              <label htmlFor="skin-name">Skin name</label>
              <input id="skin-name" value={name} maxLength={40} onChange={e => setName(e.target.value)} />
              <button
                type="button"
                className="btn small ghost"
                disabled={!code}
                onClick={() => {
                  const { file, text } = skinFile(theme, name);
                  save(file, text, 'text/css');
                }}
              >
                <Download size={15} /> Save file
              </button>
            </div>
          </details>
        </section>
      </div>
    </div>
  );
}
