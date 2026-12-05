import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from '../config/db.js';

const researchPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../database/ingredient-research-batch-1.json'
);

const TARGETS = [
  'Salicylic Acid',
  'Lactic Acid',
  'Glycerin',
  'Propylene Glycol',
  'Perfume',
];

function safeMessage(error) {
  const message = String(error.message || '');
  if (/postgres(ql)?:\/\//i.test(message)) {
    return 'connection details omitted';
  }
  return message;
}

if (!process.env.DATABASE_URL) {
  console.error('Ingredient research failed: DATABASE_URL is not set');
  process.exit(1);
}

const research = JSON.parse(await readFile(researchPath, 'utf8'));
const names = research.ingredients.map((item) => item.inci_name);

if (names.length !== TARGETS.length || names.some((name) => !TARGETS.includes(name))) {
  console.error('Ingredient research failed: file must contain only the five named ingredients');
  process.exit(1);
}

const client = await pool.connect();
let updated = 0;
let newSources = 0;
let existingSources = 0;

try {
  await client.query('BEGIN');

  for (const item of research.ingredients) {
    const result = await client.query(
      `UPDATE ingredients
       SET common_name = $2,
           function = $3,
           plain_language_explanation = $4,
           safety_information = $5,
           verification_status = $6
       WHERE inci_name = $1
         AND animal_derived_status = 'unknown'
       RETURNING id`,
      [
        item.inci_name,
        item.common_name,
        item.function,
        item.plain_language_explanation,
        item.safety_information,
        item.verification_status,
      ]
    );

    if (result.rowCount !== 1) {
      throw new Error(`Expected one row for ${item.inci_name}`);
    }

    updated += 1;
    const ingredientId = result.rows[0].id;

    for (const source of item.sources) {
      const inserted = await client.query(
        `INSERT INTO ingredient_sources (
           ingredient_id,
           source_title,
           source_url,
           source_type,
           accessed_at,
           notes
         )
         SELECT $1::uuid, $2, $3, $4::varchar, $5::timestamptz, $6
         WHERE NOT EXISTS (
           SELECT 1
           FROM ingredient_sources
           WHERE ingredient_id = $1::uuid
             AND source_url = $3
             AND source_type = $4::varchar
         )`,
        [
          ingredientId,
          source.source_title,
          source.source_url,
          source.source_type,
          research.accessed_at,
          source.notes,
        ]
      );

      if (inserted.rowCount === 1) {
        newSources += 1;
      } else {
        existingSources += 1;
      }
    }
  }

  const check = await client.query(
    `SELECT
       (SELECT COUNT(*)::int FROM ingredients WHERE function IS NOT NULL) AS researched_rows,
       (SELECT COUNT(*)::int FROM ingredients WHERE animal_derived_status <> 'unknown') AS known_animal_rows,
       (SELECT COUNT(*)::int FROM product_ingredients) AS product_links,
       (SELECT COUNT(*)::int FROM ingredient_sources WHERE source_type = 'brand_product_page') AS brand_sources,
       (SELECT COUNT(*)::int FROM products) AS products
    `
  );

  await client.query('COMMIT');
  console.log(`Updated ingredient rows: ${updated}`);
  console.log(`New research sources: ${newSources}`);
  console.log(`Existing research sources left unchanged: ${existingSources}`);
  console.log(JSON.stringify(check.rows[0]));
} catch (error) {
  await client.query('ROLLBACK');
  console.error('Ingredient research failed:', error.code || 'unknown');
  console.error(safeMessage(error));
  process.exitCode = 1;
} finally {
  client.release();
  await pool.end();
}
