import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, FilePlus, Link, Upload } from 'lucide-react';
import { Code } from './skin/Code';
import { Look } from './skin/Look';
import { Stage } from './skin/Stage';
import { loadDraft, saveDraft } from './skin/draft';
import { look, manifestOf, newProject, open, pack, rename, themeCode, withLook } from './skin/project';
import type { Files, Project } from './skin/project';
import type { Start, Studio, Token } from './skin/studio';
import { save } from './save';

const fromHash = () => themeCode(Object.fromEntries(new URLSearchParams(location.hash.slice(1))));
const untouched = (project: Project) => JSON.stringify(project) === JSON.stringify(newProject());

export default function ThemeMaker() {
  const [project, setProject] = useState<Project | null>(null);
  const [studio, setStudio] = useState<Studio | null>(null);
  const [tokens, setTokens] = useState<Token[]>([]);
  const [defaults, setDefaults] = useState<Files>({});
  const [problems, setProblems] = useState<string[]>([]);
  const [tab, setTab] = useState<'look' | 'code'>('look');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState('');
  const [unsaved, setUnsaved] = useState(false);
  const picker = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadDraft().then(draft => setProject(draft ?? newProject()));
  }, []);

  const connect = useCallback((next: Studio | null, start?: Start) => {
    setStudio(next);
    if (!start) return;
    setDefaults(start.files);
    setTokens(start.tokens);
  }, []);

  const loaded = !!project;
  useEffect(() => {
    if (!studio || !loaded) return;
    const read = async () => {
      if (location.hash.length < 2) return;
      const { values } = await studio.readTheme(fromHash());
      history.replaceState(null, '', location.pathname);
      if (Object.keys(values).length) {
        setProject(current => (!current || untouched(current) || confirm('Open the theme from this link? It replaces the look of the skin you are working on.') ? withLook(current ?? newProject(), values) : current));
      }
    };
    read();
    window.addEventListener('hashchange', read);
    return () => window.removeEventListener('hashchange', read);
  }, [studio, loaded]);

  useEffect(() => {
    if (!project) return;
    let current = true;
    const timer = setTimeout(async () => {
      saveDraft(project).then(saved => current && setUnsaved(!saved));
      if (!studio) return;
      const reply = await studio.wear(project.files);
      if (!current) return;
      setProblems(reply.problems);
      setTokens(reply.tokens);
    }, 40);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [project, studio]);

  if (!project) return null;

  const change = (next: Project) => {
    setProject(next);
    setCopied('');
    setError('');
  };
  const mayReplace = () => untouched(project) || confirm('Replace the skin you are working on? Save it first if you want to keep it.');
  const upload = async (file?: File) => {
    if (!file || !studio || !mayReplace()) return;
    try {
      change(await open(file, studio.unpack));
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const values = look(project);
  const code = themeCode(values);
  const { id, name = '' } = manifestOf(project);
  const copy = (what: string, text: string) =>
    navigator.clipboard.writeText(text).then(() => setCopied(what), () => setError('Your browser blocked copying. Select the text and copy it yourself.'));

  return (
    <div className="maker">
      <div className="maker-controls">
        <section className="skin-head">
          <label htmlFor="skin-name">Skin name</label>
          <input id="skin-name" value={name} maxLength={40} onChange={e => change(rename(project, e.target.value))} />
          <div className="tool-action">
            <button type="button" className="btn small" onClick={() => save(`${id || 'my-skin'}.zip`, pack(project), 'application/zip')}><Download size={15} /> Save skin</button>
            <button type="button" className="btn small ghost" disabled={!studio} onClick={() => picker.current?.click()}><Upload size={15} /> Open a skin</button>
            <button type="button" className="btn small ghost" onClick={() => mayReplace() && change(newProject())}><FilePlus size={15} /> New</button>
          </div>
          <input
            ref={picker}
            type="file"
            accept=".zip,.css"
            hidden
            onChange={e => {
              upload(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          {error && <p className="tool-error" role="alert">{error}</p>}
          <p className="tool-hint">{unsaved ? 'This browser cannot keep your work. Save the skin before you leave.' : 'Your work stays in this browser. Save the skin to keep it, and open it here again to go on.'}</p>
        </section>

        <div className="maker-tabs" role="tablist" aria-label="Edit">
          {(['look', 'code'] as const).map(which => (
            <button key={which} type="button" role="tab" id={`tab-${which}`} aria-selected={tab === which} aria-controls="maker-panel" onClick={() => setTab(which)}>
              {which === 'look' ? 'Look' : 'Code'}
            </button>
          ))}
        </div>
        <div id="maker-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
          {problems.length > 0 && (
            <div className="problems" role="status">
              <strong>Fix this in the code</strong>
              <ul>{problems.slice(0, 8).map((problem, i) => <li key={i}>{problem}</li>)}</ul>
            </div>
          )}
          {!tokens.length ? (
            <p className="tool-hint">The controls appear when Fluxa has started.</p>
          ) : tab === 'look' ? (
            <Look tokens={tokens} values={values} onChange={next => change(withLook(project, next))} />
          ) : (
            <Code project={project} defaults={defaults} onChange={change} />
          )}
        </div>
      </div>

      <div className="maker-result">
        <Stage onStudio={connect} />
        <p className="tool-hint">This is the real app with example content. Click around in it.</p>
        <section className="use">
          <h2>Use it in Fluxa</h2>
          <p>Save the skin, then open <strong>Settings, Theme</strong> in Fluxa and install the file. On a TV or phone, put the zip online and enter its link.</p>
          <p>Changed only the look? The short code below is enough. Paste it in the theme editor, in Fluxa 0.4.2 or newer.</p>
          <code className="theme-code">{code || 'Change something in Look to get a code.'}</code>
          <div className="tool-action">
            <button type="button" className="btn small" disabled={!code} onClick={() => copy('code', code)}>
              {copied === 'code' ? <Check size={16} /> : <Copy size={16} />} {copied === 'code' ? 'Copied' : 'Copy theme code'}
            </button>
            <button type="button" className="btn small ghost" disabled={!code} onClick={() => copy('link', `${location.origin}${location.pathname}#${new URLSearchParams(values)}`)}>
              {copied === 'link' ? <Check size={16} /> : <Link size={16} />} {copied === 'link' ? 'Copied' : 'Copy share link'}
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
