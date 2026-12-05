# Bodywise Lens — Project Progress

## Project objective and product positioning

Bodywise Lens is an AI-powered product intelligence and decision-support platform for Be Bodywise customers. It is meant to help shoppers understand products, ingredients, expectations, and suitability before they decide what to buy. The product is a decision aid layered on the Be Bodywise catalogue, not a storefront replacement and not a medical diagnosis tool.

## Tech stack

- Frontend: React with Vite
- Routing and icons: React Router, Lucide React
- Backend: Node.js with Express, ES modules
- Database (planned): PostgreSQL via Supabase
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

## In progress

- None. The backend foundation is in place and the next milestone has not started.

## Pending milestones

- Tailwind setup and frontend design.
- Supabase database setup.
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

Backend foundation is complete. The API serves a health check only. Frontend screens, database schema, catalogue data, and AI features have not started.

## Known limitations and risks

- The API currently exposes only `GET /api/health`. There is no product, ingredient, or user data.
- PostgreSQL (`pg`) is installed, but no database connection or Supabase project is configured. `DATABASE_URL` in `.env.example` is a placeholder only.
- CORS allows `http://localhost:5173` only. A deployed frontend origin is not configured yet.
- The frontend is still the Vite starter. It does not call the API.
- AI behaviour, catalogue accuracy, and suitability guidance are undefined. Those features must not present unverified product claims or medical advice.
- No automated tests or deployment pipeline exist yet.

## Next immediate task

Set up Tailwind and the frontend design. Leave the verified health API as-is until a screen needs to call it.
