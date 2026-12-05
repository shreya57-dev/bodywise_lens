# Bodywise Lens — Project Progress

## Project objective and product positioning

Bodywise Lens is an AI-powered product intelligence and decision-support platform for Be Bodywise customers. It is meant to help shoppers understand products, ingredients, expectations, and suitability before they decide what to buy. The product is a decision aid layered on the Be Bodywise catalogue, not a storefront replacement and not a medical diagnosis tool.

## Tech stack

- Frontend: React with Vite. The catalogue UI uses project CSS. Tailwind is not installed.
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
- Initial six-product catalogue seeded into `products` from the official Be Bodywise pages accessed on 2026-12-05. A second seed run left the row count at 6, with 6 unique slugs and official URLs on every row.
- Published ingredient lists imported. Neon has 61 ingredient rows, 113 product-ingredient links, and 113 source rows. A second import added no duplicates. Every ingredient is `unknown` / `unverified`, with safety and function fields left null.
- Product catalogue REST API added and tested against Neon: `GET /api/products`, `GET /api/products/:slug`, `GET /api/products/:slug/ingredients`, and `GET /api/categories`. Existing health routes still returned success.
- React catalogue built and checked in the browser. The home page loaded all six products from the API. Search, category filters, product detail, ingredient order, the missing-image placeholder, unknown/unverified labels, a missing slug, and a 390px layout were exercised.

## In progress

- None. The catalogue can be browsed in the React app. Ingredient research and the later decision tools have not started.

## Pending milestones

- Ingredient safety, function, and animal-origin research with independent sources.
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

The React catalogue reads the live API. Ingredient safety and function fields are still null and are labelled as not yet researched.

## Known limitations and risks

- The API exposes health checks and the catalogue routes. Catalogue responses return stored database values only. Null ingredient function, explanation, and safety fields stay null.
- `GET /api/products?search=` matches both name and description, so a term such as `salicylic` can return more than the product whose name contains that word.
- `products` has six rows. `ingredients` has 61 rows, `product_ingredients` has 113 rows, and `ingredient_sources` has 113 rows. Source notes record presence on a brand page only. They are not safety conclusions. Combined `(and)` entries were kept as published. `Sodium lactate` was stored once as the first published spelling, `Sodium Lactate`.
- Benefit text is brand wording from the product pages. It is not recorded as clinical proof. The 6% roll-on title says fragrance free while its published ingredient list includes Perfume. The 4% roll-on has the same title-versus-list conflict. Advanced Hair Growth Serum has no verified product image, so `image_url` is null.
- CORS allows `http://localhost:5173` only. A deployed frontend origin is not configured yet.
- The React app calls the catalogue API. It does not include the assistant, expectation checker, suitability checker, or comparison.
- AI behaviour, catalogue accuracy, and suitability guidance are undefined. Those features must not present unverified product claims or medical advice.
- No automated tests or deployment pipeline exist yet.

## Next immediate task

Research ingredient function, safety, and animal origin from independent sources. Do not fill those fields from the brand product pages alone.
