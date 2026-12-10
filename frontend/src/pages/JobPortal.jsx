import { useEffect, useState } from 'react';
import { api } from '../api.js';

export default function JobPortal() {
  const [jobs, setJobs] = useState([]);
  const [apps, setApps] = useState([]);
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(null);

  const load = () => {
    api.get('/jobs?q=' + encodeURIComponent(q)).then((d) => { setJobs(d); setSel((s) => d.find((j) => j._id === s?._id) || d[0] || null); });
    api.get('/jobs/applications/mine').then(setApps);
  };
  useEffect(() => { const t = setTimeout(load, 200); return () => clearTimeout(t); }, [q]);

  const apply = async (id) => { try { await api.post(`/jobs/${id}/apply`); load(); } catch (e) { alert(e.message); } };
  const schedule = async (a) => {
    const d = prompt('Interview date/time (e.g. 2026-12-20 14:00):');
    if (!d || isNaN(new Date(d))) return;
    await api.patch(`/jobs/applications/${a._id}`, { status: 'Interview', interviewDate: new Date(d) });
    load();
  };

  return (
    <>
      <div className="split">
        <div className="card">
          <input className="search" placeholder="Search jobs…" value={q} onChange={(e) => setQ(e.target.value)} />
          {jobs.map((j) => (
            <div key={j._id} className={'job' + (sel?._id === j._id ? ' on' : '')} onClick={() => setSel(j)}>
              <div><b>{j.company}</b><br />{j.title}<br /><small className="muted">📍 {j.location}</small></div>
              <button className="btn primary" disabled={j.applied} onClick={(e) => { e.stopPropagation(); apply(j._id); }}>
                {j.applied ? 'Applied' : 'Apply Now'}
              </button>
            </div>
          ))}
        </div>
        {sel && (
          <div className="card">
            <h2>{sel.company}</h2><h3>{sel.title}</h3>
            <p className="muted">📍 {sel.location} • {sel.type} • {sel.experience}</p>
            <h4>Job Description</h4><p>{sel.description}</p>
            <div>{sel.skills.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            <br /><button className="btn primary" disabled={sel.applied} onClick={() => apply(sel._id)}>{sel.applied ? 'Applied' : 'Apply Now'}</button>
          </div>
        )}
      </div>
      <div className="card">
        <h3>My Applications</h3>
        {apps.length === 0 && <p className="muted">No applications yet.</p>}
        {apps.map((a) => (
          <div key={a._id} className="job">
            <div><b>{a.job?.company}</b> — {a.job?.title}<br />
              <small className="muted">{a.status}{a.interviewDate && ` • ${new Date(a.interviewDate).toLocaleString()}`}</small></div>
            <button className="btn ghost" onClick={() => schedule(a)}>Set interview</button>
          </div>
        ))}
      </div>
    </>
  );
}
