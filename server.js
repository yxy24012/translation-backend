import express from 'express';
import cors from 'cors';

const app = express();
app.use(express.json());

// --- CORS whitelist for Railway + Vercel ---
const allowed = new Set([
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://interest-based-translation-platform.vercel.app'
]);
const corsOptions = {
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    if (origin.endsWith('.vercel.app')) return cb(null, true);
    if (allowed.has(origin)) return cb(null, true);
    return cb(new Error(`CORS blocked: ${origin}`), false);
  },
  credentials: true
};
app.use(cors(corsOptions));

// health check
app.get('/healthz', (req, res) => {
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
