import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { LOOK, withFile, withScreen, without } from './project';
import type { Files, Project } from './project';

const GUIDE = 'https://github.com/FluxaMedia/fluxa/blob/master/shared/skins/README.md';

export function Code({ project, defaults, onChange }: { project: Project; defaults: Files; onChange: (project: Project) => void }) {
  const [picked, setPicked] = useState('style.css');
  const names = Object.keys(project.files).sort();
  const file = names.includes(picked) ? picked : names.find(name => name.endsWith('.css')) ?? names[0];
  const screens = Object.keys(defaults).filter(name => name.startsWith('screens/') && !names.includes(name)).sort();

  return (
    <section className="code">
      <h2>Files</h2>
      <div className="code-pick">
        <label htmlFor="skin-file">File</label>
        <select id="skin-file" value={file} onChange={e => setPicked(e.target.value)}>
          {names.map(name => <option key={name}>{name}</option>)}
        </select>
        {file !== 'manifest.json' && file !== LOOK && (
          <button type="button" className="undo" aria-label={`Remove ${file} from the skin`} onClick={() => onChange(without(project, file))}><Trash2 size={17} /></button>
        )}
      </div>
      <textarea
        aria-label={`Contents of ${file}`}
        spellCheck={false}
        autoCapitalize="off"
        value={project.files[file]}
        placeholder={file.endsWith('.css') ? 'card:hover {\n  scale: 1.05;\n}' : ''}
        onChange={e => onChange(withFile(project, file, e.target.value))}
      />
      <div className="code-pick">
        <label htmlFor="skin-screen">Change a whole screen</label>
        <select
          id="skin-screen"
          value=""
          onChange={e => {
            onChange(withScreen(project, e.target.value, defaults[e.target.value]));
            setPicked(e.target.value);
          }}
        >
          <option value="" disabled>Copy one from the app</option>
          {screens.map(name => <option key={name} value={name}>{name.replace(/^screens\/|\.json$/g, '').replace(/_/g, ' ')}</option>)}
        </select>
      </div>
      <p className="tool-hint">Everything you leave out stays like the app, also after updates. <a href={GUIDE} target="_blank" rel="noreferrer">How skins work</a></p>
    </section>
  );
}
