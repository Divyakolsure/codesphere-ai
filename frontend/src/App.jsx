import { useEffect, useState, createContext, useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { api } from './api.js';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import CodingIDE from './pages/CodingIDE.jsx';
import DSAProblems from './pages/DSAProblems.jsx';
import ProblemDetail from './pages/ProblemDetail.jsx';
import JobPortal from './pages/JobPortal.jsx';
import Projects from './pages/Projects.jsx';
import AIAssistant from './pages/AIAssistant.jsx';
import Leaderboard from './pages/Leaderboard.jsx';
import Profile from './pages/Profile.jsx';

const UserCtx = createContext(null);
export const useUser = () => useContext(UserCtx);

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(!!localStorage.getItem('token'));

  useEffect(() => {
    if (!localStorage.getItem('token')) return;
    api.get('/auth/me').then(setUser).catch(() => localStorage.removeItem('token')).finally(() => setLoading(false));
  }, []);

  const login = (token, u) => { localStorage.setItem('token', token); setUser(u); };
  const logout = () => { localStorage.removeItem('token'); setUser(null); };

  if (loading) return <div className="center">Loading…</div>;
  if (!user) return (
    <Routes>
      <Route path="/login" element={<Login onAuth={login} />} />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  );
  return (
    <UserCtx.Provider value={{ user, setUser, logout }}>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ide" element={<CodingIDE />} />
          <Route path="/dsa" element={<DSAProblems />} />
          <Route path="/dsa/:id" element={<ProblemDetail />} />
          <Route path="/jobs" element={<JobPortal />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/ai" element={<AIAssistant />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </UserCtx.Provider>
  );
}
