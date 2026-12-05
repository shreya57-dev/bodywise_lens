import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from '../config/db.js';

const schemaPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../database/schema.sql'
);

function safeMessage(error) {
  const message = String(error.message || '');
  if (/postgres(ql)?:\/\//i.test(message)) {
    return 'connection details omitted';
  }
  return message;
}

if (!process.env.DATABASE_URL) {
  console.error('Schema setup failed: DATABASE_URL is not set');
  process.exit(1);
}

const sql = await readFile(schemaPath, 'utf8');
const client = await pool.connect();

try {
  await client.query(sql);

  const tables = await client.query(
    `SELECT table_name
     FROM information_schema.tables
     WHERE table_schema = 'public'
       AND table_name IN (
         'products',
         'ingredients',
         'product_ingredients',
         'ingredient_sources'
       )
     ORDER BY table_name`
  );

  const checks = await client.query(
    `SELECT con.conname
     FROM pg_constraint con
     JOIN pg_class rel ON rel.oid = con.conrelid
     JOIN pg_namespace nsp ON nsp.oid = rel.relnamespace
     WHERE nsp.nspname = 'public'
       AND rel.relname = 'ingredients'
       AND con.contype = 'c'
     ORDER BY con.conname`
  );

  console.log('Schema applied:', schemaPath);
  console.log(
    'Tables:',
    tables.rows.map((row) => row.table_name).join(', ')
  );
  console.log(
    'Ingredient checks:',
    checks.rows.map((row) => row.conname).join(', ')
  );
} catch (error) {
  console.error('Schema setup failed:', error.code || 'unknown');
  console.error(safeMessage(error));
  process.exitCode = 1;
} finally {
  client.release();
  await pool.end();
}
