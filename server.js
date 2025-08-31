import express from 'express';
import cors from 'cors';
import pg from 'pg';

const app = express();
app.use(express.json());

// CORS：允许 localhost 和 *.vercel.app
const allowed = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://interest-based-translation-platform.vercel.app'
]);
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (origin.endsWith('.vercel.app')) return cb(null, true);
    if (allowed.has(origin)) return cb(null, true);
    return cb(new Error(`CORS blocked: ${origin}`), false);
  },
  credentials: true
}));

// 可选：连接 Supabase（DATABASE_URL 放在 Railway Variables）
const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
  ssl: { rejectUnauthorized: false } // 某些环境需要
});

// 健康检查
app.get('/healthz', async (req, res) => {
  res.json({ ok: true });
});

// 简单 API
app.get('/api/ping', (req, res) => {
  res.json({ pong: true, at: new Date().toISOString() });
});

// 测数据库连通（需要先在 Railway 里设置好 DATABASE_URL）
app.get('/api/db-version', async (req, res) => {
  try {
    const { rows } = await pool.query('select version() as v');
    res.json({ ok: true, version: rows[0].v });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
