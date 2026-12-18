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
- **Docker Desktop** (on Windows with the WSL 2 backend) — runs the local PostgreSQL and Redis, see [Local services (Docker)](#local-services-docker).

### Install and run

```bash
npm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env
npm run db:up
npm run dev
```

`npm install` also generates the Prisma client (`postinstall`). `npm run dev` starts both apps in parallel:

| App      | URL                        | Check                                                                    |
| -------- | -------------------------- | ------------------------------------------------------------------------ |
| Web      | http://localhost:5173      | page shows "Deskvio"                                                     |
| API      | http://localhost:4000      | `GET /api/v1/health` returns `"status": "ok"` for the database and Redis |
| API docs | http://localhost:4000/docs | Swagger UI; the raw OpenAPI document is at `/docs.json`                  |

### Environment variables

`apps/api/.env.example` already contains working values for the local Docker services. Secrets belong only in `apps/api`; every `VITE_*` variable is public. The API refuses to start when a required variable is missing or invalid, and prints which one.

- `WEB_ORIGIN` must be the exact URL of the web app: CORS and the origin check reject `POST`/`PUT`/`PATCH`/`DELETE` requests from any other origin (`403 ORIGIN_NOT_ALLOWED`).
- `TRUST_PROXY_HOPS` is the number of proxies in front of the API (`0` locally). It decides how `req.ip` is read from `X-Forwarded-For`; a wrong value lets clients spoof their IP or makes all clients share the proxy's IP.

### Scripts (run from the repository root)

| Command             | What it does                                |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | web + API in watch mode                     |
| `npm run build`     | production build of all workspaces          |
| `npm run lint`      | ESLint for the whole repository             |
| `npm run typecheck` | TypeScript check of all workspaces          |
| `npm run test`      | Vitest (all workspaces)                     |
| `npm run format`    | Prettier write (`format:check` only checks) |

## Local services (Docker)

[`docker-compose.yml`](docker-compose.yml) runs everything the API needs locally:

| Service      | Port (localhost only) | Purpose                                                                   |
| ------------ | --------------------- | ------------------------------------------------------------------------- |
| `postgres`   | 5432                  | PostgreSQL 18 with two databases: `deskvio` (development), `deskvio_test` |
| `redis`      | — (internal)          | Redis used by the proxy below                                             |
| `redis-http` | 8079                  | Upstash-compatible REST proxy, so `@upstash/redis` works as in production |

Data lives in named Docker volumes, so it survives `db:down` / `db:up`.

| Command               | What it does                                                         |
| --------------------- | -------------------------------------------------------------------- |
| `npm run db:up`       | start the services and wait until they are healthy                   |
| `npm run db:down`     | stop and remove the containers (volumes and data stay)               |
| `npm run db:migrate`  | create and apply a migration from `schema.prisma` (development only) |
| `npm run db:generate` | regenerate the Prisma client — run it after every schema change      |
| `npm run db:status`   | show which migrations are applied                                    |
| `npm run db:studio`   | open Prisma Studio for the local database                            |
| `npm run db:reset`    | **local only:** drop the database and re-apply all migrations        |

`docker compose ps` shows the state of each service (`healthy` when ready).

### Troubleshooting

- **`error during connect` / `Cannot connect to the Docker daemon`** — Docker Desktop is not running. Start it and wait until it says _Engine running_, then repeat the command.
- **`port is already allocated` / `address already in use`** — another program uses the port (often a locally installed PostgreSQL on 5432). Stop that program (`Get-NetTCPConnection -LocalPort 5432` in PowerShell shows the process id), or change the left side of the port mapping in `docker-compose.yml` and the port in `apps/api/.env`.
- **`deskvio_test` does not exist** — the init script runs only when the volume is empty. Remove the volume with `docker compose down -v` (this **deletes all local data**) and run `npm run db:up` again.
- **Health returns 503** — `docker compose ps` shows which service is not `healthy`; `docker compose logs postgres` (or `redis-http`) shows why.

### Repository layout

| Path              | Contents                                               |
| ----------------- | ------------------------------------------------------ |
| `apps/web`        | React + Vite SPA                                       |
| `apps/api`        | Express REST API (`/api/v1`)                           |
| `packages/shared` | Zod schemas, constants and types shared by web and API |
| `docker`          | init scripts for the local Docker services             |
