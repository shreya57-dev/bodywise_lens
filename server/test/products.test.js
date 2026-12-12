import 'dotenv/config';
import assert from 'node:assert/strict';
import http from 'node:http';
import { after, before, describe, it } from 'node:test';
import app from '../src/app.js';
import pool from '../src/config/db.js';

const SLUGS = [
  '4-aha-bha-underarm-roll-on-no-fragrance',
  '6-aha-bha-underarm-roll-on-frag-free',
  'advanced-hair-growth-serum',
  'hair-growth-serum-roll-on-50ml',
  '1-salicylic-acid-body-wash-100ml',
  '5-aha-bha-bodywash',
];

let server;

async function request(method, path) {
  const { port } = server.address();
  const response = await fetch(`http://127.0.0.1:${port}${path}`, { method });
  const json = await response.json();
  return { status: response.status, json };
}

async function counts() {
  const result = await pool.query(
    `SELECT
       (SELECT COUNT(*)::int FROM products) AS products,
       (SELECT COUNT(*)::int FROM ingredients) AS ingredients,
       (SELECT COUNT(*)::int FROM product_ingredients) AS links,
       (SELECT COUNT(*)::int FROM ingredient_sources) AS sources`,
  );
  return result.rows[0];
}

before(async () => {
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
});

after(async () => {
  server.close();
  await pool.end();
});

describe('product API', { concurrency: 1 }, () => {
  it('returns the catalogue without changing stored counts', async () => {
    const beforeCounts = await counts();
    const health = await request('GET', '/api/health');
    const list = await request('GET', '/api/products');
    const categories = await request('GET', '/api/categories');
    const afterCounts = await counts();

    assert.equal(health.status, 200);
    assert.equal(health.json.success, true);
    assert.equal(list.status, 200);
    assert.equal(list.json.success, true);
    assert.equal(list.json.count, 6);
    assert.deepEqual(list.json.data.map((product) => product.slug).sort(), [...SLUGS].sort());
    assert.equal(Object.hasOwn(list.json.data[0], 'name'), true);
    assert.equal(categories.json.success, true);
    assert.ok(Array.isArray(categories.json.data));
    assert.deepEqual(afterCounts, beforeCounts);
  });

  it('keeps ingredient order and product-specific brand sources', async () => {
    for (const slug of SLUGS) {
      const product = await request('GET', `/api/products/${slug}`);
      const ingredients = await request('GET', `/api/products/${slug}/ingredients`);
      assert.equal(product.status, 200);
      assert.equal(product.json.data.slug, slug);
      assert.equal(ingredients.status, 200);
      assert.equal(ingredients.json.data.slug, slug);
      const rows = ingredients.json.data.ingredients;
      const orders = rows.map((row) => row.display_order);
      assert.deepEqual(orders, [...orders].sort((left, right) => left - right));
      for (const row of rows) {
        const brandSources = row.sources.filter((source) => source.source_type === 'brand_product_page');
        assert.ok(brandSources.every((source) => source.source_url === product.json.data.product_url));
      }
    }
  });

  it('rejects an invalid slug and a missing product', async () => {
    const invalid = await request('GET', '/api/products/Not A Slug');
    const missing = await request('GET', '/api/products/not-a-real-product');
    assert.equal(invalid.status, 400);
    assert.equal(invalid.json.success, false);
    assert.equal(missing.status, 404);
    assert.equal(missing.json.message, 'Product not found');
  });
});
