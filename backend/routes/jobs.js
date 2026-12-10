const router = require('express').Router();
const Job = require('../models/Job');
const Application = require('../models/Application');
const auth = require('../middleware/auth');

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

router.get('/', auth, async (req, res) => {
  const { q, location } = req.query;
  const f = {};
  if (q) f.$or = [{ title: new RegExp(esc(q), 'i') }, { company: new RegExp(esc(q), 'i') }];
  if (location && location !== 'All Locations') f.location = new RegExp(esc(location), 'i');
  const jobs = await Job.find(f).sort('-createdAt').lean();
  const apps = await Application.find({ user: req.userId }).select('job');
  const applied = new Set(apps.map((a) => String(a.job)));
  res.json(jobs.map((j) => ({ ...j, applied: applied.has(String(j._id)) })));
});

router.get('/applications/mine', auth, async (req, res) =>
  res.json(await Application.find({ user: req.userId }).populate('job').sort('-createdAt')));

router.patch('/applications/:id', auth, async (req, res) => {
  const { status, interviewDate } = req.body;
  res.json(await Application.findOneAndUpdate({ _id: req.params.id, user: req.userId }, { status, interviewDate }, { new: true }));
});

router.post('/:id/apply', auth, async (req, res) => {
  try {
    if (await Application.findOne({ user: req.userId, job: req.params.id }))
      return res.status(409).json({ message: 'Already applied' });
    res.json(await Application.create({ user: req.userId, job: req.params.id }));
  } catch (e) { res.status(400).json({ message: e.message }); }
});

module.exports = router;
