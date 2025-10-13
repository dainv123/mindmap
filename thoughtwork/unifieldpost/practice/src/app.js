import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

import authRouter from './routes/auth.js';
import invoicesRouter from './routes/invoices.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Basic security
app.use(helmet());
app.disable('x-powered-by');

// Logging
app.use(morgan('dev'));

// JSON parsing
app.use(express.json({ limit: '1mb' }));

// CORS
app.use(cors({
  origin: process.env.CORS_ORIGIN?.split(',') || '*',
  credentials: true
}));

// Rate limiting
const windowMs = Number(process.env.RATE_LIMIT_WINDOW_MS || 60000);
const maxReq = Number(process.env.RATE_LIMIT_MAX || 100);
app.use(rateLimit({ windowMs, max: maxReq, legacyHeaders: false, standardHeaders: true }));

// Health
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Routes
app.use('/auth', authRouter);
app.use('/invoices', invoicesRouter);

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// Error handler
app.use((err, req, res, next) => {
  // Avoid leaking internals in production
  const status = err.status || 500;
  const payload = {
    error: err.publicMessage || 'Internal Server Error'
  };
  if (process.env.NODE_ENV !== 'production') {
    payload.details = err.message;
  }
  res.status(status).json(payload);
});

app.listen(PORT, () => {
  console.log(`[api] listening on :${PORT}`);
});

