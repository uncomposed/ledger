# @ledger/web

Next.js 14 App Router client for the Ledger control surface. It consumes shared contracts and (soon) the Fastify API.

## Scripts
- `pnpm dev` – start the dev server on http://localhost:3000
- `pnpm build` – production build
- `pnpm lint` – Next.js ESLint configuration

## Environment
Set `NEXT_PUBLIC_API_BASE_URL` if the API is not reachable at `http://localhost:4000`.

## Data Flow
1. Server component `app/page.tsx` calls `fetchRoadmap()` from `src/lib/roadmap.ts`.
2. `fetchRoadmap` hits the Fastify API (`/roadmap`) and validates the payload with `@ledger/contracts`.
3. If the API is down, the page renders using the shared default copy so the UI still loads.

See the root README for full stack instructions.
