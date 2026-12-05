import { Router } from 'express';
import pool from '../config/db.js';

const router = Router();

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_SLUG_LENGTH = 120;
const MAX_CATEGORY_LENGTH = 100;
const MAX_SEARCH_LENGTH = 200;

const productColumns = `
  id,
  name,
  slug,
  category,
  description,
  intended_benefits,
  usage_instructions,
  precautions,
  product_url,
  image_url,
  created_at,
  updated_at
`;

function sendDatabaseError(res, error, logLabel) {
  console.error(`${logLabel}:`, error.code || 'unknown');
  res.status(500).json({
    success: false,
    message: 'Unable to complete the request',
  });
}

function readOptionalText(value, label, maxLength) {
  if (value === undefined) {
    return { ok: true, value: null };
  }

  if (typeof value !== 'string') {
    return { ok: false, message: `${label} must be a single text value` };
  }

  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return { ok: true, value: null };
  }

  if (trimmed.length > maxLength) {
    return { ok: false, message: `${label} must be ${maxLength} characters or fewer` };
  }

  return { ok: true, value: trimmed };
}

function readSlug(value) {
  if (typeof value !== 'string') {
    return { ok: false, message: 'Invalid product slug' };
  }

  const slug = value.trim();
  if (slug.length === 0 || slug.length > MAX_SLUG_LENGTH || !SLUG_PATTERN.test(slug)) {
    return { ok: false, message: 'Invalid product slug' };
  }

  return { ok: true, value: slug };
}

function toContainsPattern(term) {
  return `%${term.replace(/[\\%_]/g, (character) => `\\${character}`)}%`;
}

router.get('/products', async (req, res) => {
  const category = readOptionalText(req.query.category, 'category', MAX_CATEGORY_LENGTH);
  if (!category.ok) {
    return res.status(400).json({ success: false, message: category.message });
  }

  const search = readOptionalText(req.query.search, 'search', MAX_SEARCH_LENGTH);
  if (!search.ok) {
    return res.status(400).json({ success: false, message: search.message });
  }

  try {
    const result = await pool.query(
      `SELECT ${productColumns}
       FROM products
       WHERE ($1::text IS NULL OR LOWER(category) = LOWER($1))
         AND (
           $2::text IS NULL
           OR name ILIKE $2 ESCAPE '\\'
           OR description ILIKE $2 ESCAPE '\\'
         )
       ORDER BY name ASC`,
      [category.value, search.value ? toContainsPattern(search.value) : null]
    );

    res.json({
      success: true,
      count: result.rowCount,
      data: result.rows,
    });
  } catch (error) {
    sendDatabaseError(res, error, 'Product list failed');
  }
});

router.get('/products/:slug/ingredients', async (req, res) => {
  const slug = readSlug(req.params.slug);
  if (!slug.ok) {
    return res.status(400).json({ success: false, message: slug.message });
  }

  try {
    const product = await pool.query(
      'SELECT id, slug, product_url FROM products WHERE slug = $1',
      [slug.value]
    );

    if (product.rowCount !== 1) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    const result = await pool.query(
      `SELECT
         i.id,
         i.inci_name,
         i.common_name,
         i.function,
         i.plain_language_explanation,
         i.safety_information,
         i.animal_derived_status,
         i.verification_status,
         pi.display_order,
         s.id AS source_id,
         s.source_title,
         s.source_url,
         s.source_type,
         s.accessed_at,
         s.notes
       FROM product_ingredients pi
       JOIN ingredients i ON i.id = pi.ingredient_id
       LEFT JOIN ingredient_sources s
         ON s.ingredient_id = i.id
        AND (
          s.source_url = $2
          OR s.source_type IS DISTINCT FROM 'brand_product_page'
        )
       WHERE pi.product_id = $1
       ORDER BY pi.display_order ASC,
         CASE WHEN s.source_type = 'brand_product_page' THEN 0 ELSE 1 END,
         s.source_title ASC`,
      [product.rows[0].id, product.rows[0].product_url]
    );

    const ingredients = [];
    const byId = new Map();

    for (const row of result.rows) {
      let ingredient = byId.get(row.id);
      if (!ingredient) {
        ingredient = {
          id: row.id,
          inci_name: row.inci_name,
          common_name: row.common_name,
          function: row.function,
          plain_language_explanation: row.plain_language_explanation,
          safety_information: row.safety_information,
          animal_derived_status: row.animal_derived_status,
          verification_status: row.verification_status,
          display_order: row.display_order,
          sources: [],
        };
        byId.set(row.id, ingredient);
        ingredients.push(ingredient);
      }

      if (row.source_id) {
        ingredient.sources.push({
          id: row.source_id,
          source_title: row.source_title,
          source_url: row.source_url,
          source_type: row.source_type,
          accessed_at: row.accessed_at,
          notes: row.notes,
        });
      }
    }

    res.json({
      success: true,
      count: ingredients.length,
      data: {
        slug: product.rows[0].slug,
        ingredients,
      },
    });
  } catch (error) {
    sendDatabaseError(res, error, 'Product ingredients failed');
  }
});

router.get('/products/:slug', async (req, res) => {
  const slug = readSlug(req.params.slug);
  if (!slug.ok) {
    return res.status(400).json({ success: false, message: slug.message });
  }

  try {
    const result = await pool.query(
      `SELECT ${productColumns}
       FROM products
       WHERE slug = $1`,
      [slug.value]
    );

    if (result.rowCount !== 1) {
      return res.status(404).json({
        success: false,
        message: 'Product not found',
      });
    }

    res.json({
      success: true,
      data: result.rows[0],
    });
  } catch (error) {
    sendDatabaseError(res, error, 'Product lookup failed');
  }
});

router.get('/categories', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT DISTINCT category
       FROM products
       WHERE category IS NOT NULL
         AND btrim(category) <> ''
       ORDER BY category ASC`
    );

    res.json({
      success: true,
      count: result.rowCount,
      data: result.rows.map((row) => row.category),
    });
  } catch (error) {
    sendDatabaseError(res, error, 'Category list failed');
  }
});

export default router;
