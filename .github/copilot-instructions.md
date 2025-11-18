# Copilot Instructions for TesZ (NestJS + Vue 3 + PostgreSQL)

## Project Overview
- **Monorepo** with `backend` (NestJS, TypeORM, PostgreSQL) and `frontend` (Vue 3, Vite, TypeScript).
- **Dockerized**: All services (frontend, backend, db) are orchestrated via `docker-compose.yml`.
- **Backend**: REST API for `items` with endpoint-level caching and auto-seeding of 50,000+ items on startup if needed.
- **Frontend**: Vue 3 SPA, built and served via Vite.

## Key Workflows
- **Start all services**: `docker-compose up --build`
- **Backend dev**: `cd backend && npm run start:dev` (NestJS hot-reload)
- **Frontend dev**: `cd frontend && npm run dev` (Vite dev server)
- **Backend build/test**: `npm run build`, `npm run test`, `npm run lint`
- **Frontend build**: `npm run build` (uses `vue-tsc` for type checking)

## Architecture & Patterns
- **Backend**:
  - Uses NestJS modules: see `backend/src/items/` for example (controller, service, DTO, entity).
  - Data access via TypeORM, PostgreSQL connection configured by env vars in `docker-compose.yml`.
  - On startup, `ItemsService` seeds the DB with at least 50,000 items if not present.
  - Endpoint caching via `@UseInterceptors(CacheInterceptor)`.
- **Frontend**:
  - Vue 3 SFCs with `<script setup>` syntax (see `src/components/HelloWorld.vue`).
  - TypeScript support via `vue-tsc` and Volar plugin (see `frontend/README.md`).

## Conventions & Integration
- **API endpoint**: `/items?limit=100&offset=0` (see `items.controller.ts`).
- **DB credentials**: Set in `docker-compose.yml` and passed to backend as env vars.
- **No custom test or lint config**: Uses standard NestJS and Vite setups.
- **Seeding logic**: Only in backend, auto-triggered on module init (see `items.service.ts`).

## Examples
- To fetch items: `GET /items?limit=10&offset=0` (returns array of items).
- To extend backend: add new module under `backend/src/`, register in `app.module.ts`.
- To extend frontend: add new Vue SFC in `frontend/src/components/` and import in `App.vue`.

## References
- `docker-compose.yml`: Service orchestration, env vars
- `backend/src/items/`: Example of module structure and patterns
- `frontend/README.md`: Editor and TS setup for Vue

---
For more, see each package's `README.md` and Dockerfiles. Update this file if project structure or conventions change.
