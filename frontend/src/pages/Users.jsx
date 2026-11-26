import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getAllUsers, setUserStatus } from '../api/auth';

const TABS = ['all', 'waiting_list', 'active', 'inactive'];

const badge = {
  waiting_list: { label: 'Pending',  cls: 'badge-assigned' },
  active:       { label: 'Active',   cls: 'badge-active' },
  inactive:     { label: 'Inactive', cls: 'badge-inactive' },
  suspended:    { label: 'Suspended',cls: 'badge-out_of_service' },
};

export default function Users() {
  const [users, setUsers] = useState([]);
  const [tab, setTab] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function load() {
    setLoading(true);
    setError('');
    try {
      const data = await getAllUsers();
      console.log('users response:', data);
      if (data.message && !data.users) {
        setError(data.message);
        setUsers([]);
      } else {
        setUsers(data.users || []);
      }
    } catch (e) {
      setError(e.message);
    }
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleActivate(id)   { await setUserStatus(id, true);  load(); }
  async function handleDeactivate(id) { await setUserStatus(id, false); load(); }

  const filtered = tab === 'all' ? users : users.filter(u => u.status === tab);

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <div className="page-header"><h1>User Management</h1></div>

        {error && <div style={s.errorBox}>{error}</div>}

        <div style={s.tabs}>
          {TABS.map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ ...s.tab, ...(tab === t ? s.tabActive : {}) }}>
              {t === 'all' ? 'All' : t.replace('_', ' ').replace(/\b\w/g, c => c.toUpperCase())}
              <span style={s.count}>{t === 'all' ? users.length : users.filter(u => u.status === t).length}</span>
            </button>
          ))}
        </div>

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Email</th><th>Role</th><th>Status</th><th>Created</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan={5} style={s.center}>Loading...</td></tr>}
                {!loading && filtered.length === 0 && <tr><td colSpan={5} style={s.center}>No users found</td></tr>}
                {filtered.map(u => {
                  const b = badge[u.status] || { label: u.status, cls: '' };
                  return (
                    <tr key={u._id}>
                      <td>{u.email}</td>
                      <td><span className="badge badge-assigned">{u.role}</span></td>
                      <td><span className={`badge ${b.cls}`}>{b.label}</span></td>
                      <td style={{ color: '#94a3b8', fontSize: 12 }}>{new Date(u.createdAt).toLocaleDateString()}</td>
                      <td className="td-actions">
                        {u.status !== 'active' && (
                          <button className="btn btn-success" onClick={() => handleActivate(u._id)}>✓ Activate</button>
                        )}
                        {u.status === 'active' && (
                          <button className="btn btn-danger" onClick={() => handleDeactivate(u._id)}>✕ Deactivate</button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}

const s = {
  center:   { textAlign: 'center', color: '#94a3b8', padding: 24 },
  errorBox: { background: '#fee2e2', color: '#dc2626', padding: '12px 16px', borderRadius: 8, marginBottom: 16, fontSize: 13 },
  tabs: { display: 'flex', gap: 8, marginBottom: 16 },
  tab: { padding: '8px 16px', border: '1px solid #e2e8f0', borderRadius: 8, background: '#fff', cursor: 'pointer', fontSize: 13, display: 'flex', alignItems: 'center', gap: 6 },
  tabActive: { background: '#3b82f6', color: '#fff', borderColor: '#3b82f6' },
  count: { background: 'rgba(0,0,0,0.1)', borderRadius: 999, padding: '1px 7px', fontSize: 11 },
};
