import { useEffect, useState } from 'react';
import DriverSidebar from '../../components/DriverSidebar';
import { getMyTrips } from '../../api/driver/trips';
import { getProfile } from '../../api/driver/profile';

export default function DriverDashboard() {
  const [profile, setProfile] = useState(null);
  const [stats, setStats] = useState({ total: 0, assigned: 0, inProgress: 0, completed: 0 });

  useEffect(() => {
    getProfile().then(d => setProfile(d.user || null));
    getMyTrips().then(d => {
      const trips = d.trips || [];
      setStats({
        total:      trips.length,
        assigned:   trips.filter(t => t.status === 'assigned').length,
        inProgress: trips.filter(t => t.status === 'in_progress').length,
        completed:  trips.filter(t => t.status === 'completed').length,
      });
    });
  }, []);

  const kpis = [
    { label: 'Total Trips',   value: stats.total,      color: '#3b82f6' },
    { label: 'Assigned',      value: stats.assigned,   color: '#f59e0b' },
    { label: 'In Progress',   value: stats.inProgress, color: '#8b5cf6' },
    { label: 'Completed',     value: stats.completed,  color: '#22c55e' },
  ];

  return (
    <div className="layout">
      <DriverSidebar />
      <main className="main">
        <div className="page-header">
          <h1>Welcome, {profile?.email || '...'}</h1>
          <span className="badge badge-active">{profile?.role}</span>
        </div>

        <div className="dash-grid">
          {kpis.map(k => (
            <div key={k.label} className="dash-card" style={{ borderTopColor: k.color, color: k.color }}>
              <div style={{ fontSize: 36, fontWeight: 700 }}>{k.value}</div>
              <div className="label" style={{ color: '#0f172a' }}>{k.label}</div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
