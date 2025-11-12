# Ledger Monorepo

Environment-first relational lists with outsourcing hooks. This repo houses the Next.js web surface, Fastify API, Prisma schema, and shared contracts.

## Prerequisites
- Node 18+
- pnpm 9 (root `package.json` pins the version, run `corepack enable` if needed)
- Docker Desktop (for Postgres via Compose)

## Local Development
1. Install deps: `pnpm install`
2. Start Postgres: `docker compose -f ops/docker-compose.yml up -d`
3. Run migrations (creates schema + Prisma client):
   ```bash
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ledger" pnpm --filter @ledger/prisma run migrate:dev
   ```
4. Seed demo data (environment, locations, tasks, inventory):
   ```bash
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ledger" pnpm --filter @ledger/prisma run seed
   ```
5. Start the API (Fastify on port 4000) in its own terminal:
   ```bash
   cd services/api
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ledger" pnpm dev
   ```
6. Start the web app (Next.js on port 3000) in a second terminal:
   ```bash
   pnpm --filter @ledger/web dev
   ```
   Or run both processes via Turbo (still requires `DATABASE_URL` in the shell):
   ```bash
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/ledger" pnpm dev
   ```

## Packages
- `apps/web`: Next.js 14 (App Router) web console.
- `services/api`: Fastify service exposing health + roadmap endpoints (more domains coming).
- `packages/prisma`: Prisma schema, migrations, and reusable client wrapper.
- `packages/contracts`: Zod schemas + shared payloads for API/web parity.

## Useful Scripts
- `pnpm dev` → runs Turbo dev pipeline (web/API once we add tasks per package).
- `pnpm lint` → Next.js ESLint through Turbo.
- `pnpm --filter @ledger/api dev` → API in watch mode with tsx.
- `pnpm db:migrate` → wrapper for `pnpm --filter @ledger/prisma run migrate:dev`.
- `pnpm db:seed` → wrapper for `pnpm --filter @ledger/prisma run seed`.

## Environment Variables
| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Required for Prisma + API. Points to the Postgres instance (see step 2).
| `NEXT_PUBLIC_API_BASE_URL` | Optional. Defaults to `http://localhost:4000`. Set when deploying web + API separately.
| `NEXT_PUBLIC_APP_URL` | Optional. Base URL for the Next.js app (used by server components to call `/api/*`). Defaults to `http://localhost:3000`.
| `NEXT_PUBLIC_DEMO_ENV_SLUG` | Optional. Defaults to `demo-home`. Used by the capture/task forms to target the seeded environment.

## Demo Flow
1. Run `pnpm db:seed` (with `DATABASE_URL` set) to populate the `demo-home` environment.
2. Start the API and web app (steps 5–6 above).
3. Visit `/captures` and submit the “Quick capture” form — it POSTs through the server action to Fastify and the list revalidates automatically.
4. Visit `/tasks` and create a task via the form using newline-separated steps. The page revalidates to show the new entry.
5. Inventory and approvals pages read directly from the seeded demo data so you can showcase the environment-first workflow end-to-end.

## Docker
Use `docker compose -f ops/docker-compose.yml up -d` to start Postgres, and `... down` to stop. Volume `pgdata` persists data between restarts.
