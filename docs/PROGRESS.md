# Bodywise Lens — Project Progress

## Project objective and product positioning

Bodywise Lens is an AI-powered product intelligence and decision-support platform for Be Bodywise customers. It is meant to help shoppers understand products, ingredients, expectations, and suitability before they decide what to buy. The product is a decision aid layered on the Be Bodywise catalogue, not a storefront replacement and not a medical diagnosis tool.

## Tech stack

- Frontend: React with Vite
- Routing and icons: React Router, Lucide React
- Backend: Node.js with Express, ES modules
- Database: Neon PostgreSQL via the `pg` Pool
- Version control: Git and GitHub
- AI integration: planned for a later phase

## Completed milestones

- Git repository initialised.
- GitHub remote configured.
- React + Vite frontend scaffolded.
- React Router and Lucide dependencies installed.
- Express backend dependencies installed.
- Backend API foundation: Express app, CORS for `http://localhost:5173`, JSON parsing, `GET /api/health`, environment placeholders, and `start` / `dev` scripts.
- Server converted to ES modules (`"type": "module"`, `import` / `export`, dotenv via `dotenv/config`).
- Backend health endpoint verified locally. `GET /api/health` returned success on port 5000.
- Neon connection verified. `GET /api/health/db` is in place, and the schema setup connected to Neon.
- Database schema created and applied on Neon. Tables: `products`, `ingredients`, `product_ingredients`, `ingredient_sources`.
- Initial six-product catalogue seeded into `products` from the official Be Bodywise pages accessed on 2026-12-05. A second seed run left the row count at 6, with 6 unique slugs, official URLs on every row, and no rows in the ingredient tables.

## In progress

- None. Ingredient normalisation has not started.

## Pending milestones

- Tailwind setup and frontend design.
- Ingredient normalisation and evidence for the six products.
- Product intelligence.
- Ingredient intelligence.
- Expectation checker.
- Suitability checker.
- AI assistant.
- Product comparison.
- Testing.
- Deployment.
- Research document and final submission.

## Current development phase

Six official products are in Neon. Ingredient tables are still empty. Frontend screens and AI features have not started.

## Known limitations and risks

- The API exposes `GET /api/health` and `GET /api/health/db`. It does not yet serve the catalogue.
- `products` has the six seeded rows. `ingredients`, `product_ingredients`, and `ingredient_sources` have zero rows. Published ingredient lists are stored only in `database/seed-products.json` for the next batch.
- Benefit text is brand wording from the product pages. It is not recorded as clinical proof. The 6% roll-on title says fragrance free while its published ingredient list includes Perfume. The 4% roll-on has the same title-versus-list conflict. Advanced Hair Growth Serum has no verified product image, so `image_url` is null. `updated_at` is refreshed when a seeded slug is updated.
- CORS allows `http://localhost:5173` only. A deployed frontend origin is not configured yet.
- The frontend is still the Vite starter. It does not call the API.
- AI behaviour, catalogue accuracy, and suitability guidance are undefined. Those features must not present unverified product claims or medical advice.
- No automated tests or deployment pipeline exist yet.

## Next immediate task

Normalise the published ingredient lists into `ingredients`, `product_ingredients`, and `ingredient_sources`, with sources for every safety statement. Do not infer safety, vegan status, or animal origin.
