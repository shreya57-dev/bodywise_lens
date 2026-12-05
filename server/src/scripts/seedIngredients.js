import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from '../config/db.js';

const seedPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../../../database/seed-products.json'
);

const SOURCE_TYPE = 'brand_product_page';

function safeMessage(error) {
  const message = String(error.message || '');
  if (/postgres(ql)?:\/\//i.test(message)) {
    return 'connection details omitted';
  }
  return message;
}

function identityKey(name) {
  return name.toLocaleLowerCase('en-US').replace(/\s+/g, ' ').trim();
}

function cleanIngredientName(raw) {
  const name = raw.trim().replace(/\s+/g, ' ');
  if (name.endsWith('.')) {
    return name.slice(0, -1).trim();
  }
  return name;
}

export function splitPublishedIngredientList(list) {
  const names = [];
  let current = '';
  let depth = 0;

  for (let index = 0; index < list.length; index += 1) {
    const character = list[index];

    if (character === '(') {
      depth += 1;
      current += character;
      continue;
    }

    if (character === ')') {
      depth = Math.max(0, depth - 1);
      current += character;
      continue;
    }

    if (character === ',' && depth === 0) {
      const previous = current.trimEnd().at(-1);
      let lookahead = index + 1;
      while (list[lookahead] === ' ') {
        lookahead += 1;
      }
      const next = list[lookahead];
      if (previous && /\d/.test(previous) && next && /\d/.test(next)) {
        current += character;
        continue;
      }

      names.push(current);
      current = '';
      continue;
    }

    current += character;
  }

  if (current.trim()) {
    names.push(current);
  }

  return names.map(cleanIngredientName).filter(Boolean);
}

function presenceNote(productName) {
  return `This source supports the presence of this ingredient in the published ingredient list for "${productName}". It is not evidence about safety, function, concentration, vegan status, or animal origin.`;
}

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error('Ingredient seed failed: DATABASE_URL is not set');
    process.exit(1);
  }

  const seed = JSON.parse(await readFile(seedPath, 'utf8'));
  const products = Array.isArray(seed.products) ? seed.products : [];
  const limitations = [];
  const parsedProducts = [];

  for (const product of products) {
    const list = product.published_ingredient_list;
    if (typeof list !== 'string' || list.trim() === '') {
      limitations.push(`${product.slug || '(missing slug)'}: no usable published ingredient list`);
      continue;
    }

    const names = splitPublishedIngredientList(list);
    if (names.length === 0) {
      limitations.push(`${product.slug}: published ingredient list did not yield any names`);
      continue;
    }

    const seen = new Set();
    const ordered = [];
    names.forEach((name, index) => {
      const key = identityKey(name);
      if (seen.has(key)) {
        limitations.push(
          `${product.slug}: repeated published name "${name}" at position ${index + 1}; kept the first position only`
        );
        return;
      }
      seen.add(key);
      ordered.push(name);
    });

    parsedProducts.push({
      slug: product.slug,
      name: product.name,
      productUrl: product.product_url,
      accessedAt: product.source_accessed_at || null,
      names: ordered,
    });
  }

  const client = await pool.connect();
  let insertedIngredients = 0;
  let reusedIngredients = 0;
  let insertedLinks = 0;
  let existingLinks = 0;
  let insertedSources = 0;
  let existingSources = 0;

  try {
    await client.query('BEGIN');

    const existingIngredients = await client.query(
      `SELECT id, inci_name
       FROM ingredients`
    );
    const ingredientsByKey = new Map(
      existingIngredients.rows.map((row) => [identityKey(row.inci_name), row])
    );

    for (const product of parsedProducts) {
      const productResult = await client.query(
        `SELECT id
         FROM products
         WHERE slug = $1`,
        [product.slug]
      );

      if (productResult.rowCount !== 1) {
        limitations.push(`${product.slug}: product row was not found; no relationships were created`);
        continue;
      }

      if (!product.productUrl || !product.name) {
        limitations.push(`${product.slug}: missing product name or official URL; no source rows were created`);
        continue;
      }

      const productId = productResult.rows[0].id;

      for (let index = 0; index < product.names.length; index += 1) {
        const publishedName = product.names[index];
        const key = identityKey(publishedName);
        let ingredient = ingredientsByKey.get(key);

        if (!ingredient) {
          const inserted = await client.query(
            `INSERT INTO ingredients (
               inci_name,
               common_name,
               function,
               plain_language_explanation,
               safety_information,
               animal_derived_status,
               verification_status
             ) VALUES ($1, NULL, NULL, NULL, NULL, 'unknown', 'unverified')
             RETURNING id, inci_name`,
            [publishedName]
          );
          ingredient = inserted.rows[0];
          ingredientsByKey.set(key, ingredient);
          insertedIngredients += 1;
        } else {
          reusedIngredients += 1;
        }

        const link = await client.query(
          `INSERT INTO product_ingredients (
             product_id,
             ingredient_id,
             display_order,
             ingredient_notes
           ) VALUES ($1, $2, $3, NULL)
           ON CONFLICT (product_id, ingredient_id) DO NOTHING`,
          [productId, ingredient.id, index + 1]
        );
        if (link.rowCount === 1) {
          insertedLinks += 1;
        } else {
          existingLinks += 1;
        }

        const source = await client.query(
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
            ingredient.id,
            product.name,
            product.productUrl,
            SOURCE_TYPE,
            product.accessedAt,
            presenceNote(product.name),
          ]
        );
        if (source.rowCount === 1) {
          insertedSources += 1;
        } else {
          existingSources += 1;
        }
      }
    }

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('Ingredient seed failed:', error.code || 'unknown');
    console.error(safeMessage(error));
    process.exitCode = 1;
  } finally {
    client.release();
    await pool.end();
  }

  if (process.exitCode) {
    return;
  }

  console.log(`New ingredient rows: ${insertedIngredients}`);
  console.log(`Reused ingredient matches: ${reusedIngredients}`);
  console.log(`New product-ingredient links: ${insertedLinks}`);
  console.log(`Existing product-ingredient links left unchanged: ${existingLinks}`);
  console.log(`New source rows: ${insertedSources}`);
  console.log(`Existing source rows left unchanged: ${existingSources}`);
  for (const product of parsedProducts) {
    console.log(`${product.slug}: ${product.names.length} published names`);
  }
  if (limitations.length === 0) {
    console.log('Limitations: none');
  } else {
    console.log('Limitations:');
    for (const limitation of limitations) {
      console.log(`- ${limitation}`);
    }
  }
}

const isDirectRun = process.argv[1]
  && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isDirectRun) {
  await main();
}
