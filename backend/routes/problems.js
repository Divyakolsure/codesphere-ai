const router = require('express').Router();
const vm = require('vm');
const Problem = require('../models/Problem');
const User = require('../models/User');
const auth = require('../middleware/auth');

// NOTE: node's vm is NOT a hardened sandbox. For production run user code in
// containers / Judge0 instead (see routes/run.js).
function runTests(code, fnName, tests) {
  return tests.map((t) => {
    try {
      const ctx = vm.createContext({});
      vm.runInContext(code, ctx, { timeout: 2000 });
      const out = vm.runInContext(`JSON.stringify(${fnName}(...${JSON.stringify(t.args)}))`, ctx, { timeout: 2000 });
      return { passed: out === JSON.stringify(t.expected), got: out, expected: JSON.stringify(t.expected) };
    } catch (e) {
      return { passed: false, error: e.message };
    }
  });
}

router.get('/', auth, async (req, res) => {
  const { difficulty, q } = req.query;
  const f = {};
  if (difficulty && difficulty !== 'All') f.difficulty = difficulty;
  if (q) f.title = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
  const me = await User.findById(req.userId).select('solved');
  const list = await Problem.find(f).select('-tests').lean();
  const solved = new Set(me.solved.map(String));
  res.json(list.map((p) => ({ ...p, solved: solved.has(String(p._id)) })));
});

router.get('/:id', auth, async (req, res) => {
  const p = await Problem.findById(req.params.id).select('-tests');
  if (!p) return res.status(404).json({ message: 'Not found' });
  res.json(p);
});

router.post('/:id/submit', auth, async (req, res) => {
  const p = await Problem.findById(req.params.id);
  if (!p) return res.status(404).json({ message: 'Not found' });
  const results = runTests(req.body.code || '', p.fnName, p.tests);
  const allPassed = results.every((r) => r.passed);
  if (allPassed) await User.findByIdAndUpdate(req.userId, { $addToSet: { solved: p._id } });
  res.json({ allPassed, results });
});

module.exports = router;
