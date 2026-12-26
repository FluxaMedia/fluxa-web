import { useEffect, useState } from 'react';
import type { ComponentType, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { LayoutDashboard, LogOut, PanelLeft, Users } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Overview, Profiles } from './Sections';
import { useAccount } from './context';

const SECTIONS: [string, string, LucideIcon][] = [
  ['overview', 'Overview', LayoutDashboard],
  ['profiles', 'Profiles', Users],
];

const VIEWS: Record<string, ComponentType> = { overview: Overview, profiles: Profiles };

export default function Panel({ onSignOut, children }: { onSignOut: () => void; children?: ReactNode }) {
  const { session, asset } = useAccount();
  const [section, setSection] = useState('overview');
  const [open, setOpen] = useState(false);
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  useEffect(() => setSlot(document.getElementById('panel-menu-slot')), []);

  const View = VIEWS[section];

  return (
    <div className="panel">
      {slot && createPortal(
        <button className="panel-menu-btn" aria-label="Open account menu" onClick={() => setOpen(v => !v)}>
          <PanelLeft size={18} />
        </button>,
        slot
      )}
      <div className={'panel-overlay' + (open ? ' open' : '')} onClick={() => setOpen(false)} />
      <aside className={'panel-side' + (open ? ' open' : '')}>
        <div className="acct-card">
          <img className="acct-logo" src={asset('favicon.svg')} alt="" />
          <div className="acct-info">
            <div className="acct-email">{session.email || 'Signed in'}</div>
            <div className="acct-provider">Fluxa Sync</div>
          </div>
        </div>
        <nav className="side-nav">
          {SECTIONS.map(([id, label, Icon]) => (
            <button
              key={id}
              className={section === id ? 'active' : ''}
              onClick={() => {
                setSection(id);
                setOpen(false);
              }}
            >
              <Icon /> {label}
            </button>
          ))}
        </nav>
        <div className="side-foot">
          <button className="btn btn-ghost btn-sm" style={{ width: '100%' }} onClick={onSignOut}>
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>
      <main className="panel-main">
        {children || <View />}
      </main>
    </div>
  );
}
