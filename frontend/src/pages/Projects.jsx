import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Projects() {
  const [list, setList] = useState([]);
  const [f, setF] = useState({ name: '', stack: '', description: '', repoUrl: '' });
  const load = () => api.get('/projects').then(setList);
  useEffect(() => { load(); }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const add = async (e) => { e.preventDefault(); await api.post('/projects', f); setF({ name: '', stack: '', description: '', repoUrl: '' }); load(); };
  const del = async (id) => { await api.del('/projects/' + id); load(); };

  return (
    <>
      <form className="card form" onSubmit={add}>
        <h3>New Project</h3>
        <input placeholder="Name" value={f.name} onChange={set('name')} required />
        <input placeholder="Stack (e.g. React + Spring Boot)" value={f.stack} onChange={set('stack')} />
        <input placeholder="Repo URL" value={f.repoUrl} onChange={set('repoUrl')} />
        <textarea placeholder="Description" value={f.description} onChange={set('description')} />
        <button className="btn primary">+ Add</button>
      </form>
      <div className="grid3">
        {list.map((p) => (
          <div key={p._id} className="card">
            <h3>{p.name}</h3><p className="muted">{p.stack}</p><p>{p.description}</p>
            {p.repoUrl && <a href={p.repoUrl} target="_blank" rel="noreferrer">View →</a>}{' '}
            <button className="btn ghost" onClick={() => del(p._id)}>Delete</button>
          </div>
        ))}
      </div>
    </>
  );
}
