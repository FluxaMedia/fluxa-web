import { useState } from 'react';
import { Lock } from 'lucide-react';
import { nuvio } from './transfer/nuvio';
import type { Profile } from './transfer/nuvio';
import type { Account } from './transfer/http';

export function ProfilePick({ token, profiles, side, onDone }: {
  token: string;
  profiles: Profile[];
  side: string;
  onDone: (account: Account) => void;
}) {
  const [locked, setLocked] = useState<Profile | null>(null);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const use = (profile: Profile) => onDone({ token, name: profile.name, profile: profile.id });

  const unlock = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!locked) return;
    try {
      if (await nuvio.unlock(token, locked.id, pin)) use(locked);
      else setError('That PIN is not right.');
    } catch (err) {
      setError((err as Error).message);
    }
  };

  if (locked) {
    return (
      <form className="key-form" onSubmit={unlock}>
        <label htmlFor={`pin-${side}`}>PIN for {locked.name}</label>
        <input
          id={`pin-${side}`}
          type="password"
          inputMode="numeric"
          autoComplete="off"
          autoFocus
          value={pin}
          onChange={e => setPin(e.target.value)}
          aria-invalid={!!error}
        />
        {error && <p className="tool-error" role="alert">{error}</p>}
        <div className="tool-action">
          <button className="btn small" disabled={!pin}>Unlock</button>
          <button type="button" className="btn small ghost" onClick={() => { setLocked(null); setPin(''); setError(''); }}>Back</button>
        </div>
      </form>
    );
  }

  return (
    <div className="profiles" role="group" aria-label="Choose a Nuvio profile">
      <p>Which profile?</p>
      {profiles.map(profile => (
        <button key={profile.id} type="button" className="btn small ghost" onClick={() => (profile.locked ? setLocked(profile) : use(profile))}>
          {profile.name} {profile.locked && <Lock size={14} aria-label="Has a PIN" />}
        </button>
      ))}
    </div>
  );
}
