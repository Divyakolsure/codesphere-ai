// AI Assistant: proxies chat to the Anthropic Messages API (key stays server-side).
const router = require('express').Router();
const auth = require('../middleware/auth');

const SYSTEM = `You are CodeSphere AI, a friendly coding mentor inside a platform for DSA practice,
a coding IDE and a job portal. Explain code clearly, help debug, teach DSA strategy,
and give interview tips. Keep answers concise; use markdown code blocks.`;

router.post('/chat', auth, async (req, res) => {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) return res.status(500).json({ message: 'ANTHROPIC_API_KEY is not set on the server' });
  const messages = (req.body.messages || []).slice(-20).map((m) => ({
    role: m.role === 'assistant' ? 'assistant' : 'user',
    content: String(m.content).slice(0, 8000),
  }));
  try {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01' },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-4-6',
        max_tokens: 1000, system: SYSTEM, messages,
      }),
    });
    const d = await r.json();
    if (!r.ok) return res.status(r.status).json({ message: d.error?.message || 'AI error' });
    res.json({ reply: d.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n') });
  } catch (e) {
    res.status(502).json({ message: e.message });
  }
});

module.exports = router;
