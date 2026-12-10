import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';

export default function DSAProblems() {
  const [list, setList] = useState([]);
  const [diff, setDiff] = useState('All');
  const [q, setQ] = useState('');

  useEffect(() => {
    const t = setTimeout(() => api.get(`/problems?difficulty=${diff}&q=${encodeURIComponent(q)}`).then(setList), 200);
    return () => clearTimeout(t);
  }, [diff, q]);

  return (
    <div className="card">
      <h3>DSA Problems</h3>
      <div className="toolbar">
        {['All', 'Easy', 'Medium', 'Hard'].map((d) => (
          <button key={d} className={'chip' + (diff === d ? ' on' : '')} onClick={() => setDiff(d)}>{d}</button>
        ))}
        <input placeholder="Search problems…" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>
      <table>
        <thead><tr><th></th><th>Title</th><th>Topic</th><th>Difficulty</th><th>Acceptance</th></tr></thead>
        <tbody>
          {list.map((p) => (
            <tr key={p._id}>
              <td>{p.solved ? '✅' : ''}</td>
              <td><Link to={`/dsa/${p._id}`}>{p.title}</Link></td>
              <td>{p.topic}</td>
              <td><span className={'badge ' + p.difficulty}>{p.difficulty}</span></td>
              <td>{p.acceptance}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
