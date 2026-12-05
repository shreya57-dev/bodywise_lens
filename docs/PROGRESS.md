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
- Database schema created and applied on Neon. Tables: `products`, `ingredients`, `product_ingredients`, `ingredient_sources`. All four are empty.

## In progress

- None. The schema is applied and the next milestone has not started.

## Pending milestones

- Tailwind setup and frontend design.
- Product catalogue.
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

The Neon schema is applied and empty. Frontend screens, catalogue data, and AI features have not started.

## Known limitations and risks

- The API exposes `GET /api/health` and `GET /api/health/db`. There is no catalogue data yet.
- The four schema tables exist on Neon and contain no rows. `updated_at` is set on insert and is not refreshed automatically on later updates.
- CORS allows `http://localhost:5173` only. A deployed frontend origin is not configured yet.
- The frontend is still the Vite starter. It does not call the API.
- AI behaviour, catalogue accuracy, and suitability guidance are undefined. Those features must not present unverified product claims or medical advice.
- No automated tests or deployment pipeline exist yet.

## Next immediate task

Load a verified product catalogue into the empty `products` table. Keep ingredient safety fields empty until each claim has a source.
