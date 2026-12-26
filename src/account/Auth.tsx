import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { FluxaClient, friendlyError, saveSession } from './api';
import type { Session } from './api';
import { Spinner } from './ui';

type Tab = 'login' | 'signup';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Auth({ asset, onSignedIn }: { asset: (f: string) => string; onSignedIn: (s: Session) => void }) {
  const [tab, setTab] = useState<Tab>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState('');

  const reset = (fn: () => void) => {
    fn();
    setErrors({});
    setBanner('');
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const instance = String(form.get('instance') || '').trim();
    const email = String(form.get('email') || '').trim();
    const password = String(form.get('password') || '');
    const confirm = String(form.get('confirm') || '');

    const next: Record<string, string> = {};
    if (!instance) next.instance = 'Enter your Fluxa Sync address';
    if (!email) next.email = 'Email is required';
    else if (!EMAIL.test(email)) next.email = 'Enter a valid email';
    if (!password) next.password = 'Password is required';
    else if (tab === 'signup' && password.length < 8) next.password = 'At least 8 characters';
    if (tab === 'signup' && password !== confirm) next.confirm = 'Passwords do not match';

    setErrors(next);
    setBanner('');
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLInputElement>('[name="' + Object.keys(next)[0] + '"]')?.focus();
      return;
    }

    setBusy(true);
    try {
      const session = await (tab === 'login' ? FluxaClient.signIn : FluxaClient.signUp)(instance, email, password);
      saveSession(session);
      onSignedIn(session);
    } catch (err) {
      setBusy(false);
      setBanner(friendlyError(err));
    }
  }

  return (
    <main className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo"><img src={asset('favicon.svg')} alt="Fluxa" /></div>
        <h1 className="auth-title">
          {tab === 'login' ? 'Sign in to Fluxa Sync' : 'Create a Fluxa Sync account'}
        </h1>
        <div className="auth-sub">See your account and the profiles on your own instance.</div>

        <div className="tabs">
          <button aria-pressed={tab === 'login'} disabled={busy} className={tab === 'login' ? 'active' : ''} onClick={() => reset(() => setTab('login'))}>Log in</button>
          <button aria-pressed={tab === 'signup'} disabled={busy} className={tab === 'signup' ? 'active' : ''} onClick={() => reset(() => setTab('signup'))}>Sign up</button>
        </div>

        {banner && <div role="alert" className="auth-error">{banner}</div>}

        <form onSubmit={submit} noValidate aria-busy={busy}>
          <div className="field">
            <label htmlFor="auth-instance">Fluxa Sync address</label>
            <input id="auth-instance" type="text" name="instance" placeholder="sync.example.com" autoComplete="url" spellCheck={false} aria-invalid={!!errors.instance} aria-describedby="instance-error" />
            <div id="instance-error" className="field-err">{errors.instance}</div>
          </div>
          <div className="field">
            <label htmlFor="auth-email">Email</label>
            <input id="auth-email" type="email" name="email" placeholder="you@example.com" autoComplete="email" aria-invalid={!!errors.email} aria-describedby="email-error" />
            <div id="email-error" className="field-err">{errors.email}</div>
          </div>
          <div className="field">
            <label htmlFor="auth-password">Password</label>
            <div className="pw-wrap">
              <input
                id="auth-password"
                aria-invalid={!!errors.password}
                aria-describedby="password-error"
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder={tab === 'login' ? 'Your password' : 'At least 8 characters'}
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
              />
              <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword(v => !v)}>
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <div id="password-error" className="field-err">{errors.password}</div>
          </div>
          {tab === 'signup' && (
            <div className="field">
              <label htmlFor="auth-confirm">Confirm password</label>
              <input id="auth-confirm" type="password" name="confirm" placeholder="Re-enter password" autoComplete="new-password" aria-invalid={!!errors.confirm} aria-describedby="confirm-error" />
              <div id="confirm-error" className="field-err">{errors.confirm}</div>
            </div>
          )}
          <button type="submit" className="btn btn-primary auth-submit" disabled={busy}>
            {busy ? <Spinner /> : tab === 'login' ? 'Log in' : 'Create account'}
          </button>
        </form>

        <div className="auth-hint">Fluxa Sync is self-hosted. Point this at your own instance.</div>

      </div>
    </main>
  );
}
