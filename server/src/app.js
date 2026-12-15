import express from 'express';
import cors from 'cors';
import { readClientOrigins } from './config/clientOrigins.js';
import pool from './config/db.js';
import assistantRoutes from './routes/assistantRoutes.js';
import productRoutes from './routes/productRoutes.js';

const app = express();

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (typeof origin !== 'string' || origin.trim() === '') {
    return next();
  }
  if (readClientOrigins().includes(origin)) {
    return next();
  }
  return res.status(403).json({
    success: false,
    message: 'Origin is not allowed',
  });
});

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || readClientOrigins().includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
  }),
);

app.use(express.json({ limit: '32kb' }));
app.use('/api', productRoutes);
app.use('/api', assistantRoutes);

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  if (error?.type === 'entity.too.large' || error?.status === 413) {
    return res.status(413).json({
      success: false,
      message: 'Request is too large',
    });
  }

  if (error instanceof SyntaxError && error.status === 400) {
    return res.status(400).json({
      success: false,
      message: 'The request could not be read.',
    });
  }

  const code = error?.code;
  console.error('Request failed:', typeof code === 'string' && /^[A-Za-z0-9_]{1,32}$/.test(code) ? code : 'unknown');
  return res.status(500).json({
    success: false,
    message: 'Unable to complete the request',
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Bodywise Lens API is running',
  });
});

app.get('/api/health/db', async (req, res) => {
  if (!process.env.DATABASE_URL) {
    console.error('Database health check failed: DATABASE_URL is not set');
    return res.status(503).json({
      success: false,
      message: 'Database connection failed',
    });
  }

  try {
    const result = await pool.query('SELECT NOW()');

    res.json({
      success: true,
      message: 'Database connection succeeded',
      serverTime: result.rows[0].now,
    });
  } catch (error) {
    console.error('Database health check failed:', error.code || 'unknown');

    res.status(503).json({
      success: false,
      message: 'Database connection failed',
    });
  }
});

export default app;
