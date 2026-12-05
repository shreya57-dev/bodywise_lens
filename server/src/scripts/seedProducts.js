import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from '../config/db.js';

const seedPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../database/seed-products.json'
);

function safeMessage(error) {
  const message = String(error.message || '');
  if (/postgres(ql)?:\/\//i.test(message)) {
    return 'connection details omitted';
  }
  return message;
}

if (!process.env.DATABASE_URL) {
  console.error('Product seed failed: DATABASE_URL is not set');
  process.exit(1);
}

const seed = JSON.parse(await readFile(seedPath, 'utf8'));
const products = seed.products;

if (!Array.isArray(products) || products.length !== 6) {
  console.error('Product seed failed: expected 6 products');
  process.exit(1);
}

const slugs = products.map((product) => product.slug);
if (new Set(slugs).size !== slugs.length) {
  console.error('Product seed failed: duplicate slugs in seed file');
  process.exit(1);
}

const client = await pool.connect();

try {
  await client.query('BEGIN');

  for (const product of products) {
    await client.query(
      `INSERT INTO products (
         name,
         slug,
         category,
         description,
         intended_benefits,
         usage_instructions,
         precautions,
         product_url,
         image_url
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       ON CONFLICT (slug) DO UPDATE SET
         name = EXCLUDED.name,
         category = EXCLUDED.category,
         description = EXCLUDED.description,
         intended_benefits = EXCLUDED.intended_benefits,
         usage_instructions = EXCLUDED.usage_instructions,
         precautions = EXCLUDED.precautions,
         product_url = EXCLUDED.product_url,
         image_url = EXCLUDED.image_url,
         updated_at = CURRENT_TIMESTAMP`,
      [
        product.name,
        product.slug,
        product.category,
        product.description,
        product.intended_benefits,
        product.usage_instructions,
        product.precautions,
        product.product_url,
        product.image_url,
      ]
    );
  }

  await client.query('COMMIT');
  console.log('Upserted products:', slugs.join(', '));
} catch (error) {
  await client.query('ROLLBACK');
  console.error('Product seed failed:', error.code || 'unknown');
  console.error(safeMessage(error));
  process.exitCode = 1;
} finally {
  client.release();
  await pool.end();
}
