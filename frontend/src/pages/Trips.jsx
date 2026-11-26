import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getTrips, assignTrip, reassignTrip, startTrip, completeTrip } from '../api/admin/trips';
import { getAllUsers } from '../api/auth';
import { getFleet } from '../api/admin/fleet';
import { getRemorques } from '../api/admin/remorque';

const empty = { driver: '', camion: '', remorque: '', departureSite: '', arrivalSite: '', plannedStart: '', plannedEnd: '' };

function toDatetimeLocal(dateStr) {
  if (!dateStr) return '';
  return new Date(dateStr).toISOString().slice(0, 16);
}

export default function Trips() {
  const [trips, setTrips] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [camions, setCamions] = useState([]);
  const [remorques, setRemorques] = useState([]);
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const [modal, setModal] = useState(null); // { tripId, fields }
  const [modalError, setModalError] = useState('');

  async function load() { const d = await getTrips(); setTrips(d.data || d.trips || []); }

  useEffect(() => {
    load();
    getAllUsers().then(d => setDrivers((d.users || []).filter(u => u.role === 'driver' && u.status === 'active')));
    getFleet('active').then(d => setCamions(d.camions || []));
    getRemorques().then(d => setRemorques(d.remorques || []));
  }, []);

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); }
  function handleModalChange(e) { setModal(m => ({ ...m, fields: { ...m.fields, [e.target.name]: e.target.value } })); }

  function openModal(t) {
    setModal({
      tripId: t._id,
      fields: {
        driver:        t.driver?._id  || t.driver  || '',
        camion:        t.camion?._id  || t.camion  || '',
        remorque:      t.remorque?._id|| t.remorque|| '',
        departureSite: t.departureSite || '',
        arrivalSite:   t.arrivalSite   || '',
        plannedStart:  toDatetimeLocal(t.plannedStart),
        plannedEnd:    toDatetimeLocal(t.plannedEnd),
      },
    });
    setModalError('');
  }

  async function handleAssign(e) {
    e.preventDefault(); setError('');
    const res = await assignTrip(form);
    if (!res.success) return setError(res.message || 'Failed to assign trip');
    setForm(empty); load();
  }

  async function handleReassign() {
    setModalError('');
    if (!modal.fields.driver) return setModalError('Please select a driver');
    const res = await reassignTrip(modal.tripId, modal.fields);
    if (res.success === false) return setModalError(res.message || 'Failed to reassign');
    setModal(null); load();
  }

  const statusColor = {
    TODO:        'badge-assigned',
    IN_PROGRESS: 'badge-in_progress',
    COMPLETED:   'badge-completed',
    CANCELED:    'badge-inactive',
  };

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <div className="page-header"><h1>Trips</h1></div>

        <div className="card">
          <form onSubmit={handleAssign} className="form-row">
            {['departureSite', 'arrivalSite'].map(f => (
              <input key={f} name={f} placeholder={f === 'departureSite' ? 'Departure Site' : 'Arrival Site'} value={form[f]} onChange={handleChange} />
            ))}
            <input name="plannedStart" type="datetime-local" value={form.plannedStart} onChange={handleChange} />
            <input name="plannedEnd"   type="datetime-local" value={form.plannedEnd}   onChange={handleChange} />
            <select name="camion" value={form.camion} onChange={handleChange}>
              <option value="">Select Camion</option>
              {camions.map(c => <option key={c._id} value={c._id}>{c.matricule} — {c.marque} {c.modele}</option>)}
            </select>
            <select name="remorque" value={form.remorque} onChange={handleChange}>
              <option value="">Select Remorque</option>
              {remorques.map(r => <option key={r._id} value={r._id}>{r.matricule} — {r.marque} {r.modele}</option>)}
            </select>
            <select name="driver" value={form.driver} onChange={handleChange}>
              <option value="">Select Driver</option>
              {drivers.map(d => <option key={d._id} value={d._id}>{d.email}</option>)}
            </select>
            <button className="btn btn-primary">+ Assign Trip</button>
          </form>
          {error && <p className="msg-error">{error}</p>}
        </div>

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead>
                <tr>{['Departure','Arrival','Planned Start','Planned End','Status','Driver','Actions'].map(h => <th key={h}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {trips.map(t => (
                  <tr key={t._id}>
                    <td>{t.departureSite}</td>
                    <td>{t.arrivalSite}</td>
                    <td>{t.plannedStart ? new Date(t.plannedStart).toLocaleDateString() : '-'}</td>
                    <td>{t.plannedEnd   ? new Date(t.plannedEnd).toLocaleDateString()   : '-'}</td>
                    <td><span className={`badge ${statusColor[t.status] || ''}`}>{t.status}</span></td>
                    <td>{t.driver?.email || t.driver || '-'}</td>
                    <td className="td-actions">
                      {t.status === 'TODO'        && <button className="btn btn-success" onClick={() => startTrip(t._id).then(load)}>Start</button>}
                      {t.status === 'IN_PROGRESS' && <button className="btn btn-primary" onClick={() => completeTrip(t._id).then(load)}>Complete</button>}
                      {t.status === 'TODO'        && <button className="btn btn-warning" onClick={() => openModal(t)}>Reassign</button>}
                    </td>
                  </tr>
                ))}
                {trips.length === 0 && <tr><td colSpan={7} style={{textAlign:'center',color:'#94a3b8',padding:24}}>No trips found</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {modal && (
        <div style={s.overlay}>
          <div style={s.modal}>
            <h3 style={s.modalTitle}>Reassign Trip</h3>

            <label style={s.label}>Departure Site</label>
            <input name="departureSite" value={modal.fields.departureSite} onChange={handleModalChange} style={s.input} />

            <label style={s.label}>Arrival Site</label>
            <input name="arrivalSite" value={modal.fields.arrivalSite} onChange={handleModalChange} style={s.input} />

            <label style={s.label}>Planned Start</label>
            <input name="plannedStart" type="datetime-local" value={modal.fields.plannedStart} onChange={handleModalChange} style={s.input} />

            <label style={s.label}>Planned End</label>
            <input name="plannedEnd" type="datetime-local" value={modal.fields.plannedEnd} onChange={handleModalChange} style={s.input} />

            <label style={s.label}>Camion</label>
            <select name="camion" value={modal.fields.camion} onChange={handleModalChange} style={s.input}>
              <option value="">Select Camion</option>
              {camions.map(c => <option key={c._id} value={c._id}>{c.matricule} — {c.marque} {c.modele}</option>)}
            </select>

            <label style={s.label}>Remorque</label>
            <select name="remorque" value={modal.fields.remorque} onChange={handleModalChange} style={s.input}>
              <option value="">Select Remorque</option>
              {remorques.map(r => <option key={r._id} value={r._id}>{r.matricule} — {r.marque} {r.modele}</option>)}
            </select>

            <label style={s.label}>Driver</label>
            <select name="driver" value={modal.fields.driver} onChange={handleModalChange} style={s.input}>
              <option value="">Select Driver</option>
              {drivers.map(d => <option key={d._id} value={d._id}>{d.email}</option>)}
            </select>

            {modalError && <p style={{ color: '#ef4444', fontSize: 13, marginBottom: 8 }}>{modalError}</p>}

            <div style={s.modalActions}>
              <button className="btn btn-primary" onClick={handleReassign}>Confirm</button>
              <button className="btn btn-gray"    onClick={() => setModal(null)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const s = {
  overlay:      { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modal:        { background: '#fff', borderRadius: 12, padding: 28, width: 420, boxShadow: '0 8px 32px rgba(0,0,0,0.18)', maxHeight: '90vh', overflowY: 'auto' },
  modalTitle:   { fontSize: 16, fontWeight: 600, marginBottom: 16, color: '#0f172a' },
  label:        { display: 'block', fontSize: 12, fontWeight: 600, color: '#475569', marginBottom: 4 },
  input:        { width: '100%', padding: '9px 12px', border: '1px solid #e2e8f0', borderRadius: 8, fontSize: 13, marginBottom: 12 },
  modalActions: { display: 'flex', gap: 8, justifyContent: 'flex-end', marginTop: 4 },
};
