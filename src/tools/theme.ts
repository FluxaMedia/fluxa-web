export type Theme = Record<string, string>;

type Control = { name: string; label: string; fallback: string };
export type Color = Control & { type: 'color' };
export type Range = Control & { type: 'range'; min: number; max: number; step: number; unit: string };

const color = (name: string, label: string, fallback: string): Color => ({ type: 'color', name, label, fallback });
const range = (name: string, label: string, fallback: string, min: number, max: number, step: number, unit = ''): Range =>
  ({ type: 'range', name, label, fallback, min, max, step, unit });

export const COLORS = [
  color('accent', 'Accent', '#FFB45C'),
  color('accent-text', 'Text on accent', '#0C0C0C'),
  color('background', 'Background', '#0C0C0C'),
  color('surface', 'Panels', '#181818'),
  color('surface-raised', 'Raised panels', '#222222'),
  color('text', 'Text', '#F6F6F6'),
  color('text-soft', 'Soft text', '#C8C8C8'),
  color('text-muted', 'Faint text', '#9D9D9D'),
  color('danger', 'Warnings', '#FF6B6B'),
];

export const RANGES = [
  range('card-radius', 'Poster corners', '10px', 0, 40, 1, 'px'),
  range('button-radius', 'Button corners', '32px', 0, 32, 1, 'px'),
  range('radius', 'Other corners', '10px', 0, 28, 1, 'px'),
  range('card-size', 'Poster size', '1', 0.7, 1.6, 0.05),
  range('text-scale', 'Text size', '1', 0.8, 1.4, 0.05),
  range('spacing', 'Spacing', '1', 0.6, 1.6, 0.05),
];

const CONTROLS = [...COLORS, ...RANGES];
export const DEFAULTS: Theme = Object.fromEntries(CONTROLS.map(c => [c.name, c.fallback]));

export const PRESETS: [string, Theme][] = [
  ['Fluxa', {}],
  ['Black', { background: '#000000', surface: '#0C0C0E', 'surface-raised': '#161618', accent: '#F6F6F6' }],
  ['Ocean', { background: '#0B1220', surface: '#121B2E', 'surface-raised': '#1B2740', accent: '#6AA8FF', text: '#E6E8EE', 'text-soft': '#AEB4C2' }],
  ['Forest', { background: '#0E1512', surface: '#16201B', 'surface-raised': '#1F2C26', accent: '#6FD98A' }],
  ['Ember', { background: '#14100E', surface: '#1E1815', 'surface-raised': '#2A221E', accent: '#FF8A3D', text: '#F7EFE3' }],
  ['Orchid', { background: '#17101A', surface: '#221826', 'surface-raised': '#2F2236', accent: '#FF7AB6' }],
];

function accept(name: string, value: string) {
  const control = CONTROLS.find(c => c.name === name);
  if (!control) return null;
  if (control.type === 'color') return /^#[0-9a-f]{6}$/i.test(value) ? value.toUpperCase() : null;
  const match = value.match(/^(\d+(?:\.\d+)?)(px)?$/);
  const n = Number(match?.[1]);
  return match && (match[2] ?? '') === control.unit && n >= control.min && n <= control.max ? value : null;
}

const changed = (theme: Theme) => CONTROLS.filter(c => theme[c.name] !== c.fallback).map(c => [c.name, theme[c.name]]);

export const themeCode = (theme: Theme) => changed(theme).map(([name, value]) => `--${name}: ${value};`).join(' ');

export const toHash = (theme: Theme) => new URLSearchParams(changed(theme)).toString();

export function fromHash(hash: string): Theme {
  const theme = { ...DEFAULTS };
  for (const [name, value] of new URLSearchParams(hash.replace(/^#/, ''))) {
    const accepted = accept(name, value);
    if (accepted) theme[name] = accepted;
  }
  return theme;
}

export function skinFile(theme: Theme, name: string) {
  const label = name.replace(/["\\\n{};]/g, '').trim() || 'My theme';
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-theme';
  const lines = changed(theme).map(([key, value]) => `  --${key}: ${value};`);
  return { file: `${id}.css`, text: `@skin { id: ${id}; name: "${label}"; version: 1.0.0; }\n\n:root {\n${lines.join('\n')}\n}\n` };
}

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

export function hardToRead(theme: Theme) {
  const pairs = [
    ['text', 'background', 'Text on the background'],
    ['text', 'surface', 'Text on panels'],
    ['text-soft', 'background', 'Soft text on the background'],
    ['text-muted', 'background', 'Faint text on the background'],
    ['accent-text', 'accent', 'Text on the accent color'],
  ];
  return pairs.filter(([ink, paper]) => contrast(theme[ink], theme[paper]) < 4.5).map(([, , label]) => label);
}
