import { NavLink, useNavigate } from 'react-router-dom';

const icons = {
  dashboard: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  fleet:     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
  pneu:      <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>,
  remorques: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="2" y="6" width="16" height="10" rx="1"/><path d="M18 10h3l1 4H18"/><circle cx="6" cy="18" r="2"/><circle cx="16" cy="18" r="2"/></svg>,
  trips:     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h12"/></svg>,
  analytics: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>,
  users:     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
  logout:    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
};

const links = [
  { to: '/dashboard', icon: icons.dashboard, label: 'Dashboard' },
  { to: '/fleet',     icon: icons.fleet,     label: 'Fleet' },
  { to: '/pneu',      icon: icons.pneu,      label: 'Pneus' },
  { to: '/remorques', icon: icons.remorques, label: 'Remorques' },
  { to: '/trips',     icon: icons.trips,     label: 'Trips' },
  { to: '/analytics', icon: icons.analytics, label: 'Analytics' },
  { to: '/users',     icon: icons.users,     label: 'Users' },
];

export default function Sidebar() {
  const navigate = useNavigate();
  function logout() {
    localStorage.removeItem('token');
    navigate('/');
  }
  return (
    <aside className="sidebar">
      <div className="logo">HaulMaster</div>
      <nav>
        {links.map(l => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => isActive ? 'active' : ''}>
            {l.icon} {l.label}
          </NavLink>
        ))}
      </nav>
      <button className="logout-btn" onClick={logout}>{icons.logout} Logout</button>
    </aside>
  );
}
