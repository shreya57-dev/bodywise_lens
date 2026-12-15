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
- `npm test` uses Node’s built-in test runner. Twenty-seven tests passed, including the catalogue routes, citation checks, and CORS checks. No deployment pipeline exists yet.

## Batch 13 audit (15 Dec 2026)

No features were added. Research rows were not edited. Counts stayed at 6 products, 61 ingredients, 113 links, and 199 sources. Every stored product and source URL uses `https`. `npm test` passed 25 tests on the working tree. The live catalogue, filters, empty search, missing product, unknown route, and a 390px product page were checked in the browser. Eight live Gemini questions, including one follow-up, returned answers.

### Critical blockers

- `main` does not contain the source-deduplication code. `server/src/services/assistantContext.js` is modified locally and exports `sourceEvidenceIdentity`. The committed tests import that function, so a clean checkout of `main` cannot run the suite, and a deploy of that commit would give duplicate brand-page citation IDs.
- CORS is fixed to `http://localhost:5173` in `server/src/app.js`. A deployed frontend origin cannot call the API.

### Important improvements

- `POST /api/assistant` is public. The 10-request limit is in memory, per process, and uses `req.ip` without `trust proxy`. A public deploy can spend the Gemini key, and several instances would not share the limit.
- Ingredient-list links and the official product link are not limited to `http` and `https`. Assistant citations are. No stored URL currently uses another scheme.
- A sensitive-skin question on the 5% wash said suitability was not stated and did not include the stored patch-test precaution. A follow-up asking for precautions on the hair serum returned age and duration text instead of the precaution.
- The 4% and 6% roll-on titles say no fragrance or fragrance free, while the published lists include Perfume. The title is shown as stored.
- There is no frontend test suite and no CI workflow.

### Minor polish

- `client/README.md` is the Vite template. There is no project README, Dockerfile, or host configuration.
- A 429 response has no `Retry-After` header.
- Some ingredient explanations use technical source wording, such as “skin bleaching” and “draft CIR”.
- Advanced Hair Growth Serum has no image. The page shows the existing “No product image” placeholder. At 390px the catalogue and serum page did not overflow.

### Deployment prerequisites

- Commit the local citation-dedup change only after approval, then re-run `npm test` on a clean tree.
- Read the allowed frontend origin from the environment. Keep `server/.env` untracked. Git history has no `server/.env` and no real API key. The only `AIza` text is the redaction pattern and a fake test value.
- Keep `DATABASE_URL` and `ASSISTANT_API_KEY` on the server. Build the client with `VITE_API_BASE_URL`. Pin the database SSL mode before a future `pg` upgrade. The pool already sets `rejectUnauthorized: true`.
- Choose one API instance, or a shared rate-limit store, before the assistant is public.

## Batch 14 critical blockers (15 Dec 2026)

The two critical audit items are fixed in the working tree. Nothing was committed or pushed. `server/.env` was not edited. Research rows and database counts were not changed. The product-count test still sees 6 products, 61 ingredients, 113 links, and 199 sources.

### What changed

- Citation deduplication stays in `server/src/services/assistantContext.js`. `sourceEvidenceIdentity` is exported and used when sources are labeled and when citation IDs are mapped. The same URL, type, title, and notes collapse to one source. A different note or URL stays separate. A presence-only product page is still not cited for an ingredient function or safety answer.
- CORS reads `CLIENT_ORIGINS` on the server. Several origins can be separated by commas. If the variable is unset or blank, only `http://localhost:5173` is allowed. A browser origin outside that list gets HTTP 403 and no allow-origin header. A request with no Origin header still reaches the API. The variable is not sent to the frontend.

### Files modified

- `server/src/services/assistantContext.js`
- `server/src/config/clientOrigins.js`
- `server/src/app.js`
- `server/.env.example`
- `server/test/cors.test.js`
- `docs/PROGRESS.md`

### Tests

`npm test` from `server/`: 27 passed, 0 failed. That includes duplicate brand-page citations collapsing to one source, distinct research URLs staying separate, one shared brand source per product, the local origin being accepted, an unapproved origin returning 403, and a request with no Origin returning 200.

### CORS configuration

Set `CLIENT_ORIGINS` in `server/.env` before a non-local frontend calls the API. Example shape, with no real production domain:

`CLIENT_ORIGINS=http://localhost:5173,https://your-frontend.example`

Restart the API after changing it. Leave the variable unset for local Vite on port 5173. Do not add this variable to the client.

### Remaining concerns

The other audit items are unchanged: the public assistant limit is still in memory, ingredient links are not scheme-checked, some live answers omit a stored precaution, and the fragrance-free titles still disagree with Perfume in the lists. These were not part of this batch. The fixes are not committed.

## Next immediate task

Stop after this batch. Do not commit or push unless asked. Do not start the remaining audit improvements or product comparison. The nine unverified rows should stay empty unless a source for the exact stored name is found.
