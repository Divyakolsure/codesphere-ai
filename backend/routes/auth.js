const router = require('express').Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const auth = require('../middleware/auth');

const sign = (u) => jwt.sign({ id: u._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
const pub = (u) => ({ id: u._id, name: u.name, email: u.email, title: u.title, about: u.about, skills: u.skills });

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6)
    return res.status(400).json({ message: 'Name, email and a 6+ char password are required' });
  if (await User.findOne({ email: email.toLowerCase() })) return res.status(409).json({ message: 'Email already registered' });
  const u = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
  res.json({ token: sign(u), user: pub(u) });
});

router.post('/login', async (req, res) => {
  const u = await User.findOne({ email: (req.body.email || '').toLowerCase() });
  if (!u || !(await bcrypt.compare(req.body.password || '', u.password)))
    return res.status(401).json({ message: 'Invalid credentials' });
  res.json({ token: sign(u), user: pub(u) });
});

router.get('/me', auth, async (req, res) => res.json(pub(await User.findById(req.userId))));

router.put('/me', auth, async (req, res) => {
  const { name, title, about, skills } = req.body;
  const u = await User.findByIdAndUpdate(req.userId, { name, title, about, skills }, { new: true });
  res.json(pub(u));
});

module.exports = router;
