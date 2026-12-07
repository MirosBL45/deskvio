# Monorepo inicijalizacija

## Pregled

Faza 0, fajl 2/5 — grana `phase/00-setup`. Skelet monorepa sa tri paketa i zajedničkim alatima. Bez poslovne logike.

## Zahtevi

1. npm workspaces u korenu: `apps/web`, `apps/api`, `packages/shared` (overview pogl. 6).
2. `.nvmrc` + `engines` sa aktuelnom Node LTS verzijom (proveriti koja je LTS u trenutku rada); ista verzija kasnije u Dockerfile-u i CI-ju.
3. `packages/shared`: TS paket sa Zod-om kao jedinom runtime zavisnošću; build ili direktan TS import (izabrati rešenje koje radi i za Vite i za Node bez komplikacija — obrazložiti u Backend rezimeu).
4. `apps/web`: prazna Vite + React + TS aplikacija (samo „Deskvio" tekst), importuje nešto iz `shared` da se dokaže veza.
5. `apps/api`: prazna Express + TS aplikacija sa `GET /api/v1/health` → `{ status: "ok" }`, dev server sa watch-om (npr. `tsx watch`), importuje iz `shared`.
6. Zajednički `tsconfig.base.json` (strict), ESLint (flat config) i Prettier za ceo repo.
7. Root skripte: `dev` (web + api paralelno), `build`, `lint`, `typecheck`, `test` (Vitest radi i bez testova), `format`.
8. `.env.example` u `apps/api` i `apps/web` sa varijablama iz overview pogl. 28.1 (prazne vrednosti, komentari).
9. `README.md`: sekcija **Getting started** (Node verzija, `npm install`, `npm run dev`, portovi).
10. `.vscode/extensions.json` sa preporučenim ekstenzijama (ESLint, Prettier, Tailwind CSS, Prisma).

## Testiranje

1. `npm install` iz korena prolazi bez grešaka.
2. `npm run dev` podiže web (5173) i api (4000); `/api/v1/health` vraća `ok`.
3. `npm run lint`, `npm run typecheck`, `npm run build` prolaze.
4. Promena konstante u `shared` se vidi i u webu i u api-ju.

## Šta naučiti

1. Kako npm workspaces linkuju lokalne pakete (`node_modules` symlink) i zašto `shared` ne sme da zavisi od app-ova.
2. Razlika između `dependencies` i `devDependencies` u monorepu.

## Reference

1. @context/project-overview.md (pogl. 4, 6, 28.1)
2. @context/coding-standards.md (Monorepo)
