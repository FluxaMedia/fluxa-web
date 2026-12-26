import type { ReactNode } from 'react';
import type { FluxaProfile } from './api';

function initials(name?: string | null) {
  const n = (name || '').trim();
  if (!n) return '?';
  return n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
}

export function ProfileAvatar({ profile, size }: { profile: FluxaProfile; size: number }) {
  return (
    <div className="avatar" style={{ width: size, height: size }}>
      {profile.avatar ? <img src={profile.avatar} alt="" loading="lazy" /> : initials(profile.name)}
    </div>
  );
}

export function Spinner() {
  return <span className="spin" />;
}

export function SecHead({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="sec-head">
      <h1>{title}</h1>
      {children && <p>{children}</p>}
    </div>
  );
}

export function SectionError({ title, message }: { title: string; message: string }) {
  return (
    <>
      <SecHead title={title} />
      <div className="empty">{message}</div>
    </>
  );
}
