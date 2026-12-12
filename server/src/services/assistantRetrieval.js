const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_SLUG_LENGTH = 120;

const ingredientColumns = `
  i.id,
  i.inci_name,
  i.common_name,
  i.function,
  i.plain_language_explanation,
  i.safety_information,
  i.animal_derived_status,
  i.verification_status
`;

export function readAssistantSlug(value) {
  if (typeof value !== 'string') {
    return { ok: false, message: 'Invalid product slug' };
  }

  const slug = value.trim();
  if (slug.length === 0 || slug.length > MAX_SLUG_LENGTH || !SLUG_PATTERN.test(slug)) {
    return { ok: false, message: 'Invalid product slug' };
  }

  return { ok: true, value: slug };
}

export function normalizeMatchText(value) {
  return String(value ?? '')
    .toLocaleLowerCase('en-US')
    .replace(/\s+/g, ' ')
    .trim();
}

export function containsPhrase(haystack, phrase) {
  const text = normalizeMatchText(haystack);
  const term = normalizeMatchText(phrase);
  if (term.length < 3) {
    return false;
  }

  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, 'i').test(text);
}

function groupIngredientRows(rows, { onThisProduct }) {
  const ingredients = [];
  const byId = new Map();

  for (const row of rows) {
    let ingredient = byId.get(row.id);
    if (!ingredient) {
      ingredient = {
        id: row.id,
        inciName: row.inci_name,
        commonName: row.common_name,
        function: row.function,
        plainLanguageExplanation: row.plain_language_explanation,
        safetyInformation: row.safety_information,
        animalDerivedStatus: row.animal_derived_status,
        verificationStatus: row.verification_status,
        displayOrder: onThisProduct ? row.display_order : null,
        onThisProduct,
        sources: [],
      };
      byId.set(row.id, ingredient);
      ingredients.push(ingredient);
    }

    if (row.source_id) {
      ingredient.sources.push({
        sourceRowId: row.source_id,
        sourceTitle: row.source_title,
        sourceUrl: row.source_url,
        sourceType: row.source_type,
        accessedAt: row.accessed_at,
        notes: row.notes,
      });
    }
  }

  return ingredients;
}

export async function retrieveProductRecord(db, slug) {
  const result = await db.query(
    `SELECT
       id,
       name,
       slug,
       category,
       description,
       intended_benefits,
       usage_instructions,
       precautions,
       product_url
     FROM products
     WHERE slug = $1`,
    [slug],
  );

  return result.rowCount === 1 ? result.rows[0] : null;
}

export async function retrieveProductIngredients(db, product) {
  const result = await db.query(
    `SELECT
       ${ingredientColumns},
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
    [product.id, product.product_url],
  );

  return groupIngredientRows(result.rows, { onThisProduct: true });
}

export async function retrieveIngredientNames(db) {
  const result = await db.query(
    `SELECT id, inci_name, common_name
     FROM ingredients
     ORDER BY inci_name ASC`,
  );
  return result.rows;
}

export function ingredientsNamedInQuestion(question, names, excludeIds) {
  const excluded = new Set(excludeIds);
  return names.filter((row) => {
    if (excluded.has(row.id)) {
      return false;
    }
    return containsPhrase(question, row.inci_name) || containsPhrase(question, row.common_name);
  });
}

export async function retrieveIngredientsByIds(db, ids) {
  if (ids.length === 0) {
    return [];
  }

  const result = await db.query(
    `SELECT
       ${ingredientColumns},
       NULL::integer AS display_order,
       s.id AS source_id,
       s.source_title,
       s.source_url,
       s.source_type,
       s.accessed_at,
       s.notes
     FROM ingredients i
     LEFT JOIN ingredient_sources s
       ON s.ingredient_id = i.id
      AND s.source_type IS DISTINCT FROM 'brand_product_page'
     WHERE i.id = ANY($1::uuid[])
     ORDER BY i.inci_name ASC,
       s.source_title ASC`,
    [ids],
  );

  return groupIngredientRows(result.rows, { onThisProduct: false });
}
