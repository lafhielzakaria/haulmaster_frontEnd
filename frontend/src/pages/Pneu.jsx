import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getPneus, createPneu, updatePneu, deletePneu } from '../api/admin/pneu';

const empty = { marque: '', taille: '', type: '', statut: 'active', camion: '' };
const statuts = ['active', 'inactive', 'out_of_service'];

export default function Pneu() {
  const [pneus, setPneus] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');

  async function load() { const d = await getPneus(); setPneus(d.pneus || []); }
  useEffect(() => { load(); }, []);

  function handleChange(e) { setForm(f => ({ ...f, [e.target.name]: e.target.value })); }

  async function handleSubmit(e) {
    e.preventDefault(); setError('');
    const res = editId ? await updatePneu(editId, form) : await createPneu(form);
    if (res.message && !res.pneu) return setError(res.message);
    setForm(empty); setEditId(null); load();
  }

  function handleEdit(p) {
    setEditId(p._id);
    setForm({ marque: p.marque, taille: p.taille, type: p.type, statut: p.statut, camion: p.camion || '' });
  }

  return (
    <div className="layout">
      <Sidebar />
      <main className="main">
        <div className="page-header"><h1>Pneus</h1></div>

        <div className="card">
          <form onSubmit={handleSubmit} className="form-row">
            {['marque','taille','type','camion'].map(f => (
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
              <thead><tr>{['Marque','Taille','Type','Statut','Camion','Actions'].map(h => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>
                {pneus.map(p => (
                  <tr key={p._id}>
                    <td>{p.marque}</td><td>{p.taille}</td><td>{p.type}</td>
                    <td><span className={`badge badge-${p.statut}`}>{p.statut}</span></td>
                    <td>{p.camion?.matricule || p.camion || <span style={{color:'#94a3b8'}}>—</span>}</td>
                    <td className="td-actions">
                      <button className="btn btn-warning" onClick={() => handleEdit(p)}>Edit</button>
                      <button className="btn btn-danger" onClick={() => deletePneu(p._id).then(load)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {pneus.length === 0 && <tr><td colSpan={6} style={{textAlign:'center',color:'#94a3b8',padding:24}}>No pneus found</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
