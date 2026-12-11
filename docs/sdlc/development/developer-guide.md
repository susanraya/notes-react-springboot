# Developer Guide

> Maintained by QuorQ AI SDLC. Text between `sdlc:auto` markers is regenerated; anything outside them is yours and is kept.

<!-- sdlc:auto:start status -->
_Up to date._
<!-- sdlc:auto:end status -->

<!-- sdlc:auto:start source -->
Generated from commit `0210813` · model `claude-sonnet-5`
<!-- sdlc:auto:end source -->

<!-- sdlc:auto:start overview -->
This repository holds two generated applications for a simple, local, no-login notes app: a Vite + React 19 single-page frontend (approved design, currently running on seeded sample data with a typed OpenAPI-generated API client) and a Spring Boot 4.1 (Java 21, Maven) backend that at this point only exposes a health check — no notes-domain architecture has been approved or built yet. The backend defaults to an in-memory H2 database when no DATABASE_URL is set, with PostgreSQL 16 as the approved production database (started here via docker-compose). The frontend communicates with the backend through a generated openapi-fetch client (src/api/client.ts, src/api/schema.ts) regenerated from the backend's OpenAPI document.
<!-- sdlc:auto:end overview -->

<!-- sdlc:auto:start prerequisites -->
- Node.js (for Vite 6 / npm scripts)
- npm
- Java 21 JDK
- Docker and Docker Compose (for the PostgreSQL service in docker-compose.yml)
<!-- sdlc:auto:end prerequisites -->

<!-- sdlc:auto:start setup -->
1. cd frontend && npm install
2. (optional) docker compose up -d db — starts PostgreSQL 16 on localhost:5432 if you want the backend to use Postgres instead of its H2 fallback
3. cd backend && sh mvnw spring-boot:run — starts the Spring Boot API (defaults to HOST=0.0.0.0, PORT=8000; falls back to in-memory H2 if no DATABASE_URL is set)
4. cd frontend && npm run dev — starts the Vite dev server for the frontend, pointing at http://localhost:8000 by default (overridable via VITE_API_BASE_URL)
<!-- sdlc:auto:end setup -->

<!-- sdlc:auto:start run -->
| Name | Command | Description |
|---|---|---|
| frontend dev | `npm run dev` | Runs the Vite dev server for the React app |
| frontend build | `npm run build` | Bundles the frontend with Vite (does not typecheck) |
| frontend preview | `npm run preview` | Serves the production build locally |
| backend run | `sh mvnw spring-boot:run` | Starts the Spring Boot API from backend/ |
| db up | `docker compose up -d` | Starts the PostgreSQL 16 service defined in docker-compose.yml |
| gen:api | `npm run gen:api` | Runs the backend's OpenApiExport test to produce openapi.json, then regenerates frontend/src/api/schema.ts with openapi-typescript |
<!-- sdlc:auto:end run -->

<!-- sdlc:auto:start structure -->
| Path | Purpose |
|---|---|
| `frontend/` | Vite + React 19 SPA: approved screens running on seeded sample data |
| `frontend/src/api` | Generated OpenAPI client (client.ts) and types (schema.ts); not hand-edited |
| `frontend/src/blocks` | Reusable UI building blocks (forms, tables, lists, pages, theme) |
| `frontend/src/lib` | App utilities: API base URL/session handling (api.ts), icons, navigation, UI primitives |
| `frontend/e2e` | Playwright end-to-end specs and support helpers |
| `backend/` | Spring Boot 4.1 (Java 21, Maven) API; currently only exposes /health |
| `backend/src/main/java/app` | Application entry point, health controller, web config, database URL post-processor, stub classes |
| `backend/src/test/java/app` | Unit tests and the OpenApiExport test used to generate the OpenAPI document |
| `backend/docker` | HealthCheck.java used by the Dockerfile's container healthcheck (no curl/wget in the image) |
| `.devcontainer` | Dev container configuration for this repo |
| `.quorq` | Quorq AI SDLC platform metadata (handoff.json) |
<!-- sdlc:auto:end structure -->

<!-- sdlc:auto:start conventions -->
- The backend's only real endpoint today is GET /health; everything else is a stub pending an approved architecture
- The frontend's typed API client (src/api/client.ts, src/api/schema.ts) is generated via npm run gen:api from the backend's OpenAPI document and should not be hand-edited
- Backend database selection is driven by DATABASE_URL (see DatabaseUrlEnvironmentPostProcessor); absence falls back to in-memory H2
- Backend formatting/linting enforced via Spotless (Google Java Format) and Checkstyle (checkstyle.xml)
- Frontend formatting/linting enforced via Prettier and ESLint (eslint.config.js)
- Frontend unit tests (Vitest) live beside the components they test; Playwright e2e specs live under frontend/e2e/
- Test reports are written as JUnit XML to reports/junit/ for the platform's test dashboard
- Docker image runs as an unprivileged user and uses a custom Java-based healthcheck binary (no curl/wget in the runtime image)
<!-- sdlc:auto:end conventions -->

<!-- sdlc:auto:start testing -->
| Name | Command | Description |
|---|---|---|
| frontend unit tests | `npm test` | Runs Vitest component tests under frontend/src |
| frontend e2e install | `npm run test:e2e:install` | Installs the Chromium browser Playwright needs |
| frontend e2e tests | `npm run test:e2e` | Runs Playwright specs from frontend/e2e; builds/boots both backend and frontend locally unless E2E_BASE_URL is set |
| frontend lint | `npm run lint` | Runs ESLint over the frontend app |
| backend tests | `sh mvnw test` | Runs backend unit/integration tests with Maven |
| backend style checks | `sh mvnw checkstyle:check spotless:check` | Verifies backend code against Checkstyle and Spotless formatting rules |
| backend format | `sh mvnw spotless:apply` | Auto-formats backend Java code with Spotless |
<!-- sdlc:auto:end testing -->

<!-- sdlc:auto:start troubleshooting -->
| Problem | Solution |
|---|---|
| Frontend build succeeds but code has type errors | npm run build does not typecheck; run npm run typecheck (tsc --noEmit) separately to catch type issues |
| Backend fails to start with a database error | Check whether DATABASE_URL is set correctly; omit it to let the app fall back to the in-memory H2 database, or run docker compose up -d to provide the PostgreSQL 16 service |
| Playwright e2e tests are flaky or fail under load | The config runs with a single worker and one retry by default to account for sandboxed/limited-CPU environments; ensure no other process is competing for the backend's port 8000 or frontend's port 4173 |
| Frontend can't reach the backend | Set VITE_API_BASE_URL (defaults to http://localhost:8000) and ensure the backend is running on that host/port |
<!-- sdlc:auto:end troubleshooting -->
