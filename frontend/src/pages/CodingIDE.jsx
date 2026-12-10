import { useState } from 'react';
import Editor from '@monaco-editor/react';
import { api } from '../api.js';

const STARTERS = {
  javascript: 'console.log("Hello, CodeSphere!");\n',
  python: 'print("Hello, CodeSphere!")\n',
  java: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, CodeSphere!");\n  }\n}\n',
  cpp: '#include <iostream>\nint main() {\n  std::cout << "Hello, CodeSphere!\\n";\n  return 0;\n}\n',
  c: '#include <stdio.h>\nint main() {\n  printf("Hello, CodeSphere!\\n");\n  return 0;\n}\n',
};

export default function CodingIDE() {
  const [lang, setLang] = useState('javascript');
  const [code, setCode] = useState(STARTERS.javascript);
  const [stdin, setStdin] = useState('');
  const [out, setOut] = useState(null);
  const [busy, setBusy] = useState(false);

  const changeLang = (l) => { setLang(l); setCode(STARTERS[l]); setOut(null); };
  const run = async () => {
    setBusy(true); setOut(null);
    try { setOut(await api.post('/run', { language: lang, code, stdin })); }
    catch (e) { setOut({ stderr: e.message }); }
    setBusy(false);
  };

  return (
    <div className="card ide">
      <div className="toolbar">
        <h3>Coding IDE</h3>
        <select value={lang} onChange={(e) => changeLang(e.target.value)}>
          {Object.keys(STARTERS).map((l) => <option key={l}>{l}</option>)}
        </select>
        <button className="btn primary" onClick={run} disabled={busy}>{busy ? 'Running…' : '▶ Run'}</button>
      </div>
      <div className="ide-body">
        <Editor height="60vh" theme="vs-dark" language={lang === 'cpp' ? 'cpp' : lang} value={code}
          onChange={(v) => setCode(v || '')} options={{ fontSize: 14, minimap: { enabled: false } }} />
        <div className="ide-side">
          <label>Input (stdin)</label>
          <textarea value={stdin} onChange={(e) => setStdin(e.target.value)} rows={4} />
          <label>Output</label>
          <pre className="output">
            {out ? <>
              {out.status && <div className={out.status === 'Accepted' ? 'ok' : 'error'}>{out.status}{out.time && ` • ${out.time}s`}</div>}
              {out.stdout}{out.stderr && <span className="error">{out.stderr}</span>}
            </> : 'Run your code to see output…'}
          </pre>
        </div>
      </div>
    </div>
  );
}
