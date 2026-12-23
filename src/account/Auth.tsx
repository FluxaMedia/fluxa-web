import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { FluxaClient, NuvioClient, StremioClient, friendlyError, saveSession } from './api';
import type { Session } from './api';
import { Spinner } from './ui';

type Provider = 'fluxa' | 'nuvio' | 'stremio';
type Tab = 'login' | 'signup';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const COPY: Record<Provider, { title: string; hint: string }> = {
  fluxa: {
    title: 'Fluxa Sync',
    hint: 'Fluxa Sync is self-hosted. Point this at your own instance to sync profiles, library, addons, and settings across your devices.',
  },
  nuvio: {
    title: 'Nuvio',
    hint: 'Nuvio is a third-party sync service. Same credentials as the ones you use in the desktop and Android apps.',
  },
  stremio: {
    title: 'Stremio',
    hint: "Your existing Stremio account, over Stremio's public API. Manage the addon collection and library you already have.",
  },
};

async function nuvioAuth(tab: Tab, email: string, password: string): Promise<Session> {
  const r = await (tab === 'login' ? NuvioClient.signIn : NuvioClient.signUp)(email, password);
  if (!r || !r.access_token) {
    const notice: Error & { isNotice?: boolean } = new Error('Account created. Confirm your email, then log in.');
    notice.isNotice = true;
    throw notice;
  }
  return {
    provider: 'nuvio',
    email,
    accessToken: r.access_token,
    refreshToken: r.refresh_token,
    expiresAt: Math.floor(Date.now() / 1000) + (r.expires_in || 3600),
    userId: r.user && r.user.id,
  };
}

async function stremioAuth(tab: Tab, email: string, password: string): Promise<Session> {
  const r = await (tab === 'login' ? StremioClient.login : StremioClient.register)(email, password);
  return { provider: 'stremio', email: r.email || email, authKey: r.authKey, userId: r.userId };
}

export default function Auth({ asset, onSignedIn }: { asset: (f: string) => string; onSignedIn: (s: Session) => void }) {
  const [provider, setProvider] = useState<Provider>('fluxa');
  const [tab, setTab] = useState<Tab>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [banner, setBanner] = useState<{ text: string; notice: boolean } | null>(null);

  const reset = (fn: () => void) => {
    fn();
    setErrors({});
    setBanner(null);
  };

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const instance = String(form.get('instance') || '').trim();
    const email = String(form.get('email') || '').trim();
    const password = String(form.get('password') || '');
    const confirm = String(form.get('confirm') || '');

    const next: Record<string, string> = {};
    if (provider === 'fluxa' && !instance) next.instance = 'Enter your Fluxa Sync address';
    if (!email) next.email = 'Email is required';
    else if (!EMAIL.test(email)) next.email = 'Enter a valid email';
    if (!password) next.password = 'Password is required';
    else if (tab === 'signup' && password.length < 8) next.password = 'At least 8 characters';
    if (tab === 'signup' && password !== confirm) next.confirm = 'Passwords do not match';

    setErrors(next);
    setBanner(null);
    if (Object.keys(next).length) {
      e.currentTarget.querySelector<HTMLInputElement>('[name="' + Object.keys(next)[0] + '"]')?.focus();
      return;
    }

    setBusy(true);
    try {
      const session =
        provider === 'fluxa'
          ? await (tab === 'login' ? FluxaClient.signIn : FluxaClient.signUp)(instance, email, password)
          : provider === 'nuvio'
            ? await nuvioAuth(tab, email, password)
            : await stremioAuth(tab, email, password);
      saveSession(session);
      onSignedIn(session);
    } catch (err) {
      setBusy(false);
      if ((err as { isNotice?: boolean }).isNotice) setBanner({ text: (err as Error).message, notice: true });
      else setBanner({ text: friendlyError(err), notice: false });
    }
  }

  return (
    <main className="auth-wrap">
      <div className="auth-card">
        <div className="auth-logo"><img src={asset('favicon.svg')} alt="Fluxa" /></div>
        <h1 className="auth-title">
          {tab === 'login' ? 'Sign in to ' : 'Create a '}{COPY[provider].title}{tab === 'signup' && ' account'}
        </h1>
        <div className="auth-sub">Manage your profiles, addons, and settings from the browser.</div>

        <div className="tabs">
          <button aria-pressed={tab === 'login'} disabled={busy} className={tab === 'login' ? 'active' : ''} onClick={() => reset(() => setTab('login'))}>Log in</button>
          <button aria-pressed={tab === 'signup'} disabled={busy} className={tab === 'signup' ? 'active' : ''} onClick={() => reset(() => setTab('signup'))}>Sign up</button>
        </div>

        {banner && <div role={banner.notice ? 'status' : 'alert'} className={banner.notice ? 'auth-notice' : 'auth-error'}>{banner.text}</div>}

        <form onSubmit={submit} noValidate aria-busy={busy}>
          {provider === 'fluxa' && (
            <div className="field">
              <label htmlFor="auth-instance">Fluxa Sync address</label>
              <input id="auth-instance" type="text" name="instance" placeholder="sync.example.com" autoComplete="url" spellCheck={false} aria-invalid={!!errors.instance} aria-describedby="instance-error" />
              <div id="instance-error" className="field-err">{errors.instance}</div>
            </div>
          )}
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

        <div className="auth-hint">{COPY[provider].hint}</div>

      </div>
    </main>
  );
}
