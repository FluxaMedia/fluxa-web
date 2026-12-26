import { useAccount } from './context';
import { ProfileAvatar, SecHead } from './ui';

export function Overview() {
  const { session, profiles } = useAccount();
  const rows = [['Instance', session.instanceUrl], ['Email', session.email], ['User ID', session.userId]];

  return (
    <>
      <SecHead title="Overview">Signed in to your own Fluxa Sync instance.</SecHead>
      <div className="stat-row">
        <div className="stat">
          <div className="stat-val">{profiles.length}</div>
          <div className="stat-label">Profiles</div>
        </div>
      </div>
      <div className="list">
        {rows.map(([title, value]) => (
          <div className="row" key={title}>
            <div className="row-main"><div className="row-title">{title}</div><div className="row-sub">{value}</div></div>
          </div>
        ))}
      </div>
    </>
  );
}

export function Profiles() {
  const { profiles } = useAccount();

  return (
    <>
      <SecHead title="Profiles">Profiles stored on your Fluxa Sync instance.</SecHead>
      <div className="note-box">
        Profiles are created and edited in the Fluxa app. This is a read-only view of what your instance holds.
      </div>
      <div className="list">
        {profiles.length ? profiles.map(p => (
          <div className="row" key={p.id}>
            <ProfileAvatar profile={p} size={42} />
            <div className="row-main"><div className="row-title">{p.name || 'Unnamed profile'}</div></div>
          </div>
        )) : <div className="empty">No profiles on this instance yet.</div>}
      </div>
    </>
  );
}
