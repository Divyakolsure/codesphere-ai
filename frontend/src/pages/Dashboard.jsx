import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useUser } from '../App.jsx';

export default function Dashboard() {
  const { user } = useUser();
  const [s, setS] = useState(null);
  useEffect(() => { api.get('/stats').then(setS); }, []);
  if (!s) return <p>Loading…</p>;

  const cards = [
    ['Total Problems', s.solved, '#2563eb', '</>'], ['Jobs Applied', s.jobsApplied, '#7c3aed', '💼'],
    ['Projects', s.projects, '#059669', '📁'], ['Rank', '#' + s.rank, '#d97706', '🏆'],
  ];
  const quick = [['/ide', '</>', 'Coding IDE'], ['/dsa', '🏆', 'DSA Practice'], ['/jobs', '💼', 'Job Portal'],
    ['/ai', '🤖', 'AI Assistant'], ['/projects', '📂', 'My Projects'], ['/leaderboard', '📊', 'Leaderboard']];
  const up = s.upcoming;

  return (
    <>
      <section className="hero card">
        <div>
          <h1>Welcome back, <span className="accent">{user.name.split(' ')[0]}!</span> 👋</h1>
          <p>Code Smarter. Learn Better. Build Bigger.</p>
          <Link to="/ai" className="btn primary">Explore AI Assistant →</Link>
        </div>
        <div className="dream">Dream Big…<br />Build Your Career<br />with CodeSphere-AI 🚀</div>
      </section>

      <section className="grid4">
        {cards.map(([t, v, c, i]) => (
          <div key={t} className="card stat" style={{ borderColor: c }}>
            <div className="icon" style={{ background: c }}>{i}</div>
            <div><small>{t}</small><h2>{v}</h2></div>
          </div>
        ))}
      </section>

      <section className="grid3">
        <div className="card">
          <h3>Your Learning Progress</h3>
          <div className="row">
            <div className="ring" style={{ '--p': s.mastery }}><b>{s.mastery}%</b></div>
            <ul className="topics">
              {s.topics.map((t) => <li key={t.name}>{t.complete ? '✅' : '⚪'} {t.name} <small>({t.done}/{t.total})</small></li>)}
            </ul>
          </div>
          <Link to="/dsa" className="btn primary">Continue Practice →</Link>
        </div>

        <div className="card">
          <h3>Upcoming Interviews</h3>
          {up ? (
            <>
              <h2>{up.job.company}</h2>
              <p>{up.job.title}</p>
              <p className="muted">📅 {new Date(up.interviewDate).toLocaleString()}</p>
              <Link to="/ai" className="btn primary">Start Preparation →</Link>
            </>
          ) : (
            <>
              <p className="muted">No interviews scheduled. Apply to jobs and set an interview date from the Job Portal.</p>
              <Link to="/jobs" className="btn primary">Browse Jobs →</Link>
            </>
          )}
        </div>

        <div className="card">
          <h3>Quick Access</h3>
          <div className="quick">
            {quick.map(([to, i, l]) => <Link key={to} to={to} className="qa"><span>{i}</span>{l}</Link>)}
          </div>
        </div>
      </section>
    </>
  );
}
