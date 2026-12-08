# Deskvio

Multi-tenant helpdesk and customer-support ticketing SaaS — a portfolio project built following the principles of a production application.

> Work in progress. Setup instructions, architecture overview, live demo link and screenshots will be added as the project is built.

## Stack

- **Web:** React, Vite, TypeScript, Tailwind CSS v4, shadcn/ui, TanStack Router, TanStack Query, Zustand, React Hook Form, Zod, react-i18next
- **API:** Node.js, Express, TypeScript, Prisma, PostgreSQL (Neon), Socket.io, Upstash Redis, Zod, OpenAPI/Swagger
- **Services:** Cloudflare R2, Resend, Stripe (test mode), Anthropic Claude API
- **Tooling:** npm workspaces monorepo, Docker Compose, Vitest, Supertest, Playwright, GitHub Actions

## Getting started

### Requirements

- **Node.js 26 (LTS)** — the exact major version is in [`.nvmrc`](.nvmrc). `npm install` refuses other versions (`engine-strict`).

### Install and run

```bash
npm install
npm run dev
```

`npm run dev` starts both apps in parallel:

| App | URL                   | Check                                             |
| --- | --------------------- | ------------------------------------------------- |
| Web | http://localhost:5173 | page shows "Deskvio"                              |
| API | http://localhost:4000 | `GET /api/v1/health` returns `{ "status": "ok" }` |

### Environment variables

Copy `apps/api/.env.example` to `apps/api/.env` and `apps/web/.env.example` to `apps/web/.env`. Secrets belong only in `apps/api`; every `VITE_*` variable is public.

### Scripts (run from the repository root)

| Command             | What it does                                |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | web + API in watch mode                     |
| `npm run build`     | production build of all workspaces          |
| `npm run lint`      | ESLint for the whole repository             |
| `npm run typecheck` | TypeScript check of all workspaces          |
| `npm run test`      | Vitest (all workspaces)                     |
| `npm run format`    | Prettier write (`format:check` only checks) |

### Repository layout

| Path              | Contents                                               |
| ----------------- | ------------------------------------------------------ |
| `apps/web`        | React + Vite SPA                                       |
| `apps/api`        | Express REST API (`/api/v1`)                           |
| `packages/shared` | Zod schemas, constants and types shared by web and API |
