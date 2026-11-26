import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getFleet, createFleet, updateFleet, deleteFleet, setFleetStatus } from '../api/admin/fleet';

const empty = { matricule: '', marque: '', modele: '', annee: '', capacite: '', statut: 'active' };
const statuts = ['active', 'inactive', 'out_of_service'];

export default function Fleet() {
  const [fleet, setFleet] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  async function load() { const d = await getFleet(); setFleet(d.camions || []); }
  useEffect(() => { load(); }, []);

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); }

  async function handleSubmit(e) {
    e.preventDefault(); setError('');
    const res = editId ? await updateFleet(editId, form) : await createFleet(form);
    if (res.message && !res.camion) return setError(res.message);
    setForm(empty); setEditId(null); load();
  }

  function handleEdit(c) {
    setEditId(c._id);
    setForm({ matricule: c.matricule, marque: c.marque, modele: c.modele, annee: c.annee, capacite: c.capacite, statut: c.statut });
  }

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <div className="page-header"><h1>Fleet</h1></div>

        <div className="card">
          <form onSubmit={handleSubmit} className="form-row">
            {['matricule','marque','modele','annee','capacite'].map(f => (
              <input key={f} name={f} placeholder={f.charAt(0).toUpperCase()+f.slice(1)} value={form[f]} onChange={handleChange} />
            ))}
            <select name="statut" value={form.statut} onChange={handleChange}>
              {statuts.map(s => <option key={s}>{s}</option>)}
            </select>
            <button className="btn btn-primary">{editId ? 'Update' : '+ Add'}</button>
            {editId && <button type="button" className="btn btn-gray" onClick={() => { setEditId(null); setForm(empty); }}>Cancel</button>}
          </form>
          {error && <p className="msg-error">{error}</p>}
        </div>

        <div className="card">
          <div className="table-wrap">
            <table>
              <thead><tr>{['Matricule','Marque','Modèle','Année','Capacité','Statut','Actions'].map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {fleet.map(c => (
                  <tr key={c._id}>
                    <td>{c.matricule}</td><td>{c.marque}</td><td>{c.modele}</td><td>{c.annee}</td><td>{c.capacite}</td>
                    <td><span className={`badge badge-${c.statut}`}>{c.statut}</span></td>
                    <td className="td-actions">
                      <button className="btn btn-warning" onClick={() => handleEdit(c)}>Edit</button>
                      <select value={c.statut} onChange={e => setFleetStatus(c._id, e.target.value).then(load)} style={{padding:'6px 8px',borderRadius:6,border:'1px solid #e2e8f0',fontSize:12}}>
                        {statuts.map(s => <option key={s}>{s}</option>)}
                      </select>
                      <button className="btn btn-danger" onClick={() => deleteFleet(c._id).then(load)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {fleet.length === 0 && <tr><td colSpan={7} style={{textAlign:'center',color:'#94a3b8',padding:24}}>No camions found</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
