import { strFromU8, strToU8, unzipSync, zipSync } from 'fflate';

export type Files = Record<string, string>;
export type Project = { files: Files; extra: Record<string, Uint8Array> };

export const LOOK = 'theme-maker.css';
const TEXT = /\.(json|css|html|js|md|txt|svg)$/i;
const LIMIT = 32 * 1024 * 1024;

const json = (value: unknown) => JSON.stringify(value, null, 2) + '\n';
const listed = (theme: unknown): string[] => (Array.isArray(theme) ? theme : theme ? [String(theme)] : []);

export function manifestOf({ files }: Project): any {
  try {
    return JSON.parse(files['manifest.json']);
  } catch {
    return {};
  }
}

export const withFile = (project: Project, name: string, text: string): Project => ({ ...project, files: { ...project.files, [name]: text } });

const withManifest = (project: Project, change: object) =>
  withFile(project, 'manifest.json', json({ ...manifestOf(project), ...change }));

export const idFrom = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'my-skin';

export function newProject(): Project {
  const manifest = { schemaVersion: 1, id: 'my-skin', name: 'My skin', version: '1.0.0', theme: ['style.css', LOOK] };
  return { files: { 'manifest.json': json(manifest), 'style.css': '', [LOOK]: '' }, extra: {} };
}

export function rename(project: Project, name: string): Project {
  const { id, name: before } = manifestOf(project);
  return withManifest(project, { name, id: id === idFrom(before ?? '') ? idFrom(name) : id });
}

export function look(project: Project): Record<string, string> {
  const css = project.files[LOOK] ?? '';
  return Object.fromEntries([...css.matchAll(/--([\w-]+)\s*:\s*([^;}]+)/g)].map(([, name, value]) => [name, value.trim()]));
}

export function withLook(project: Project, values: Record<string, string>): Project {
  const lines = Object.entries(values).map(([name, value]) => `  --${name}: ${value};\n`);
  return withFile(project, LOOK, lines.length ? `:root {\n${lines.join('')}}\n` : '');
}

export const themeCode = (values: Record<string, string>) =>
  Object.entries(values).map(([name, value]) => `--${name}: ${value};`).join(' ');

export function withScreen(project: Project, file: string, text: string): Project {
  const name = file.replace(/^.*\/|\.json$/g, '');
  return withManifest(withFile(project, file, text), { screens: { ...manifestOf(project).screens, [name]: file } });
}

export function without(project: Project, file: string): Project {
  const { [file]: _, ...files } = project.files;
  const manifest = manifestOf(project);
  const keep = (map: Record<string, string> = {}) => Object.fromEntries(Object.entries(map).filter(([, path]) => path !== file));
  const next: any = { ...manifest };
  for (const key of ['screens', 'pages', 'layouts', 'languages']) if (manifest[key]) next[key] = keep(manifest[key]);
  for (const key of ['theme', 'includes', 'extensions']) if (manifest[key]) next[key] = listed(manifest[key]).filter(path => path !== file);
  if (manifest.constants === file) delete next.constants;
  return withFile({ ...project, files }, 'manifest.json', json(next));
}

function adopt(files: Files, extra: Project['extra'] = {}): Project {
  const project = { files: { ...files }, extra };
  const manifest = manifestOf(project);
  if (!manifest.id) throw new Error('This skin has no readable manifest.json.');
  const theme = listed(manifest.theme).filter(file => file !== LOOK);
  project.files[LOOK] ??= '';
  return withManifest(project, {
    theme: [...theme, LOOK],
    ...(manifest.id === 'default' && { id: 'my-skin', name: 'My skin' }),
  });
}

type Unpack = (css: string, beside: Files) => Promise<{ files?: Files; problems?: string[] }>;

async function fromCss(css: string, beside: Files, unpack: Unpack): Promise<Project> {
  const { files, problems } = await unpack(css, beside);
  if (!files) throw new Error(problems?.join(' ') || 'This skin could not be read.');
  return adopt(files);
}

function entriesOf(data: Uint8Array) {
  let size = 0;
  try {
    return unzipSync(data, {
      filter: file => {
        size += file.originalSize;
        return size <= LIMIT && !file.name.endsWith('/') && !file.name.startsWith('__MACOSX/');
      },
    });
  } catch {
    throw new Error('This zip is damaged and cannot be opened.');
  } finally {
    if (size > LIMIT) throw new Error('This skin is larger than 32 MB.');
  }
}

async function unzip(data: Uint8Array, unpack: Unpack): Promise<Project> {
  const entries = entriesOf(data);
  const names = Object.keys(entries);
  const manifest = names
    .filter(name => /^([^/]+\/)?(manifest|skin)\.json$/.test(name))
    .sort((a, b) => a.split('/').length - b.split('/').length || a.localeCompare(b))[0];
  if (!manifest) {
    const single = names.find(name => name.endsWith('.css') && /@skin\b/.test(strFromU8(entries[name])));
    if (!single) throw new Error('There is no manifest.json in this zip, so it is not a Fluxa skin.');
    const folder = single.slice(0, single.lastIndexOf('/') + 1);
    const beside = names.filter(name => name.startsWith(folder) && TEXT.test(name)).map(name => [name.slice(folder.length), strFromU8(entries[name])]);
    return fromCss(strFromU8(entries[single]), Object.fromEntries(beside), unpack);
  }
  const folder = manifest.slice(0, manifest.lastIndexOf('/') + 1);
  const files: Files = {};
  const extra: Project['extra'] = {};
  for (const name of names.filter(name => name.startsWith(folder))) {
    const inside = name === manifest ? 'manifest.json' : name.slice(folder.length);
    if (TEXT.test(inside)) files[inside] = strFromU8(entries[name]);
    else extra[inside] = entries[name];
  }
  return adopt(files, extra);
}

export async function open(file: File, unpack: Unpack): Promise<Project> {
  if (file.size > LIMIT) throw new Error('This file is larger than 32 MB.');
  const data = new Uint8Array(await file.arrayBuffer());
  if (data[0] === 0x50 && data[1] === 0x4b) return unzip(data, unpack);
  if (!/\.css$/i.test(file.name)) throw new Error('Choose a skin as a .zip or .css file.');
  const css = strFromU8(data);
  if (!/@skin\b/.test(css)) return withFile(newProject(), 'style.css', css);
  return fromCss(css, {}, unpack);
}

export function pack({ files, extra }: Project): Uint8Array<ArrayBuffer> {
  const text = Object.entries(files).filter(([, content]) => content.trim()).map(([name, content]) => [name, strToU8(content)]);
  const kept = new Set(text.map(([name]) => name));
  const manifest = manifestOf({ files, extra });
  const theme = listed(manifest.theme).filter(file => kept.has(file) || !(file in files));
  const body = Object.fromEntries([...text, ['manifest.json', strToU8(json({ ...manifest, theme }))], ...Object.entries(extra)]);
  return zipSync(body, { level: 9 }) as Uint8Array<ArrayBuffer>;
}
