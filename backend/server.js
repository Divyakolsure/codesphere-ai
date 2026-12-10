require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }));
app.use(express.json({ limit: '1mb' }));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/problems', require('./routes/problems'));
app.use('/api/jobs', require('./routes/jobs'));
app.use('/api/projects', require('./routes/projects'));
app.use('/api/run', require('./routes/run'));
app.use('/api/ai', require('./routes/ai'));
app.use('/api/stats', require('./routes/stats'));
app.get('/api/health', (_, res) => res.json({ ok: true }));

app.use((err, req, res, next) => { console.error(err); res.status(500).json({ message: 'Server error' }); });

connectDB().then(() => {
  app.listen(process.env.PORT || 5000, () => console.log(`API on :${process.env.PORT || 5000}`));
}).catch((e) => { console.error('DB connection failed:', e.message); process.exit(1); });
