# Bodywise Lens — Project Progress

## Project objective and product positioning

Bodywise Lens is an AI-powered product intelligence and decision-support platform for Be Bodywise customers. It is meant to help shoppers understand products, ingredients, expectations, and suitability before they decide what to buy. The product is a decision aid layered on the Be Bodywise catalogue, not a storefront replacement and not a medical diagnosis tool.

## Tech stack

- Frontend: React with Vite
- Routing and icons: React Router, Lucide React
- Backend: Node.js with Express
- Database (planned): PostgreSQL via Supabase
- Version control: Git and GitHub
- AI integration: planned for a later phase

## Completed milestones

- Git repository initialised.
- GitHub remote configured.
- React + Vite frontend scaffolded.
- React Router and Lucide dependencies installed.
- Express backend dependencies installed.

## In progress

- Backend API foundation.

## Pending milestones

- Backend health endpoint verification.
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

Backend foundation. The Express application, CORS for the Vite dev server, JSON parsing, the health route, environment placeholders, and npm scripts are being put in place. Frontend screens, database schema, catalogue data, and AI features are not part of this phase.

## Known limitations and risks

- The API currently exposes only `GET /api/health`. There is no product, ingredient, or user data.
- PostgreSQL (`pg`) is installed, but no database connection or Supabase project is configured. `DATABASE_URL` in `.env.example` is a placeholder only.
- CORS allows `http://localhost:5173` only. A deployed frontend origin is not configured yet.
- The frontend is still the Vite starter. It does not call the API.
- AI behaviour, catalogue accuracy, and suitability guidance are undefined. Those features must not present unverified product claims or medical advice.
- No automated tests or deployment pipeline exist yet.

## Next immediate task

Start the API and verify `GET /api/health` returns success before any frontend or database work.
