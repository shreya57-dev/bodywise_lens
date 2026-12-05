import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;

const pool = new Pool({
  connectionString,
  ssl: connectionString ? { rejectUnauthorized: true } : undefined,
  connectionTimeoutMillis: 10000,
});

pool.on('error', (error) => {
  console.error('Database pool error:', error.code || 'unknown');
});

export default pool;
