# Current Feature: Monorepo inicijalizacija

## Status

Completed

## Faza i grana

<!-- npr. Faza 0, 1/5 — grana phase/00-setup -->
Faza 0, 2/5 — grana phase/00-setup (već postoji, nastavlja se na njoj)

## Goals

1. npm workspaces u korenu: `apps/web`, `apps/api`, `packages/shared` (overview pogl. 6).
2. `.nvmrc` + `engines` sa aktuelnom Node LTS verzijom (proverena u trenutku rada); ista verzija kasnije ide u Dockerfile i CI.
3. `packages/shared`: TS paket sa Zod-om kao jedinom runtime zavisnošću; build ili direktan TS import — rešenje koje radi i za Vite i za Node bez komplikacija, obrazloženo u Backend rezimeu.
4. `apps/web`: prazna Vite + React + TS aplikacija (samo „Deskvio" tekst) koja importuje nešto iz `shared`.
5. `apps/api`: prazna Express + TS aplikacija sa `GET /api/v1/health` → `{ status: "ok" }`, dev server sa watch-om (npr. `tsx watch`), importuje iz `shared`.
6. Zajednički `tsconfig.base.json` (strict), ESLint (flat config) i Prettier za ceo repo.
7. Root skripte: `dev` (web + api paralelno), `build`, `lint`, `typecheck`, `test` (Vitest prolazi i bez testova), `format`.
8. `.env.example` u `apps/api` i `apps/web` sa varijablama iz overview pogl. 28.1 (prazne vrednosti, komentari).
9. `README.md` sa sekcijom **Getting started** (Node verzija, `npm install`, `npm run dev`, portovi).
10. `.vscode/extensions.json` sa preporučenim ekstenzijama (ESLint, Prettier, Tailwind CSS, Prisma).
11. Bez poslovne logike.

## Notes

1. Testiranje: `npm install` iz korena bez grešaka; `npm run dev` podiže web (5173) i api (4000), `/api/v1/health` vraća `ok`; `npm run lint`, `npm run typecheck`, `npm run build` prolaze; promena konstante u `shared` se vidi i u webu i u api-ju.
2. Šta naučiti: kako npm workspaces linkuju lokalne pakete (`node_modules` symlink) i zašto `shared` ne sme da zavisi od app-ova; razlika između `dependencies` i `devDependencies` u monorepu.
3. Reference: overview pogl. 4 (stack), 6 (struktura monorepa), 28.1 (env varijable); `coding-standards.md` (Monorepo, TypeScript, Kvalitet).
4. Verzije paketa (Vite, React, Express, Zod, TypeScript, ESLint, Prettier, Vitest, tsx) se biraju i pinuju posle provere kroz Context7 (overview pogl. 4, AGENTS.md pravilo 5); posebno proveriti Express 4 vs 5 (async greške, coding-standards Backend 4) i Zod verziju.
5. Dizajn ekran nije potreban — web prikazuje samo tekst „Deskvio"; Tailwind, router, i18n i ostalo dolaze u 00-05, pino/helmet/env validacija u 00-04, Docker u 00-03.
6. Iz `todo.md` nijedan odloženi zadatak nema okidač u ovom feature-u.

## History

<!-- Zapis po feature-u, od najstarijeg ka najnovijem. Format naslova:
### Ponedeljak, 07.12.2026. | 14:30 — Naziv feature-a (Faza N, X/Y)
Bez naziva fajlova u tekstu. -->

### Ponedeljak, 07.12.2026. | 20:55 — Dizajn referenca i radna pravila (Faza 0, 1/5)

1. Napravljena je grana faze 0 od ažurnog develop-a.
2. Napisana je Node skripta bez zavisnosti koja raspakuje dvostruki bundle iz Claude Design-a (base64 + gzip u JSON-u) i snima 123 čitljiva ekrana, bez dc-runtime-a i fontova. Dc sintaksa šablona je ostavljena netaknuta.
3. Deset originala je premešteno pod ASCII nazive i i dalje se otvara u pregledaču. Privremeni folder izvoza je obrisan.
4. Napisane su beleške dizajna:
   1. indeks 123 ekrana sa rutama;
   2. potvrda tokena iz pogl. 26 i dodatne boje sa predlogom naziva tokena;
   3. tipografija, radijusi, senke, breakpoint-i i visine kontrola;
   4. inventar komponenti za 01-01 i logo;
   5. šta dizajn ne pokriva i placeholder linkovi.
5. Zabeleženo je 12 odstupanja dizajna od overview-a (cena po agentu, domen, veličine i tipovi fajlova, kanal tiketa, dodatne SLA opcije, AI kvote, KB i kategorije, pravila lozinke, naplata, maintenance). Odluka vlasnika: sve ostaje po overview-u.
6. Nijedna komponenta ni stranica nije napravljena. Build, lint, typecheck i testovi nisu pokrenuti jer projekat još nema npm komande (uvodi ih 00-02).

### Utorak, 08.12.2026. | 13:06 — Monorepo inicijalizacija (Faza 0, 2/5)

1. Postavljen je monorepo sa tri workspace-a (web, api, shared), zajedničkom strogom TypeScript konfiguracijom, ESLint-om sa type-checked pravilima i Prettier-om; verzije su proverene i tačno pinovane.
2. Node 26 (Active LTS) je obavezan za projekat. Vlasnik je instalirao nvm-windows u shim modu, pa projekat automatski koristi Node 26, a ostali projekti ostaju na Node 24.
3. TypeScript je ostao na 6.0 jer typescript-eslint još ne podržava verziju 7.
4. Shared paket se ne build-uje; web i dev API ga čitaju direktno iz izvornog koda, a produkcioni build API-ja ga ugrađuje u bundle (tsdown).
5. API ima health endpoint i minimalnu Zod validaciju env-a; web prikazuje naziv aplikacije iz shared paketa.
6. Dodati su primeri env fajlova sa svim varijablama, uputstvo za pokretanje u README-u, preporučene VS Code ekstenzije i LF kraj linija za ceo repo. Prettier preskače context dokumente i šablon PR-a.
7. npm install-skripta esbuild-a je eksplicitno odobrena (novi npm mehanizam allowScripts).
8. Build, lint, typecheck, testovi (bez testova, prolaze) i provera formatiranja prolaze na Node 26; vlasnik je proverio web i health u browseru.
