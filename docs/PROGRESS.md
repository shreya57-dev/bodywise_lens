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
- Published ingredient lists imported. Neon has 61 ingredient rows, 113 product-ingredient links, and the original 113 brand product-page sources. A second import added no duplicates. Combined `(and)` entries were kept as published.
- Ingredient research batches 7B, 7C, 7D, and 7E are stored in Neon. Forty-five ingredient rows are `partially_verified`. Sixteen remain `unverified`. Every row is still `unknown` for animal-derived status. Each research script was run twice. The second runs added no duplicate sources. Product links stayed at 113, and brand product-page sources stayed at 113. Total ingredient sources are now 181. This has not been committed.
- Product catalogue REST API added and tested against Neon: `GET /api/products`, `GET /api/products/:slug`, `GET /api/products/:slug/ingredients`, and `GET /api/categories`. Existing health routes still returned success.
- React catalogue built and checked in the browser. The home page loaded all six products from the API. Search, category filters, product detail, ingredient order, the missing-image placeholder, unknown/unverified labels, a missing slug, and a 390px layout were exercised.

## In progress

- Ingredient research is underway. Batch 7E is complete and has not been committed. Sixteen ingredient rows still have no independent research text.

## Pending milestones

- Ingredient research for the remaining 16 unverified rows.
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

The React catalogue reads the live API. Forty-five ingredient rows now have function, explanation, and safety text from independent sources. Those rows are `partially_verified`. The other 16 rows are still unresearched.

Batch 7E, accessed 2026-12-05, updated these existing rows: Diaminopyrim-idine Oxide (Aminexil ), Erythritol, Silica, Rosmarinus Officinalis (Rosemary) Leaf Extract, Aqua (and) Sodium Benzoate (and) Potassium Sorbate, Glycolic Acid, Citric Acid, Sodium Citrate, Kojic Acid, Sodium Lauroyl Sarcosinate, PEG-40 Hydrogenated Castor Oil, Acrylates/C10-30 Alkyl Acrylate Crosspolymer, Aloe Barbadensis (Aloevera) Leaf Extract, Sodium EDTA, Brilliant Blue FCF C.I. No. 42090, Phenoxyethanol & Ethylhexylglycerin, IFRA Certified Fragrance, 1,2- Propandiol, Acacia Senegal Gum (and) Xanthan Gum, and the Procapil blend. The first script run added 30 research sources. The second run added none. Earlier Batch 7B, 7C, and 7D text was unchanged.

## Known limitations and risks

- The API exposes health checks and the catalogue routes. Catalogue responses return stored database values only. The 45 researched rows return their stored text. The 16 unresearched rows still have null function, explanation, and safety fields.
- `GET /api/products?search=` matches both name and description, so a term such as `salicylic` can return more than the product whose name contains that word.
- `products` has six rows. `ingredients` has 61 rows, `product_ingredients` has 113 rows, and `ingredient_sources` has 181 rows. One hundred thirteen of those sources are brand product pages and record presence only. The other 68 are independent research sources from batches 7B, 7C, 7D, and 7E. Research text is ingredient-level and does not assess a finished product. Erythritol has no retrieved CIR or SCCS safety opinion. The Procapil blend still has four named components without a retrieved assessment. The aloe, butylene glycol, EDTA, and propylene glycol conclusions used published abstracts. Combined entries were kept as published. `1,2- Propandiol` was not renamed or merged.
- Benefit text is brand wording from the product pages. It is not recorded as clinical proof. The 6% roll-on title says fragrance free while its published ingredient list includes Perfume. The 4% roll-on has the same title-versus-list conflict. Advanced Hair Growth Serum has no verified product image, so `image_url` is null.
- CORS allows `http://localhost:5173` only. A deployed frontend origin is not configured yet.
- The React app calls the catalogue API. It does not include the assistant, expectation checker, suitability checker, or comparison.
- AI behaviour, catalogue accuracy, and suitability guidance are undefined. Those features must not present unverified product claims or medical advice.
- No automated tests or deployment pipeline exist yet.

## Next immediate task

Research the remaining 16 unverified ingredients from independent sources. Do not fill those fields from brand product pages alone, and do not start that work until the next batch is requested.
