import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getTrips, assignTrip, reassignTrip, startTrip, completeTrip } from '../api/trips';

const empty = { driver: '', camion: '', remorque: '', origin: '', destination: '', distance: '', fuelEstimate: '' };

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  async function load() { const d = await getTrips(); setTrips(d.trips || []); }
  useEffect(() => { load(); }, []);

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); }

  async function handleAssign(e) {
    e.preventDefault(); setError('');
    const res = await assignTrip(form);
    if (res.message && !res.trip) return setError(res.message);
    setForm(empty); load();
  }

  async function handleReassign(id) {
    const driver = prompt('New driver ID:');
    if (!driver) return;
    await reassignTrip(id, { driver }); load();
  }

  const statusColor = { assigned: 'badge-assigned', in_progress: 'badge-in_progress', completed: 'badge-completed' };

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <div className="page-header"><h1>Trips</h1></div>

        <div className="card">
          <form onSubmit={handleAssign} className="form-row">
            {Object.keys(empty).map(f => (
              <input key={f} name={f} placeholder={f.charAt(0).toUpperCase()+f.slice(1)} value={form[f]} onChange={handleChange} />
            ))}
            <button className="btn btn-primary">+ Assign Trip</button>
          </form>
          {error && <p className="msg-error">{error}</p>}
        </div>

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead><tr>{['Origin','Destination','Distance','Fuel Est.','Status','Driver','Actions'].map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {trips.map(t => (
                  <tr key={t._id}>
                    <td>{t.origin}</td><td>{t.destination}</td><td>{t.distance} km</td><td>{t.fuelEstimate} L</td>
                    <td><span className={`badge ${statusColor[t.status] || ''}`}>{t.status}</span></td>
                    <td>{t.driver}</td>
                    <td className="td-actions">
                      {t.status === 'assigned'    && <button className="btn btn-success" onClick={() => startTrip(t._id).then(load)}>Start</button>}
                      {t.status === 'in_progress' && <button className="btn btn-primary" onClick={() => completeTrip(t._id).then(load)}>Complete</button>}
                      {t.status === 'assigned'    && <button className="btn btn-warning" onClick={() => handleReassign(t._id)}>Reassign</button>}
                    </td>
                  </tr>
                ))}
                {trips.length === 0 && <tr><td colSpan={7} style={{textAlign:'center',color:'#94a3b8',padding:24}}>No trips found</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
