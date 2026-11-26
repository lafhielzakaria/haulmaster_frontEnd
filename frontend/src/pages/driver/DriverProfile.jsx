import { useEffect, useState } from 'react';
import DriverSidebar from '../../components/DriverSidebar';
import { getProfile } from '../../api/driver/profile';

export default function DriverProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => { getProfile().then(d => setUser(d.user || null)); }, []);

  return (
    <div className="layout">
      <DriverSidebar />
      <main className="main">
        <div className="page-header"><h1>My Profile</h1></div>
        <div className="card" style={{ maxWidth: 400 }}>
          {!user ? <p style={{ color: '#94a3b8' }}>Loading...</p> : (
            <div style={s.grid}>
              <Row label="Email"  value={user.email} />
              <Row label="Role"   value={<span className="badge badge-assigned">{user.role}</span>} />
              <Row label="Status" value={<span className={`badge badge-${user.status}`}>{user.status}</span>} />
              <Row label="Member since" value={new Date(user.createdAt).toLocaleDateString()} />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div style={s.row}>
      <span style={s.label}>{label}</span>
      <span>{value}</span>
    </div>
  );
}

const s = {
  grid: { display: 'flex', flexDirection: 'column', gap: 16 },
  row:  { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid #f1f5f9' },
  label:{ color: '#64748b', fontSize: 13 },
};
