// Coding IDE: executes code via Judge0 (public CE instance or self-hosted).
const router = require('express').Router();
const auth = require('../middleware/auth');

const LANG = { javascript: 63, python: 71, java: 62, cpp: 54, c: 50 };

router.post('/', auth, async (req, res) => {
  const { language, code, stdin } = req.body;
  if (!LANG[language]) return res.status(400).json({ message: 'Unsupported language' });
  try {
    const base = process.env.JUDGE0_URL || 'https://ce.judge0.com';
    const r = await fetch(`${base}/submissions?base64_encoded=false&wait=true`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ source_code: code, language_id: LANG[language], stdin: stdin || '' }),
    });
    const d = await r.json();
    res.json({
      stdout: d.stdout || '',
      stderr: d.stderr || d.compile_output || d.message || '',
      status: d.status?.description,
      time: d.time,
    });
  } catch (e) {
    res.status(502).json({ message: 'Execution service unavailable: ' + e.message });
  }
});

module.exports = router;
