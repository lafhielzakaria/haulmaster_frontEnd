import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getEcoPerformance, getTireHealthMatrix, getFinancialEsg, getFleetUtilization } from '../api/analytics';

export default function Analytics() {
  const [eco, setEco] = useState(null);
  const [tires, setTires] = useState(null);
  const [financial, setFinancial] = useState(null);
  const [utilization, setUtilization] = useState(null);

  useEffect(() => {
    getEcoPerformance().then(d => setEco(d.data || []));
    getTireHealthMatrix().then(d => setTires(d.data || []));
    getFinancialEsg().then(d => setFinancial(d.data?.[0] || null));
    getFleetUtilization().then(d => setUtilization(d.data || []));
  }, []);

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <div className="page-header"><h1>Analytics</h1></div>

        {/* Eco Performance */}
        <div className="card">
          <h3 style={s.cardTitle}>Eco Performance — Driver Fuel Efficiency</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Driver ID</th>
                  <th>Total Fuel (L)</th>
                  <th>Total Distance (km)</th>
                  <th>Eco Score (L/100km)</th>
                </tr>
              </thead>
              <tbody>
                {eco === null && <tr><td colSpan={4} style={s.loading}>Loading...</td></tr>}
                {eco?.length === 0 && <tr><td colSpan={4} style={s.empty}>No data</td></tr>}
                {eco?.map((r, i) => (
                  <tr key={i}>
                    <td style={s.mono}>{r.driver}</td>
                    <td>{r.totalFuel?.toFixed(2)}</td>
                    <td>{r.totalDistances?.toFixed(2)}</td>
                    <td>
                      <span style={{ ...s.score, background: r.ecoPerformance < 20 ? '#dcfce7' : r.ecoPerformance < 35 ? '#fef9c3' : '#fee2e2', color: r.ecoPerformance < 20 ? '#16a34a' : r.ecoPerformance < 35 ? '#ca8a04' : '#dc2626' }}>
                        {r.ecoPerformance?.toFixed(2)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Tire Health Matrix */}
        <div className="card">
          <h3 style={s.cardTitle}>🔧 Tire Health Matrix — Top 5 Active Tires</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Marque</th><th>Taille</th><th>Type</th>
                  <th>Km actuel</th><th>Km max</th><th>Remaining</th><th>Health</th>
                </tr>
              </thead>
              <tbody>
                {tires === null && <tr><td colSpan={7} style={s.loading}>Loading...</td></tr>}
                {tires?.length === 0 && <tr><td colSpan={7} style={s.empty}>No data</td></tr>}
                {tires?.map((t, i) => {
                  const pct = t.kilometrageMax ? Math.round((t.difference / t.kilometrageMax) * 100) : 0;
                  const color = pct > 50 ? '#22c55e' : pct > 20 ? '#f59e0b' : '#ef4444';
                  return (
                    <tr key={i}>
                      <td>{t.marque}</td><td>{t.taille}</td><td>{t.type}</td>
                      <td>{t.kilometrage?.toLocaleString()} km</td>
                      <td>{t.kilometrageMax?.toLocaleString()} km</td>
                      <td>{t.difference?.toLocaleString()} km</td>
                      <td>
                        <div style={s.barWrap}>
                          <div style={{ ...s.bar, width: `${Math.max(pct, 0)}%`, background: color }} />
                          <span style={s.barLabel}>{pct}%</span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Financial ESG + Fleet Utilization side by side */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>

          {/* Financial ESG */}
          <div className="card">
            <h3 style={s.cardTitle}>Financial ESG Summary</h3>
            {financial === null
              ? <p style={s.loading}>Loading...</p>
              : !financial
              ? <p style={s.empty}>No data</p>
              : (
                <div style={s.kpiGrid}>
                  <KPI label="Completed Trips"     value={financial.totalCompletedTrips}                    unit="trips" color="#3b82f6" />
                  <KPI label="Fuel Consumed"        value={financial.totalFuelConsumedLiters?.toFixed(1)}    unit="L"     color="#f59e0b" />
                  <KPI label="CO₂ Emissions"        value={financial.totalCo2EmissionsTonnes?.toFixed(3)}   unit="t"     color="#ef4444" />
                </div>
              )}
          </div>

          {/* Fleet Utilization */}
          <div className="card">
            <h3 style={s.cardTitle}>Fleet Utilization Trends</h3>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Month</th><th>Completed Trips</th><th>Mission Hours</th></tr></thead>
                <tbody>
                  {utilization === null && <tr><td colSpan={3} style={s.loading}>Loading...</td></tr>}
                  {utilization?.length === 0 && <tr><td colSpan={3} style={s.empty}>No data</td></tr>}
                  {utilization?.map((u, i) => (
                    <tr key={i}>
                      <td>{u.month}</td>
                      <td>{u.completedTrips}</td>
                      <td>{u.missionDurationHours?.toFixed(1)} h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}

function KPI({ label, value, unit, color }) {
  return (
    <div style={{ ...s.kpi, borderTop: `4px solid ${color}` }}>
      <div style={{ fontSize: 26, fontWeight: 700, color }}>{value} <span style={{ fontSize: 13, color: '#64748b' }}>{unit}</span></div>
      <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>{label}</div>
    </div>
  );
}

const s = {
  cardTitle: { fontSize: 14, fontWeight: 600, marginBottom: 16, color: '#0f172a' },
  loading: { textAlign: 'center', color: '#94a3b8', padding: 24 },
  empty:   { textAlign: 'center', color: '#94a3b8', padding: 24 },
  mono:    { fontFamily: 'monospace', fontSize: 12 },
  score:   { padding: '3px 10px', borderRadius: 999, fontSize: 12, fontWeight: 600 },
  barWrap: { display: 'flex', alignItems: 'center', gap: 8, minWidth: 120 },
  bar:     { height: 8, borderRadius: 4, transition: 'width 0.3s' },
  barLabel:{ fontSize: 11, color: '#64748b', whiteSpace: 'nowrap' },
  kpiGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 },
  kpi:     { background: '#f8fafc', borderRadius: 10, padding: '16px 12px', textAlign: 'center' },
};
