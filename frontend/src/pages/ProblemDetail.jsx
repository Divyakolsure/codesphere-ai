import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Editor from '@monaco-editor/react';
import { api } from '../api.js';

export default function ProblemDetail() {
  const { id } = useParams();
  const [p, setP] = useState(null);
  const [code, setCode] = useState('');
  const [res, setRes] = useState(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { api.get('/problems/' + id).then((d) => { setP(d); setCode(d.starterCode); }); }, [id]);

  const submit = async () => {
    setBusy(true);
    try { setRes(await api.post(`/problems/${id}/submit`, { code })); }
    catch (e) { setRes({ error: e.message }); }
    setBusy(false);
  };
  if (!p) return <p>Loading…</p>;

  return (
    <div className="split">
      <div className="card">
        <h2>{p.title} <span className={'badge ' + p.difficulty}>{p.difficulty}</span></h2>
        <p>{p.description}</p>
        <h4>Example</h4>
        <pre className="output">{p.example}</pre>
        <p className="muted">Submissions run in JavaScript against hidden test cases.</p>
      </div>
      <div className="card">
        <div className="toolbar"><h3>Solution (JavaScript)</h3>
          <button className="btn primary" onClick={submit} disabled={busy}>{busy ? 'Judging…' : 'Submit'}</button></div>
        <Editor height="40vh" theme="vs-dark" language="javascript" value={code} onChange={(v) => setCode(v || '')}
          options={{ fontSize: 14, minimap: { enabled: false } }} />
        {res && (
          <div className="output">
            {res.error && <div className="error">{res.error}</div>}
            {res.results && <>
              <b className={res.allPassed ? 'ok' : 'error'}>{res.allPassed ? '✔ All tests passed — solved!' : '✘ Some tests failed'}</b>
              {res.results.map((r, i) => (
                <div key={i} className={r.passed ? 'ok' : 'error'}>
                  Test {i + 1}: {r.passed ? 'passed' : r.error ? 'error: ' + r.error : `expected ${r.expected}, got ${r.got}`}
                </div>
              ))}
            </>}
          </div>
        )}
      </div>
    </div>
  );
}
