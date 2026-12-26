import { useEffect, useRef, useState } from 'react';
import { LoaderCircle, Monitor, Smartphone, Tv } from 'lucide-react';
import { STUDIO_URL, Studio } from './studio';
import type { Start } from './studio';

const FORMS = {
  desktop: { label: 'Computer', icon: Monitor, width: 1280, height: 800 },
  tv: { label: 'TV', icon: Tv, width: 1280, height: 720 },
  mobile: { label: 'Phone', icon: Smartphone, width: 390, height: 800 },
};
type Form = keyof typeof FORMS;
const PATIENCE = 60_000;

export function Stage({ onStudio }: { onStudio: (studio: Studio | null, start?: Start) => void }) {
  const [form, setForm] = useState<Form>('desktop');
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const [attempt, setAttempt] = useState(0);
  const [scale, setScale] = useState(0.5);
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const { width, height } = FORMS[form];

  useEffect(() => {
    if (!frame.current) return;
    setState('loading');
    const failed = () => setState('failed');
    const timer = setTimeout(failed, PATIENCE);
    const studio = new Studio(frame.current, {
      onReady: start => {
        clearTimeout(timer);
        setState('ready');
        onStudio(studio, start);
      },
      onFail: failed,
    });
    frame.current.src = `${STUDIO_URL}?form=${form}`;
    return () => {
      clearTimeout(timer);
      studio.close();
      onStudio(null);
    };
  }, [form, attempt]);

  useEffect(() => {
    if (!box.current) return;
    const fit = new ResizeObserver(([entry]) => setScale(Math.min(entry.contentRect.width / width, entry.contentRect.height / height)));
    fit.observe(box.current);
    return () => fit.disconnect();
  }, [width, height]);

  return (
    <div className="stage">
      <div className="stage-box" ref={box} style={{ aspectRatio: `${width} / ${height}` }}>
        <iframe
          key={`${form}-${attempt}`}
          ref={frame}
          title="Fluxa with your skin"
          style={{ width, height, transform: `translate(-50%, -50%) scale(${scale})`, visibility: state === 'ready' ? 'visible' : 'hidden' }}
        />
        {state === 'loading' && <p role="status"><LoaderCircle className="turn" size={16} /> Starting Fluxa</p>}
        {state === 'failed' && (
          <div role="alert">
            <p>The preview could not start. It needs a browser with WebGL.</p>
            <button type="button" className="btn small" onClick={() => setAttempt(attempt + 1)}>Try again</button>
          </div>
        )}
      </div>
      <div className="stage-forms" role="group" aria-label="Show on">
        {(Object.keys(FORMS) as Form[]).map(id => {
          const Icon = FORMS[id].icon;
          return <button key={id} type="button" aria-pressed={id === form} onClick={() => setForm(id)}><Icon size={16} /> {FORMS[id].label}</button>;
        })}
      </div>
    </div>
  );
}
