import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';

const cards = [
  { to: '/fleet',     color: '#3b82f6', label: 'Fleet',
    icon: <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13" rx="1"/><path d="M16 8h4l3 5v3h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg> },
  { to: '/pneu',      color: '#f59e0b', label: 'Pneus',
    icon: <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg> },
  { to: '/remorques', color: '#8b5cf6', label: 'Remorques',
    icon: <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><rect x="2" y="6" width="16" height="10" rx="1"/><path d="M18 10h3l1 4H18"/><circle cx="6" cy="18" r="2"/><circle cx="16" cy="18" r="2"/></svg> },
  { to: '/trips',     color: '#22c55e', label: 'Trips',
    icon: <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M3 12h18M3 6h18M3 18h12"/></svg> },
  { to: '/analytics', color: '#ef4444', label: 'Analytics',
    icon: <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M18 20V10M12 20V4M6 20v-6"/></svg> },
  { to: '/users',     color: '#0ea5e9', label: 'Users',
    icon: <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg> },
];

export default function Dashboard() {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <div className="page-header"><h1>Dashboard</h1></div>
        <div className="dash-grid">
          {cards.map(c => (
            <Link key={c.to} to={c.to} className="dash-card" style={{ borderTopColor: c.color, color: c.color }}>
              <div className="icon">{c.icon}</div>
              <div className="label" style={{ color: '#0f172a' }}>{c.label}</div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
