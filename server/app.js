import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/auth.js';
import contentRoutes from './routes/content.js';
import leadsRoutes from './routes/leads.js';
import { ensureSeeded } from './seed.js';

const app = express();

app.use(cors());
app.use(express.json({ limit: '4mb' }));

let connectPromise = null;

export async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  if (!connectPromise) {
    const uri =
      process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/metafur_cms';
    connectPromise = mongoose
      .connect(uri)
      .then(async () => {
        await ensureSeeded();
      })
      .catch((err) => {
        connectPromise = null;
        throw err;
      });
  }
  await connectPromise;
}

// Ensure DB is connected for every API request (important for Vercel serverless)
app.use('/api', async (_req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (err) {
    res.status(500).json({ error: 'Database connection failed: ' + err.message });
  }
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, db: mongoose.connection.readyState === 1 });
});

app.use('/api/auth', authRoutes);
app.use('/api/content', contentRoutes);
app.use('/api/leads', leadsRoutes);

export default app;
