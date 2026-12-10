import { useEffect, useRef, useState } from 'react';
import { api } from '../api.js';
import { useUser } from '../App.jsx';

const SUGGEST = ['Explain this code', 'Debug my code', 'DSA strategy', 'Interview tips'];

export default function AIAssistant() {
  const { user } = useUser();
  const [msgs, setMsgs] = useState([{ role: 'assistant', content: `Hello ${user.name.split(' ')[0]}! 👋 How can I help you today?` }]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const end = useRef();
  useEffect(() => end.current?.scrollIntoView({ behavior: 'smooth' }), [msgs]);

  const send = async (text) => {
    const t = (text ?? input).trim();
    if (!t || busy) return;
    const next = [...msgs, { role: 'user', content: t }];
    setMsgs(next); setInput(''); setBusy(true);
    try {
      const { reply } = await api.post('/ai/chat', { messages: next.slice(1) });
      setMsgs([...next, { role: 'assistant', content: reply }]);
    } catch (e) { setMsgs([...next, { role: 'assistant', content: '⚠️ ' + e.message }]); }
    setBusy(false);
  };

  return (
    <div className="card chat">
      <h3>AI Assistant</h3>
      <div className="msgs">
        {msgs.map((m, i) => <div key={i} className={'msg ' + m.role}>{m.content}</div>)}
        {busy && <div className="msg assistant">Thinking…</div>}
        <div ref={end} />
      </div>
      <div className="toolbar">{SUGGEST.map((s) => <button key={s} className="chip" onClick={() => send(s)}>{s}</button>)}</div>
      <div className="toolbar">
        <input placeholder="Ask anything…" value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()} />
        <button className="btn primary" onClick={() => send()}>➤</button>
      </div>
    </div>
  );
}
