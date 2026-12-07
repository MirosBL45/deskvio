# Docker za lokalnu bazu i Redis

## Pregled

Faza 0, fajl 3/5 — grana `phase/00-setup`. Lokalni Postgres i Redis kroz Docker Compose, plus povezivanje Prisme. **Vlasnik je davno malo radio sa Docker-om, slabo se seća** — sve se radi korak po korak (`ai-interaction.md`, sekcija Docker).

## Zahtevi

1. Uputstvo za vlasnika, korak po korak: instalacija Docker Desktop-a na Windows-u (WSL 2 backend), provera (`docker --version`, `docker run hello-world`), i šta je image, container i volume — po jedna rečenica.
2. `docker-compose.yml` u korenu:
   1. `postgres` (aktuelna stabilna major verzija), named volume za podatke, healthcheck, port 5432;
   2. inicijalizacija dve baze: `deskvio` (razvoj) i `deskvio_test` (testovi);
   3. `redis` + **Upstash-kompatibilan HTTP proxy** (proveriti aktuelni image, npr. serverless-redis-http), da `@upstash/redis` lokalno radi kroz REST isto kao u produkciji. Ako proxy ne radi pouzdano → rezerva je besplatna Upstash dev baza (pitati vlasnika).
3. Prisma u `apps/api`: init, konekcija na lokalni Postgres (`DATABASE_URL`, `DIRECT_URL`), Prisma client singleton u `src/lib/db.ts`, prazna šema (bez modela — modeli stižu u 02-01). Proveriti aktuelnu Prisma verziju i konvencije (generator, config fajl, driver adapter) kroz Context7.
4. `src/lib/redis.ts` sa Upstash klijentom (lokalno ka proxy-ju).
5. Root skripte: `db:up`, `db:down`, `db:migrate`, `db:status`, `db:studio`, `db:reset` (samo lokalno).
6. Health endpoint proširen: proverava bazu (`SELECT 1`) i Redis (`PING`); vraća 503 ako nešto ne radi.
7. README: sekcija **Local services (Docker)** sa komandama i rešavanjem čestih problema (port zauzet, Docker Desktop nije pokrenut).

## Testiranje

1. `docker compose up -d` → oba servisa `healthy` (`docker compose ps`).
2. `/api/v1/health` → `ok` sa bazom i Redis-om; zaustaviti Postgres → health vraća 503.
3. `npm run db:studio` otvara Prisma Studio nad lokalnom bazom.
4. `docker compose down` pa `up` → podaci ostaju (volume).

## Šta naučiti

1. Image vs container vs volume; zašto baza mora imati volume.
2. Zašto Upstash koristi REST umesto TCP konekcije (serverless okruženja) i kako proxy to oponaša lokalno.

## Reference

1. @context/project-overview.md (pogl. 4, 30.1)
