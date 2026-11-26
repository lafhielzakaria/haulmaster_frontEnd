import { useEffect, useState } from 'react';
import DriverSidebar from '../../components/DriverSidebar';
import { getMyTrips, startTrip, completeTrip, downloadMyPdf } from '../../api/driver/trips';

function getUserId() {
  try {
    const token = localStorage.getItem('token');
    return JSON.parse(atob(token.split('.')[1])).userId;
  } catch { return null; }
}

const emptyComplete = { endMileage: '', fuelConsumed: '', fuelCost: '', driverRemarks: '', camionRemarks: '' };

export default function DriverTrips() {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [error, setError] = useState('');
  const [startModal, setStartModal] = useState(null);   // tripId
  const [startMileage, setStartMileage] = useState('');
  const [completeModal, setCompleteModal] = useState(null); // tripId
  const [completeForm, setCompleteForm] = useState(emptyComplete);

  async function load() {
    setLoading(true);
    const userId = getUserId();
    const data = await getMyTrips();
    const all = data.data || data.trips || [];
    setTrips(all.filter(t => {
      const driverId = t.driver?._id || t.driver;
      return driverId === userId;
    }));
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleStart() {
    await startTrip(startModal, Number(startMileage));
    setStartModal(null);
    setStartMileage('');
    load();
  }

  async function handleComplete() {
    await completeTrip(completeModal, {
      endMileage:    Number(completeForm.endMileage),
      fuelConsumed:  Number(completeForm.fuelConsumed),
      fuelCost:      Number(completeForm.fuelCost),
      driverRemarks: completeForm.driverRemarks,
      camionRemarks: completeForm.camionRemarks,
    });
    setCompleteModal(null);
    setCompleteForm(emptyComplete);
    load();
  }

  async function handlePdf() {
    const id = getUserId();
    if (!id) return;
    setPdfLoading(true);
    try {
      await downloadMyPdf(id);
    } catch (e) {
      setError(e.message);
    }
    setPdfLoading(false);
  }

  const statusBadge = {
    TODO:        'badge-assigned',
    IN_PROGRESS: 'badge-in_progress',
    COMPLETED:   'badge-completed',
    CANCELED:    'badge-danger',
  };

  return (
    <>
    <div className="layout">
      <DriverSidebar />
      <main className="main">
        <div className="page-header">
          <h1>My Trips</h1>
          <button className="btn btn-danger" onClick={handlePdf} disabled={pdfLoading}>
            {pdfLoading ? 'Generating...' : '⬇ Download PDF'}
          </button>
        </div>

        {error && <div style={s.errorBox}>{error}</div>}

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Departure</th><th>Arrival</th><th>Planned Start</th>
                  <th>Planned End</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading && <tr><td colSpan={6} style={s.center}>Loading...</td></tr>}
                {!loading && trips.length === 0 && <tr><td colSpan={6} style={s.center}>No trips assigned</td></tr>}
                {trips.map(t => (
                  <tr key={t._id}>
                    <td>{t.departureSite}</td>
                    <td>{t.arrivalSite}</td>
                    <td>{t.plannedStart ? new Date(t.plannedStart).toLocaleDateString() : '-'}</td>
                    <td>{t.plannedEnd   ? new Date(t.plannedEnd).toLocaleDateString()   : '-'}</td>
                    <td><span className={`badge ${statusBadge[t.status] || ''}`}>{t.status}</span></td>
                    <td className="td-actions">
                      {t.status === 'TODO' && (
                        <button className="btn btn-success" onClick={() => { setStartModal(t._id); setStartMileage(''); }}>Start</button>
                      )}
                      {t.status === 'IN_PROGRESS' && (
                        <button className="btn btn-danger" onClick={() => { setCompleteModal(t._id); setCompleteForm(emptyComplete); }}>End</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>

    {/* Start Modal */}
    {startModal && (
      <div style={s.overlay}>
        <div style={s.modal}>
          <h3 style={{ margin: 0 }}>Start Trip</h3>
          <div>
            <label style={s.label}>Start Mileage (km)</label>
            <input style={s.input} type="number" value={startMileage} onChange={e => setStartMileage(e.target.value)} autoFocus />
          </div>
          <div style={s.row}>
            <button className="btn" onClick={() => setStartModal(null)}>Cancel</button>
            <button className="btn btn-success" onClick={handleStart} disabled={!startMileage}>Confirm Start</button>
          </div>
        </div>
      </div>
    )}

    {/* Complete Modal */}
    {completeModal && (
      <div style={s.overlay}>
        <div style={s.modal}>
          <h3 style={{ margin: 0 }}>End Trip</h3>
          {[['endMileage','End Mileage (km)','number'],['fuelConsumed','Fuel Consumed (L)','number'],['fuelCost','Fuel Cost','number']].map(([key, label, type]) => (
            <div key={key}>
              <label style={s.label}>{label}</label>
              <input style={s.input} type={type} value={completeForm[key]}
                onChange={e => setCompleteForm(f => ({ ...f, [key]: e.target.value }))} />
            </div>
          ))}
          {[['driverRemarks','Driver Remarks'],['camionRemarks','Camion Remarks']].map(([key, label]) => (
            <div key={key}>
              <label style={s.label}>{label}</label>
              <textarea style={{ ...s.input, resize: 'vertical', minHeight: 60 }} value={completeForm[key]}
                onChange={e => setCompleteForm(f => ({ ...f, [key]: e.target.value }))} />
            </div>
          ))}
          <div style={s.row}>
            <button className="btn" onClick={() => setCompleteModal(null)}>Cancel</button>
            <button className="btn btn-danger" onClick={handleComplete}>Confirm End</button>
          </div>
        </div>
      </div>
    )}
  </>
  );
}

const s = {
  center:   { textAlign: 'center', color: '#94a3b8', padding: 24 },
  errorBox: { background: '#fee2e2', color: '#dc2626', padding: '12px 16px', borderRadius: 8, marginBottom: 16, fontSize: 13 },
  overlay:  { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal:    { background: '#fff', borderRadius: 12, padding: 28, minWidth: 340, display: 'flex', flexDirection: 'column', gap: 14 },
  label:    { fontSize: 13, color: '#475569', marginBottom: 4, display: 'block' },
  input:    { width: '100%', padding: '8px 12px', borderRadius: 6, border: '1px solid #cbd5e1', fontSize: 14, boxSizing: 'border-box' },
  row:      { display: 'flex', gap: 10, justifyContent: 'flex-end', marginTop: 4 },
};
