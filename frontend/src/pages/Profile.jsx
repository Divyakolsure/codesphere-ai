import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useUser } from '../App.jsx';

export default function Profile() {
  const { user, setUser } = useUser();
  const [f, setF] = useState({ name: user.name, title: user.title, about: user.about, skills: user.skills.join(', ') });
  const [s, setS] = useState(null);
  const [saved, setSaved] = useState(false);
  useEffect(() => { api.get('/stats').then(setS); }, []);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const save = async (e) => {
    e.preventDefault();
    const u = await api.put('/auth/me', { ...f, skills: f.skills.split(',').map((x) => x.trim()).filter(Boolean) });
    setUser(u); setSaved(true); setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="split">
      <div className="card center-text">
        <div className="avatar big">{user.name[0]}</div>
        <h2>{user.name}</h2><p className="muted">{user.title}</p>
        {s && <div className="grid3 mini">
          <div><b>{s.projects}</b><small>Projects</small></div>
          <div><b>{s.solved}</b><small>Problems Solved</small></div>
          <div><b>#{s.rank}</b><small>Rank</small></div>
        </div>}
      </div>
      <form className="card form" onSubmit={save}>
        <h3>About Me</h3>
        <input value={f.name} onChange={set('name')} placeholder="Name" />
        <input value={f.title} onChange={set('title')} placeholder="Title" />
        <textarea value={f.about} onChange={set('about')} placeholder="About you" />
        <input value={f.skills} onChange={set('skills')} placeholder="Skills, comma separated" />
        <button className="btn primary">{saved ? 'Saved ✓' : 'Save Profile'}</button>
      </form>
    </div>
  );
}
