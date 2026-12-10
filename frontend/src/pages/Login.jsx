import { useState } from 'react';
import { api } from '../api.js';

export default function Login({ onAuth }) {
  const [mode, setMode] = useState('login');
  const [f, setF] = useState({ name: '', email: 'demo@codesphere.ai', password: 'demo123' });
  const [err, setErr] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault(); setErr('');
    try {
      const d = await api.post(`/auth/${mode}`, f);
      onAuth(d.token, d.user);
    } catch (e2) { setErr(e2.message); }
  };
  return (
    <div className="center">
      <form className="card auth" onSubmit={submit}>
        <h2>&lt;/&gt; CodeSphere<span className="accent">-AI</span></h2>
        <p className="muted">{mode === 'login' ? 'Welcome back!' : 'Create your account'}</p>
        {mode === 'register' && <input placeholder="Full name" value={f.name} onChange={set('name')} required />}
        <input type="email" placeholder="Email" value={f.email} onChange={set('email')} required />
        <input type="password" placeholder="Password" value={f.password} onChange={set('password')} required />
        {err && <div className="error">{err}</div>}
        <button className="btn primary">{mode === 'login' ? 'Login' : 'Sign up'}</button>
        <a className="muted link" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? "No account? Sign up" : 'Have an account? Login'}
        </a>
      </form>
    </div>
  );
}
