import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from '../config/db.js';

const databaseDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../database'
);

const TARGETS = [
  'Diaminopyrim-idine Oxide (Aminexil )',
  'Erythritol',
  'Silica',
  'Rosmarinus Officinalis (Rosemary) Leaf Extract',
  'Aqua (and) Sodium Benzoate (and) Potassium Sorbate',
  'Glycolic Acid',
  'Citric Acid',
  'Sodium Citrate',
  'Kojic Acid',
  'Sodium Lauroyl Sarcosinate',
  'PEG-40 Hydrogenated Castor Oil',
  'Acrylates/C10-30 Alkyl Acrylate Crosspolymer',
  'Aloe Barbadensis (Aloevera) Leaf Extract',
  'Sodium EDTA',
  'Brilliant Blue FCF C.I. No. 42090',
  'Phenoxyethanol & Ethylhexylglycerin',
  'IFRA Certified Fragrance',
  '1,2- Propandiol',
  'Acacia Senegal Gum (and) Xanthan Gum',
  'Butylene Glycol (and) Aqua (and) PPG-26-Buteth-26 (and) PEG-40 Hydrogenated Castor Oil (and) Apigenin (and) Oleanolic Acid (and) Biotinoyl Tripeptide-1 (Procapil)',
];

const PRIOR_FILES = [
  'ingredient-research-batch-1.json',
  'ingredient-research-batch-2.json',
  'ingredient-research-batch-3.json',
];

function safeMessage(error) {
  const message = String(error.message || '');
  if (/postgres(ql)?:\/\//i.test(message)) {
    return 'connection details omitted';
  }
  return message;
}

function sameIdentity(left, right) {
  if (left.length !== right.length) {
    return false;
  }
  return left.every((row, index) => row.id === right[index].id && row.inci_name === right[index].inci_name);
}

if (!process.env.DATABASE_URL) {
  console.error('Ingredient research failed: DATABASE_URL is not set');
  process.exit(1);
}

const research = JSON.parse(await readFile(path.join(databaseDir, 'ingredient-research-batch-4.json'), 'utf8'));
const priorBatches = await Promise.all(PRIOR_FILES.map(async (fileName) => (
  JSON.parse(await readFile(path.join(databaseDir, fileName), 'utf8'))
)));
const priorNames = priorBatches.flatMap((batch) => batch.ingredients.map((item) => item.inci_name));
const names = research.ingredients.map((item) => item.inci_name);

if (names.length !== TARGETS.length || names.some((name, index) => name !== TARGETS[index])) {
  console.error('Ingredient research failed: file must contain only the twenty named ingredients in the expected order');
  process.exit(1);
}

if (names.some((name) => priorNames.includes(name))) {
  console.error('Ingredient research failed: a selected ingredient was already in an earlier research file');
  process.exit(1);
}

const client = await pool.connect();
let updated = 0;
let newSources = 0;
let existingSources = 0;

try {
  await client.query('BEGIN');

  const before = await client.query(
    'SELECT id, inci_name FROM ingredients ORDER BY id'
  );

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

  for (const batch of priorBatches) {
    for (const item of batch.ingredients) {
      const current = await client.query(
        `SELECT common_name, function, plain_language_explanation, safety_information,
                verification_status, animal_derived_status
         FROM ingredients
         WHERE inci_name = $1`,
        [item.inci_name]
      );
      if (current.rowCount !== 1) {
        throw new Error(`Earlier research row missing: ${item.inci_name}`);
      }
      const row = current.rows[0];
      const unchanged = row.common_name === item.common_name
        && row.function === item.function
        && row.plain_language_explanation === item.plain_language_explanation
        && row.safety_information === item.safety_information
        && row.verification_status === item.verification_status
        && row.animal_derived_status === 'unknown';
      if (!unchanged) {
        throw new Error(`Earlier research row changed: ${item.inci_name}`);
      }
    }
  }

  const after = await client.query(
    'SELECT id, inci_name FROM ingredients ORDER BY id'
  );
  if (!sameIdentity(before.rows, after.rows)) {
    throw new Error('Ingredient ids or names changed');
  }

  const check = await client.query(
    `SELECT
       (SELECT COUNT(*)::int FROM ingredients WHERE inci_name = ANY($1::text[]) AND verification_status = 'partially_verified') AS batch4_rows,
       (SELECT COUNT(*)::int FROM ingredients WHERE inci_name = ANY($2::text[]) AND verification_status = 'partially_verified') AS earlier_rows,
       (SELECT COUNT(*)::int FROM ingredients WHERE function IS NOT NULL AND NOT (inci_name = ANY($1::text[]) OR inci_name = ANY($2::text[]))) AS other_researched,
       (SELECT COUNT(*)::int FROM ingredients WHERE animal_derived_status <> 'unknown') AS known_animal_rows,
       (SELECT COUNT(*)::int FROM ingredients) AS ingredients,
       (SELECT COUNT(*)::int FROM product_ingredients) AS product_links,
       (SELECT COUNT(*)::int FROM ingredient_sources WHERE source_type = 'brand_product_page') AS brand_sources,
       (SELECT COUNT(*)::int FROM products) AS products
    `,
    [TARGETS, priorNames]
  );

  if (check.rows[0].batch4_rows !== TARGETS.length
    || check.rows[0].earlier_rows !== priorNames.length
    || check.rows[0].other_researched !== 0) {
    throw new Error('Research update touched an unexpected ingredient row');
  }

  await client.query('COMMIT');
  console.log(`Updated ingredient rows: ${updated}`);
  console.log(`New research sources: ${newSources}`);
  console.log(`Existing research sources left unchanged: ${existingSources}`);
  console.log(JSON.stringify({
    ...check.rows[0],
    ids_unchanged: true,
    earlier_text_unchanged: true,
  }));
} catch (error) {
  await client.query('ROLLBACK');
  console.error('Ingredient research failed:', error.code || 'unknown');
  console.error(safeMessage(error));
  process.exitCode = 1;
} finally {
  client.release();
  await pool.end();
}
