import { useCallback, useEffect, useMemo, useState } from 'react';
import { FluxaClient, fluxaToken, friendlyError, loadSession, saveSession } from './api';
import type { FluxaProfile, Session } from './api';
import Auth from './Auth';
import Panel from './Panel';
import { AccountContext } from './context';
import { SectionError } from './ui';

export default function App({ base = '' }: { base?: string }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [profiles, setProfiles] = useState<FluxaProfile[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    setSession(loadSession());
    setReady(true);
  }, []);

  const asset = useCallback((file: string) => `${base}/${file}`.replace(/\/{2,}/g, '/'), [base]);

  useEffect(() => {
    if (!session) return;
    let live = true;
    setError('');
    fluxaToken(session, setSession)
      .then(token => FluxaClient.profiles(session.instanceUrl, token))
      .then(list => live && setProfiles(list), err => live && setError(friendlyError(err)));
    return () => {
      live = false;
    };
  }, [session?.instanceUrl, session?.userId]);

  const signOut = () => {
    if (session) FluxaClient.signOut(session.instanceUrl, session.accessToken, session.refreshToken);
    saveSession(null);
    setSession(null);
    setProfiles([]);
  };

  const account = useMemo(() => ({ session: session!, profiles, asset }), [session, profiles, asset]);

  if (!ready) return null;
  if (!session) return <Auth asset={asset} onSignedIn={setSession} />;
  return (
    <AccountContext.Provider value={account}>
      <Panel onSignOut={signOut}>{error && <SectionError title="Account" message={error} />}</Panel>
    </AccountContext.Provider>
  );
}
