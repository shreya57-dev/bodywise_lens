-- Bodywise Lens initial schema.
-- Structure only. This file does not insert products or ingredients.

BEGIN;

CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR NOT NULL,
  slug VARCHAR NOT NULL UNIQUE,
  category VARCHAR NOT NULL,
  description TEXT,
  intended_benefits TEXT,
  usage_instructions TEXT,
  precautions TEXT,
  product_url TEXT,
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS ingredients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  inci_name VARCHAR NOT NULL UNIQUE,
  common_name VARCHAR,
  function TEXT,
  plain_language_explanation TEXT,
  safety_information TEXT,
  animal_derived_status VARCHAR NOT NULL DEFAULT 'unknown',
  verification_status VARCHAR NOT NULL DEFAULT 'unverified',
  created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT ingredients_animal_derived_status_check
    CHECK (animal_derived_status IN ('yes', 'no', 'unknown')),
  CONSTRAINT ingredients_verification_status_check
    CHECK (verification_status IN ('verified', 'partially_verified', 'unverified'))
);

CREATE TABLE IF NOT EXISTS product_ingredients (
  product_id UUID NOT NULL REFERENCES products (id) ON DELETE CASCADE,
  ingredient_id UUID NOT NULL REFERENCES ingredients (id) ON DELETE CASCADE,
  display_order INTEGER,
  ingredient_notes TEXT,
  PRIMARY KEY (product_id, ingredient_id)
);

CREATE TABLE IF NOT EXISTS ingredient_sources (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ingredient_id UUID NOT NULL REFERENCES ingredients (id) ON DELETE CASCADE,
  source_title TEXT NOT NULL,
  source_url TEXT NOT NULL,
  source_type VARCHAR,
  accessed_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
  notes TEXT
);

-- slug and inci_name are already indexed by their UNIQUE constraints.
CREATE INDEX IF NOT EXISTS products_category_idx ON products (category);
CREATE INDEX IF NOT EXISTS product_ingredients_ingredient_id_idx
  ON product_ingredients (ingredient_id);
CREATE INDEX IF NOT EXISTS ingredient_sources_ingredient_id_idx
  ON ingredient_sources (ingredient_id);

COMMIT;
