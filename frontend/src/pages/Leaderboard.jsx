import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function Leaderboard() {
  const [rows, setRows] = useState([]);
  useEffect(() => { api.get('/stats/leaderboard').then(setRows); }, []);
  return (
    <div className="card">
      <h3>🏆 Leaderboard</h3>
      <table>
        <thead><tr><th>#</th><th>Name</th><th>Title</th><th>Solved</th></tr></thead>
        <tbody>{rows.map((r, i) => <tr key={i}><td>{i + 1}</td><td>{r.name}</td><td>{r.title}</td><td>{r.solved}</td></tr>)}</tbody>
      </table>
    </div>
  );
}
