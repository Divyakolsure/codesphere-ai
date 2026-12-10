const router = require('express').Router();
const Project = require('../models/Project');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => res.json(await Project.find({ user: req.userId }).sort('-createdAt')));
router.post('/', auth, async (req, res) => {
  const { name, stack, description, repoUrl } = req.body;
  if (!name) return res.status(400).json({ message: 'Name required' });
  res.json(await Project.create({ user: req.userId, name, stack, description, repoUrl }));
});
router.delete('/:id', auth, async (req, res) => {
  await Project.deleteOne({ _id: req.params.id, user: req.userId });
  res.json({ ok: true });
});

module.exports = router;
