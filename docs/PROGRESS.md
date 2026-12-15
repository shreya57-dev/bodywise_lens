# Bodywise Lens — Project Progress

## Project objective and product positioning

Bodywise Lens is an AI-powered product intelligence and decision-support platform for Be Bodywise customers. It is meant to help shoppers understand products, ingredients, expectations, and suitability before they decide what to buy. The product is a decision aid layered on the Be Bodywise catalogue, not a storefront replacement and not a medical diagnosis tool.

## Tech stack

- Frontend: React with Vite. The catalogue UI uses project CSS. Tailwind is not installed.
- Routing and icons: React Router, Lucide React
- Backend: Node.js with Express, ES modules
- Database: Neon PostgreSQL via the `pg` Pool
- Version control: Git and GitHub
- AI integration: server-side OpenAI-compatible chat call, with the assistant panel on each product page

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
- Ingredient research batches 7B, 7C, 7D, 7E, and 7F are stored in Neon. Fifty-two ingredient rows are `partially_verified`. Nine remain `unverified` because no source supported those exact stored names. None is `verified`. Every row is still `unknown` for animal-derived status. Each research script was run twice. The second runs added no duplicate sources. Product links stayed at 113, and brand product-page sources stayed at 113. Total ingredient sources are now 199. This has not been committed.
- Product catalogue REST API added and tested against Neon: `GET /api/products`, `GET /api/products/:slug`, `GET /api/products/:slug/ingredients`, and `GET /api/categories`. Existing health routes still returned success.
- React catalogue built and checked in the browser. The home page loaded all six products from the API. Search, category filters, product detail, ingredient order, the missing-image placeholder, unknown/unverified labels, a missing slug, and a 390px layout were exercised.
- Ingredient intelligence on the product page. Each published ingredient shows its stored name, research fields when present, animal-derived status, verification status, and source links. The ingredients route now returns the current product’s brand source plus independent research sources. Research records were not edited.
- Expectation checker on each product page. It shows the stored brand benefits, usage, and precautions, and states that those results are not independently established. No schema change, no new sources, and no ingredient-research edits.
- Suitability guidance on each product page. Preferences stay in the page only. Name checks use stored ingredient names. A term inside a longer single name is described as contained in that published entry, not as a separate ingredient or a known amount. Animal-derived status is read as stored. Concerns stay insufficient information. No schema, API, or research-record change.
- Assistant retrieval foundation. A product slug loads that product, its published ingredient order, that product’s brand source, and independent research sources. Ingredient names in a question can add other stored ingredients without another product’s brand page. Source metadata gets request-local IDs.
- Assistant model call. `POST /api/assistant` sends the retrieval packet to a configurable OpenAI-compatible chat API. The server keeps only citation IDs from that packet and adds the stored source metadata. The key stays on the server.
- Customer assistant panel on each product page. Questions stay in page state. Citations are the stored sources returned by the API. The panel says records can be incomplete. No comparison and no conversation storage.
- Assistant reliability and request protections. The server refuses answers that claim a product is safe, vegan, hypoallergenic, medically suitable, carcinogenic or not, or a reason to stop prescribed treatment. Questions about pigmentation, safety, effectiveness, animal origin, or an ingredient with no stored function must say the gap is not in the records. Unknown or malformed citation IDs are refused. Source URLs come from the stored packet. `POST /api/assistant` allows 10 requests per minute per address in memory.
- Assistant sources are listed once per distinct URL, type, title, and notes. Repeated citation IDs and identical brand-page rows collapse to that stored source. A presence-only product page is not cited for function, safety, concentration, or animal origin. The page renders each returned source once.
- The assistant answers in a warmer, shorter voice. It leads with what the records contain, attributes benefits to Be Bodywise, and mentions a gap only when the question needs it. Grounding checks still refuse invented safety, vegan, and finished-product claims.

## In progress

- Ingredient research for the 61 stored rows is complete for this phase. Nine rows remain `unverified` on purpose.
- Ingredient intelligence UI is on the product detail page. It has not been committed.
- The expectation checker is on the product detail page. It has not been committed.
- Suitability guidance is on the product detail page. It has not been committed.
- The product page includes the Bodywise Lens AI Assistant. It posts the current slug, question, and recent turns. This interface has not been committed. Answers are returned when `ASSISTANT_API_KEY`, `ASSISTANT_MODEL`, and `ASSISTANT_BASE_URL` are set. The reply leads with stored product information, attributes benefits to Be Bodywise, and names a gap only when the question needs one. The backend test suite covers grounding, citations, and the assistant rate limit. It has not been committed.

## Pending milestones

- Product intelligence.
- AI assistant.
- Product comparison.
- Testing.
- Deployment.
- Research document and final submission.

## Current development phase

The React catalogue reads the live API. Each product page includes the Bodywise Lens AI Assistant. It sends the current product slug, the question, and recent turns to `POST /api/assistant`. Citations on the page are the stored sources in that response. A citation list belongs to the whole answer. It does not show which sentence each source supports. When the three assistant variables are set, the panel answers from that packet. The wording is a short product explanation: brand benefits are attributed to Be Bodywise, ingredient functions stay at ingredient level, and a missing result is mentioned only when the question asks for it. A gap already written in the answer is not repeated under the records note. `POST /api/assistant` allows 10 requests a minute for each address. That count is kept in memory, so it resets on restart and is not shared by more than one server process. Assistant retrieval can load one product, its ingredients, and the allowed sources. The product page shows the published ingredient order, the stored research text, an expectation checker, and suitability guidance. The checker repeats the stored brand benefits, usage, and precautions. It does not treat those statements as finished-product proof. Suitability guidance compares preferences typed on the page with stored names and animal-derived status. It does not call a product safe, vegan, or a treatment. Fifty-two ingredient rows are `partially_verified`. Nine rows remain `unverified` with empty research fields and are labelled not yet researched. No row is `verified`. Animal-derived status is origin not verified on every row.

Batch 7F, accessed 2026-12-05, updated the Redensyl blend, the Anagain blend, the Baicapil blend, Lysolecithin (and) Sclerotium Gum (and) Xanthan Gum (and) Pullulan, Saccharide Isomerate, Moringa Oleifera (Moringa) Leaf Extract, and Morus Alba (Mulberry) Extract. The first script run added 18 research sources. The second run added none. The nine approved gaps were left empty: fenugreek seed extract, red clover extract, saw palmetto fruit extract, Acrylate Copolymer, the two bead rows, chamomile extract, natural perlite beads, and purified water. Earlier research text was unchanged.

## Known limitations and risks

- The API exposes health checks and the catalogue routes. Catalogue responses return stored database values only. `GET /api/products/:slug/ingredients` returns the brand source for that product and the independent research sources. It does not return brand pages for other products. The 52 researched rows return their stored text. The 9 unverified rows still have null function, explanation, and safety fields.
- `GET /api/products?search=` matches both name and description, so a term such as `salicylic` can return more than the product whose name contains that word.
- `products` has six rows. `ingredients` has 61 rows, `product_ingredients` has 113 rows, and `ingredient_sources` has 199 rows. One hundred thirteen of those sources are brand product pages and record presence only. The other 86 are independent research sources. Research text is ingredient-level and does not assess a finished product. Nine stored names remain unverified: fenugreek seed extract, red clover extract, saw palmetto fruit extract, Acrylate Copolymer, both bead rows, chamomile extract, natural perlite beads, and purified water. Moringa leaf extract and mulberry extract have glossary names only. Blend ratios were not established. Combined entries were kept as published.
- Benefit text is brand wording from the product pages. It is not recorded as clinical proof. The 6% roll-on title says fragrance free while its published ingredient list includes Perfume. The 4% roll-on has the same title-versus-list conflict. Advanced Hair Growth Serum has no verified product image, so `image_url` is null.
- CORS allows `http://localhost:5173` only. A deployed frontend origin is not configured yet.
- The React app calls the catalogue API. The expectation checker uses stored product text only. Suitability guidance uses stored ingredient names and animal-derived status on the product page. `POST /api/assistant` is server-side. The model key is not in the frontend or in Vite variables. The product page shows the assistant, and the conversation stays in React state for that page only. It does not include comparison.
- Assistant citation IDs are checked against the retrieval packet for that request. Identical source records are returned once. A brand page that only shows ingredient presence is not attached to an answer about function, safety, concentration, or animal origin. The reply does not map each factual sentence to its own source, so a listed source is not proof that every sentence was checked. URLs in the model text are removed. Stored source URLs are added only for accepted IDs.
- The assistant rate limit is 10 requests per minute per address. It lives in the server process. A restart clears it. Two running instances do not share it.
- While the assistant variables are unset, the route returns 503 before it looks up the product. A missing product returns 404 only after the assistant is configured.
- JSON request bodies are limited to 32kb. Questions are limited to 2000 characters. At most 6 recent turns are kept, and each turn is limited to 1000 characters. Provider replies are limited in size and must be the expected chat JSON.
- `npm test` uses Node’s built-in test runner. Twenty-five tests passed, including the catalogue routes and the assistant checks. No deployment pipeline exists yet.

## Next immediate task

Do not start product comparison until that work is requested. The assistant route returns 503 until `ASSISTANT_API_KEY`, `ASSISTANT_MODEL`, and `ASSISTANT_BASE_URL` are set on the server. The nine unverified rows should stay empty unless a source for the exact stored name is found. The assistant still cannot prove each sentence against its own source.
