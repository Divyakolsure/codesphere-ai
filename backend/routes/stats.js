const router = require('express').Router();
const User = require('../models/User');
const Problem = require('../models/Problem');
const Project = require('../models/Project');
const Application = require('../models/Application');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
  const me = await User.findById(req.userId);
  const [projects, jobsApplied, all, upcoming, rankAhead] = await Promise.all([
    Project.countDocuments({ user: me._id }),
    Application.countDocuments({ user: me._id }),
    Problem.find().select('topic').lean(),
    Application.findOne({ user: me._id, interviewDate: { $gte: new Date() } }).sort('interviewDate').populate('job'),
    User.countDocuments({ $expr: { $gt: [{ $size: '$solved' }, me.solved.length] } }),
  ]);
  const solvedSet = new Set(me.solved.map(String));
  const byTopic = {};
  all.forEach((p) => {
    byTopic[p.topic] ??= { total: 0, done: 0 };
    byTopic[p.topic].total++;
    if (solvedSet.has(String(p._id))) byTopic[p.topic].done++;
  });
  const topics = Object.entries(byTopic).map(([name, v]) => ({ name, ...v, complete: v.done === v.total }));
  res.json({
    solved: me.solved.length, jobsApplied, projects,
    rank: rankAhead + 1,
    mastery: all.length ? Math.round((me.solved.length / all.length) * 100) : 0,
    topics, upcoming,
  });
});

router.get('/leaderboard', auth, async (req, res) => {
  const users = await User.find().select('name title solved').lean();
  res.json(users.map((u) => ({ name: u.name, title: u.title, solved: u.solved.length }))
    .sort((a, b) => b.solved - a.solved).slice(0, 50));
});

module.exports = router;
