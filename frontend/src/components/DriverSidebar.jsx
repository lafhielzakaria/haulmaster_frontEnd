import { NavLink, useNavigate } from 'react-router-dom';

const icons = {
  dashboard: <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>,
  trips:     <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h12"/></svg>,
  profile:   <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>,
  logout:    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
};

const links = [
  { to: '/driver/dashboard', icon: icons.dashboard, label: 'Dashboard' },
  { to: '/driver/trips',     icon: icons.trips,     label: 'My Trips' },
  { to: '/driver/profile',   icon: icons.profile,   label: 'Profile' },
];

export default function DriverSidebar() {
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
