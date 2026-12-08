# Current Feature: Docker za lokalnu bazu i Redis

## Status

Completed

## Faza i grana

<!-- npr. Faza 0, 1/5 — grana phase/00-setup -->
Faza 0, 3/5 — grana phase/00-setup (već postoji, nastavlja se na njoj)

## Goals

1. Uputstvo za vlasnika, korak po korak: instalacija Docker Desktop-a na Windows-u (WSL 2 backend), provera (`docker --version`, `docker run hello-world`), i po jedna rečenica šta je image, container i volume.
2. `docker-compose.yml` u korenu:
   1. `postgres` (aktuelna stabilna major verzija), named volume za podatke, healthcheck, port 5432;
   2. inicijalizacija dve baze: `deskvio` (razvoj) i `deskvio_test` (testovi);
   3. `redis` + Upstash-kompatibilan HTTP proxy (proveriti aktuelni image, npr. serverless-redis-http), da `@upstash/redis` lokalno radi kroz REST isto kao u produkciji.
3. Prisma u `apps/api`: init, konekcija na lokalni Postgres (`DATABASE_URL`, `DIRECT_URL`), Prisma client singleton u `src/lib/db.ts`, prazna šema bez modela (modeli stižu u 02-01).
4. `src/lib/redis.ts` sa Upstash klijentom (lokalno ka proxy-ju).
5. Root skripte: `db:up`, `db:down`, `db:migrate`, `db:status`, `db:studio`, `db:reset` (samo lokalno).
6. Health endpoint proširen: proverava bazu (`SELECT 1`) i Redis (`PING`); vraća 503 ako nešto ne radi.
7. README: sekcija **Local services (Docker)** sa komandama i rešavanjem čestih problema (port zauzet, Docker Desktop nije pokrenut).

## Notes

1. Vlasnik je davno malo radio sa Docker-om i slabo se seća — sve što on pokreće ide korak po korak, sa proverom posle svakog koraka; ne ide se dalje dok ne potvrdi (`ai-interaction.md`, sekcija Docker).
2. Rezerva za Redis: ako HTTP proxy ne radi pouzdano → besplatna Upstash dev baza, ali tek posle pitanja vlasniku.
3. Kroz Context7 proveriti: aktuelnu Prisma verziju i konvencije (generator, `prisma.config.ts`, driver adapter), `@upstash/redis` klijent, aktuelni Postgres major i proxy image. Verzije se pinuju tačno, kao u 00-02.
4. Nove env varijable (`DATABASE_URL`, `DIRECT_URL`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`) idu u Zod validaciju env-a i u `.env.example` sa lokalnim vrednostima/komentarima.
5. `db:reset` je samo za lokalni razvoj; šema se menja isključivo kroz `prisma migrate dev` (coding-standards, Baza).
6. Testiranje:
   1. `docker compose up -d` → oba servisa `healthy` (`docker compose ps`);
   2. `/api/v1/health` → `ok` sa bazom i Redis-om; zaustaviti Postgres → health vraća 503;
   3. `npm run db:studio` otvara Prisma Studio nad lokalnom bazom;
   4. `docker compose down` pa `up` → podaci ostaju (volume);
   5. build, lint, typecheck i testovi prolaze.
7. Šta naučiti: image vs container vs volume i zašto baza mora imati volume; zašto Upstash koristi REST umesto TCP konekcije (serverless) i kako proxy to oponaša lokalno.
8. Reference: overview pogl. 4 (stack), 23.8 (health), 28.1 (env), 30.1 (lokalno okruženje); `coding-standards.md` (Baza, Backend 7).
9. Iz `todo.md` nijedan odloženi zadatak nema okidač u ovom feature-u.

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

### Utorak, 08.12.2026. | 20:30 — Docker za lokalnu bazu i Redis (Faza 0, 3/5)

1. Vlasnik je korak po korak instalirao WSL 2 i Docker Desktop. Prvo pokretanje je palo jer na sistemskom disku nije bilo slobodnog prostora; posle čišćenja npm keša Docker radi, a podaci ostaju na sistemskom disku jer je tamo sada više mesta.
2. Lokalni servisi rade kroz Docker Compose: Postgres 18 (ista major verzija kao Neon) sa bazama za razvoj i testove, Redis i Upstash-kompatibilan REST proxy. Svi imaju healthcheck, portovi su dostupni samo sa lokalne mašine, a podaci su u named volume-ima.
3. Uvedena je Prisma 7.10.1 (stabilna; Prisma 8 je još RC) sa driver adapterom za Postgres, praznom šemom i generisanim client-om van git-a; client se generiše posle instalacije. Uveden je i Upstash klijent.
4. Health proverava bazu i Redis sa timeout-om i vraća 503 ako nešto ne radi; posle povratka servisa sam se oporavlja.
5. Root skripte za lokalne servise i bazu (gore, dole, migracija, generisanje, status, Studio, reset), sa prosleđivanjem argumenata do Prisme. README ima sekciju o lokalnim servisima i rešavanju čestih problema.
6. Usput ispravljeno: prazne env vrednosti se tretiraju kao nepostavljene; dev API koristi Node-ov watch umesto tsx watch-a (zaglavljivao se pod concurrently na Node 26, zapisano u hard-features); ranjiva zavisnost Prisma CLI-ja podignuta kroz override (0 ranjivosti); Prisma install skripte odobrene.
7. Container Tools dodat u preporučene VS Code ekstenzije.
8. Provereno: servisi healthy, health ok i 503 kad Postgres ili proxy ne rade, podaci ostaju posle gašenja i ponovnog podizanja, Prisma Studio radi (vlasnik je proverio health i Studio u browseru). Build, lint, typecheck, testovi i format prolaze. Status migracija javlja grešku dok ne postoji prva migracija (modeli stižu u 02-01), što je očekivano.
