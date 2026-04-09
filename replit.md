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
- Recipe discovery via MealDB API
- Search by name, ingredient, cuisine
- Save favorites (stored in PostgreSQL)
- Recipe reviews and ratings
- AI-powered cuisine fusion dish generator
- Fusion history

**Pages:**
- `/` — Landing page
- `/signin`, `/signup` — Auth pages
- `/home` — Main browse/search page
- `/recipes` — Recipe search results
- `/recipe/:id` — Recipe detail with reviews
- `/favorites` — Saved recipes
- `/fusion` — AI fusion creator
- `/fusion/:id` — Fusion dish detail

### API Server (`artifacts/api-server`)
Express 5 REST API serving favorites, reviews, and fusion endpoints.

**Routes:**
- `GET/POST /api/favorites` — list and add favorites
- `DELETE /api/favorites/:id` — remove a favorite
- `GET/POST /api/reviews` — list and create reviews
- `GET /api/reviews/summary/:recipeId` — avg rating + count
- `POST /api/fusion/generate` — AI-generate a fusion dish
- `GET /api/fusion/history` — past fusion dishes

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Database Schema

- `favorites` — saved recipes (recipeId, recipeName, recipeImage, recipeSource, cuisine)
- `reviews` — recipe reviews (recipeId, authorName, rating 1-5, comment)
- `fusion_dishes` — AI-generated fusion recipes (name, description, cuisine1, cuisine2, ingredients JSON, instructions, tips)

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
