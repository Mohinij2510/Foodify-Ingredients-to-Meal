# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **AI Integration**: OpenAI via Replit AI Integrations (for Fusion feature)

## Artifacts

### Foodify (`artifacts/foodify`)
A food recipe discovery and AI fusion web app built with React + Vite.

**Features:**
- Recipe discovery via MealDB API + 16,500+ Indian recipes from CSV dataset
- Search by name, ingredient, cuisine
- Diet filtering: All / Vegetarian / Vegan / Non-Vegetarian
- Indian recipes tab showing CSV-backed results
- Save favorites (stored in PostgreSQL)
- Recipe reviews and ratings
- AI-powered cuisine fusion dish generator with nutritional estimates
- Fusion history with nutrition display
- Ingredient browsing by category (multi-category cart with sessionStorage)
- User profiles (localStorage-based, 4-step setup)
- Digital Pantry: track available home ingredients, find recipes from pantry

**Pages:**
- `/` — Landing page
- `/signin`, `/signup` — Auth pages (localStorage simulation)
- `/home` — Main browse/search page
- `/recipes` — Recipe search results with diet filter + Indian food tab
- `/recipe/:id` — Recipe detail with reviews (supports mealdb-, indian-, indianfood- prefixes)
- `/favorites` — Saved recipes
- `/fusion` — AI fusion creator
- `/fusion/:id` — Fusion dish detail with nutritional info
- `/ingredients` — Ingredient browsing by category
- `/ingredients/:category` — Category-specific ingredient selection
- `/profile` — User profile view
- `/profile/setup` — 4-step profile setup
- `/pantry` — Digital pantry management with "Find Recipes" CTA

### API Server (`artifacts/api-server`)
Express 5 REST API serving favorites, reviews, fusion, and Indian food endpoints.

**Routes:**
- `GET/POST /api/favorites` — list and add favorites
- `DELETE /api/favorites/:id` — remove a favorite
- `GET/POST /api/reviews` — list and create reviews
- `GET /api/reviews/summary/:recipeId` — avg rating + count
- `POST /api/fusion/generate` — AI fusion dish generation (with nutrition)
- `GET /api/fusion/history` — list all fusion dishes
- `GET /api/indian-food/search?q=&ingredients=&diet=&limit=` — search Indian food CSV
- `GET /api/indian-food/recipe/:id` — get Indian food recipe by ID

**Key files:**
- `src/lib/indian-food-db.ts` — CSV parser and in-memory search for 16,500+ recipes
- `data/indianfood.csv` — Indian food dataset (must remain adjacent to `dist/`)

## Key Files

- `artifacts/foodify/src/lib/indian-food-api.ts` — Frontend client for Indian food API
- `artifacts/foodify/src/lib/recipe-search.ts` — Combined MealDB + static Indian recipe search
- `artifacts/foodify/src/data/indian-recipes.ts` — 25 hand-crafted static Indian recipes
- `artifacts/foodify/src/data/ingredients.ts` — Ingredient categories
- `artifacts/foodify/src/context/ingredients-cart.tsx` — Multi-category cart context
- `artifacts/foodify/src/context/user-profile.tsx` — User profile context (localStorage)
- `artifacts/foodify/src/context/pantry.tsx` — Pantry context (localStorage)
- `lib/db/src/schema/fusion.ts` — Fusion dishes table (includes nutrition text column)

## Important Notes

- Recipe ID format: `mealdb-{idMeal}`, `indian-{id}` (static), `indianfood-{srno}` (CSV API)
- Indian food CSV is at `artifacts/api-server/data/indianfood.csv` (adjacent to dist/ for `__dirname` path resolution)
- Diet values from CSV: "Vegetarian", "Non Vegetarian", "Vegan", "Diabetic Friendly"
- Fusion nutrition is stored as JSON text in `nutrition` column of `fusion_dishes` table
- No real authentication — localStorage/sessionStorage simulate sessions
