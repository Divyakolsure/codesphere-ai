import { NavLink, Outlet } from 'react-router-dom';
import { useUser } from '../App.jsx';

const nav = [
  ['/', '🏠', 'Dashboard'], ['/ide', '💻', 'Coding IDE'], ['/dsa', '🧩', 'DSA Problems'],
  ['/jobs', '💼', 'Job Portal'], ['/projects', '📁', 'Projects'], ['/ai', '🤖', 'AI Assistant'],
  ['/leaderboard', '🏆', 'Leaderboard'], ['/profile', '👤', 'Profile'],
];

export default function Layout() {
  const { user, logout } = useUser();
  return (
    <div className="shell">
      <aside className="sidebar">
        <div className="brand">&lt;/&gt; CodeSphere<span>-AI</span><small>Code • Learn • Build • Grow</small></div>
        <nav>
          {nav.map(([to, icon, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => 'navlink' + (isActive ? ' active' : '')}>
              <span>{icon}</span>{label}
            </NavLink>
          ))}
        </nav>
        <div className="upgrade">👑 Upgrade to Pro<small>Unlock premium features</small></div>
      </aside>
      <div className="main">
        <header className="topbar">
          <input className="search" placeholder="Search anything... (problems, jobs, projects)" />
          <div className="user">
            <div className="avatar">{user.name[0]}</div>
            <div><b>{user.name}</b><small>{user.title}</small></div>
            <button className="btn ghost" onClick={logout}>Logout</button>
          </div>
        </header>
        <main className="content"><Outlet /></main>
      </div>
    </div>
  );
}
