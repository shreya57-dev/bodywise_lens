import express from 'express';
import cors from 'cors';
import pool from './config/db.js';
import assistantRoutes from './routes/assistantRoutes.js';
import productRoutes from './routes/productRoutes.js';

const app = express();

app.use(
  cors({
    origin: 'http://localhost:5173',
  })
);

app.use(express.json());
app.use('/api', productRoutes);
app.use('/api', assistantRoutes);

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
