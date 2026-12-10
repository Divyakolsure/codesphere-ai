# CodeSphere-AI

Full-stack platform: **Dashboard · Coding IDE · DSA Practice · Job Portal · Projects · AI Assistant · Leaderboard · Profile**

| Layer    | Stack |
|----------|-------|
| Frontend | React 18, Vite, React Router, Monaco Editor |
| Backend  | Node.js, Express, MongoDB (Mongoose), JWT auth |
| Code run | Judge0 CE (JS, Python, Java, C++, C) |
| AI       | Anthropic Messages API (proxied via backend) |

## Prerequisites
Node 18+ and MongoDB running locally (or a MongoDB Atlas URI).

## Run the backend
```bash
cd backend
npm install
cp .env.example .env        # edit MONGO_URI, JWT_SECRET, ANTHROPIC_API_KEY
npm run seed                # sample problems, jobs, demo user
npm run dev                 # http://localhost:5000
```

## Run the frontend
```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173  (proxies /api to :5000)
```

Login with the demo account: `demo@codesphere.ai` / `demo123`

## Features / API
- `POST /api/auth/register|login`, `GET/PUT /api/auth/me`
- `GET /api/problems`, `GET /api/problems/:id`, `POST /api/problems/:id/submit` (runs hidden JS tests)
- `POST /api/run` — Coding IDE execution through Judge0
- `GET /api/jobs`, `POST /api/jobs/:id/apply`, `GET /api/jobs/applications/mine`, `PATCH /api/jobs/applications/:id`
- `GET/POST/DELETE /api/projects`
- `POST /api/ai/chat` — AI assistant
- `GET /api/stats`, `GET /api/stats/leaderboard` — dashboard data and ranking

## Notes
- Problem submissions use Node's `vm` module, which is **not a secure sandbox**. For production, run untrusted code in
  isolated containers (e.g. self-hosted Judge0) and set `JUDGE0_URL`.
- The public Judge0 instance is rate-limited; self-host for real usage.
- Add problems/jobs by editing `backend/seed.js` and re-running `npm run seed`.
- Ideas to extend: Google/GitHub login, Cloud Drive (file upload with Multer/S3), analytics charts, admin panel.
