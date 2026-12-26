import { RotateCcw, TriangleAlert } from 'lucide-react';
import type { Token } from './studio';

type Values = Record<string, string>;

const PRESETS: [string, Values][] = [
  ['Fluxa', {}],
  ['Black', { background: '#000000', surface: '#0C0C0E', 'surface-raised': '#161618', accent: '#F6F6F6' }],
  ['Ocean', { background: '#0B1220', surface: '#121B2E', 'surface-raised': '#1B2740', accent: '#6AA8FF', text: '#E6E8EE', 'text-soft': '#AEB4C2' }],
  ['Forest', { background: '#0E1512', surface: '#16201B', 'surface-raised': '#1F2C26', accent: '#6FD98A' }],
  ['Ember', { background: '#14100E', surface: '#1E1815', 'surface-raised': '#2A221E', accent: '#FF8A3D', text: '#F7EFE3' }],
  ['Orchid', { background: '#17101A', surface: '#221826', 'surface-raised': '#2F2236', accent: '#FF7AB6' }],
];

const PAIRS = [
  ['text', 'background', 'text on the background'],
  ['text', 'surface', 'text on panels'],
  ['text-soft', 'background', 'softer text on the background'],
  ['text-muted', 'background', 'faded text on the background'],
  ['accent-text', 'accent', 'text on the accent color'],
];

const HEX = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i;

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map(i => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string) {
  const [light, dark] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

const same = (a: Values, b: Values) =>
  Object.keys({ ...a, ...b }).every(name => a[name]?.toUpperCase() === b[name]?.toUpperCase());

export function Look({ tokens, values, onChange }: { tokens: Token[]; values: Values; onChange: (values: Values) => void }) {
  const now = (token: Token) => values[token.name] ?? token.value;
  const set = (name: string, value: string) => onChange({ ...values, [name]: value });
  const reset = ({ name }: Token) => {
    const { [name]: _, ...rest } = values;
    onChange(rest);
  };
  const colorOf = Object.fromEntries(tokens.map(token => [token.name, now(token)]));
  const hard = PAIRS.filter(([ink, paper]) => HEX.test(colorOf[ink]) && HEX.test(colorOf[paper]) && contrast(colorOf[ink], colorOf[paper]) < 4.5);
  const groups = [...new Set(tokens.map(token => token.group))];

  const undo = (token: Token) => token.name in values && (
    <button type="button" className="undo" aria-label={`Reset ${token.label}`} onClick={() => reset(token)}><RotateCcw size={15} /></button>
  );

  const color = (token: Token) => {
    const [, solid = '000000', alpha = ''] = now(token).match(HEX) ?? [];
    return (
      <div className="color" key={token.name}>
        <label>
          <input type="color" value={`#${solid.toLowerCase()}`} onChange={e => set(token.name, (e.target.value + alpha).toUpperCase())} />
          <span>{token.label}<small>{now(token)}</small></span>
        </label>
        {undo(token)}
      </div>
    );
  };

  const slider = (token: Token) => {
    const shown = parseFloat(token.shown) / (token.kind === 'number' ? 100 : 1);
    const value = parseFloat(values[token.name] ?? '');
    const at = Number.isNaN(value) ? shown : value;
    return (
      <div className="slider" key={token.name}>
        <label htmlFor={`look-${token.name}`}>{token.label}</label>
        <output>{token.kind === 'number' ? `${Math.round(at * 100)}%` : `${at}px`}</output>
        {undo(token)}
        <input
          id={`look-${token.name}`}
          type="range"
          min={token.min}
          max={token.max}
          step={token.step}
          value={at}
          onChange={e => set(token.name, e.target.value + (token.kind === 'length' ? 'px' : ''))}
        />
      </div>
    );
  };

  const picks = (token: Token) => (
    <fieldset className="picks" key={token.name}>
      <legend>{token.label} {undo(token)}</legend>
      {token.choices.map(choice => (
        <button key={choice.value} type="button" aria-pressed={choice.value === now(token).trim()} onClick={() => set(token.name, choice.value)}>
          {choice.label}
        </button>
      ))}
    </fieldset>
  );

  return (
    <>
      <section>
        <h2>Start from</h2>
        <div className="presets">
          {PRESETS.map(([label, preset]) => (
            <button type="button" key={label} aria-pressed={same(preset, values)} onClick={() => onChange(preset)}>
              <span style={{ background: preset.background ?? '#0C0C0C' }}><i style={{ background: preset.accent ?? '#FFB45C' }} /></span>{label}
            </button>
          ))}
        </div>
      </section>
      {groups.map(group => {
        const own = tokens.filter(token => token.group === group);
        const colors = own.filter(token => token.kind === 'color');
        return (
          <section key={group}>
            <h2>{group}</h2>
            {colors.length > 0 && <div className="colors">{colors.map(color)}</div>}
            {colors.length > 0 && hard.length > 0 && (
              <p className="tool-note" role="status"><TriangleAlert size={18} /> Hard to read: {hard.map(([, , label]) => label).join(', ')}. Pick colors that are further apart.</p>
            )}
            {own.filter(token => token.kind !== 'color').map(token => (token.kind === 'length' || token.kind === 'number' ? slider(token) : picks(token)))}
          </section>
        );
      })}
      <button type="button" className="btn small ghost" disabled={!Object.keys(values).length} onClick={() => onChange({})}><RotateCcw size={15} /> Reset the look</button>
    </>
  );
}
