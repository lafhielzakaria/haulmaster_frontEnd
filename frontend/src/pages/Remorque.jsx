import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getRemorques, createRemorque, updateRemorque, deleteRemorque } from '../api/admin/remorque';

const empty = { matricule: '', marque: '', modele: '', annee: '', capacite: '', statut: 'active' };
const statuts = ['active', 'inactive', 'out_of_service'];

export default function Remorque() {
  const [remorques, setRemorques] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  async function load() { const d = await getRemorques(); setRemorques(d.remorques || []); }
  useEffect(() => { load(); }, []);

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); }

  async function handleSubmit(e) {
    e.preventDefault(); setError('');
    const res = editId ? await updateRemorque(editId, form) : await createRemorque(form);
    if (res.message && !res.remorque) return setError(res.message);
    setForm(empty); setEditId(null); load();
  }

  function handleEdit(r) {
    setEditId(r._id);
    setForm({ matricule: r.matricule, marque: r.marque, modele: r.modele, annee: r.annee, capacite: r.capacite, statut: r.statut });
  }

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <div className="page-header"><h1>Remorques</h1></div>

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
                {remorques.map(r => (
                  <tr key={r._id}>
                    <td>{r.matricule}</td><td>{r.marque}</td><td>{r.modele}</td><td>{r.annee}</td><td>{r.capacite}</td>
                    <td><span className={`badge badge-${r.statut}`}>{r.statut}</span></td>
                    <td className="td-actions">
                      <button className="btn btn-warning" onClick={() => handleEdit(r)}>Edit</button>
                      <button className="btn btn-danger" onClick={() => deleteRemorque(r._id).then(load)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {remorques.length === 0 && <tr><td colSpan={7} style={{textAlign:'center',color:'#94a3b8',padding:24}}>No remorques found</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
