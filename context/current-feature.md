# Current Feature: API osnova

## Status

Completed

## Faza i grana

<!-- npr. Faza 0, 1/5 — grana phase/00-setup -->
Faza 0, 4/5 — grana phase/00-setup (već postoji, nastavlja se na njoj)

## Goals

1. `src/config/env.ts`: Zod šema env-a (overview pogl. 28.1, za sada samo varijable koje se koriste); server ne startuje uz neispravan env i ispisuje koja varijabla fali.
2. Podela `app.ts` (Express app, bez `listen`) i `server.ts` (http server) — da Supertest testira app bez porta.
3. Middleware: `helmet`, `cors` (samo `WEB_ORIGIN`, `credentials: true`), JSON body sa limitom veličine, `cookie-parser`, request ID, pino HTTP logger (bez tela zahteva i kolačića u logu).
4. `packages/shared/src/error-codes.ts`: početni kodovi (`VALIDATION_ERROR`, `NOT_FOUND`, `INTERNAL_ERROR`, `RATE_LIMITED`…).
5. `AppError(code, status, details?)` + centralni error handler (format iz overview pogl. 23.3) + 404 handler za nepostojeće rute.
6. `validate({ body, params, query })` middleware sa Zod-om; greške → `VALIDATION_ERROR` sa `details` (polje + kod).
7. `originCheck` middleware za POST/PUT/PATCH/DELETE (overview pogl. 9.6).
8. OpenAPI: biblioteka za Zod → OpenAPI kompatibilna sa korišćenom Zod verzijom (izbor obrazložen), registry, generisanje dokumenta, Swagger UI na `/docs`, JSON na `/docs.json`. Health endpoint dokumentovan kao prvi primer.
9. Vitest + Supertest setup u `apps/api`; test helper koji pravi app.
10. Modul obrazac (routes → controller → service) prikazan na health modulu.
11. `trust proxy` iz `TRUST_PROXY_HOPS` (overview pogl. 28, stavka 12): `req.ip` je jedini izvor IP adrese za rate limit-e; nikad ručno čitanje `X-Forwarded-For`.

## Notes

1. Polazno stanje iz 00-02/00-03: `app.ts` i `server.ts` su već razdvojeni, `config/env.ts` ima minimalnu Zod validaciju (sa tretiranjem praznih vrednosti kao nepostavljenih), health modul već ima routes/controller/service i proverava bazu i Redis. Ovaj feature to proverava i dopunjuje, ne piše ispočetka.
2. Kroz Context7 proveriti:
   1. kako aktuelna Express verzija hvata async greške (Express 5 automatski; ako je 4 — wrapper, usklađeno za ceo projekat);
   2. kako Express tumači broj hop-ova u `trust proxy`;
   3. helmet, cors, cookie-parser, pino/pino-http, Vitest i Supertest (aktuelne verzije i API);
   4. biblioteku za Zod → OpenAPI i kompatibilnost sa korišćenom Zod verzijom, plus Swagger UI za Express.
3. Verzije se pinuju tačno, kao u 00-02 i 00-03.
4. Helmet (CSP) može da blokira Swagger UI na `/docs` — proveriti i podesiti samo za tu rutu ako treba.
5. Kodovi grešaka žive u `packages/shared` (bez runtime zavisnosti osim Zod-a); `AppError` prima samo kod iz te liste, nikad slobodan string.
6. Format greške: `{ "error": { "code", "details"? } }`; `details` samo za validacione greške; nikad stack ni interna poruka; neočekivane greške se loguju (pino) i vraćaju kao `INTERNAL_ERROR`.
7. Logovanje isključivo kroz pino (bez `console.log`), bez tela zahteva, kolačića, tokena i ličnih podataka.
8. Nove env varijable (npr. `TRUST_PROXY_HOPS`, `WEB_ORIGIN` ako još nije tu) idu u Zod šemu, `.env.example` i README.
9. Testiranje:
   1. Unit: `validate` vraća `VALIDATION_ERROR` sa ispravnim `details`; error handler ne vraća stack.
   2. Supertest: `/health` 200; nepostojeća ruta 404 sa `NOT_FOUND`; POST sa pogrešnim `Origin` → 403.
   3. `/docs` prikazuje Swagger UI sa health endpointom (vlasnik proverava u browseru).
   4. Pokretanje sa obrisanom obaveznom env varijablom → jasna greška i izlaz.
   5. Supertest: uz `TRUST_PROXY_HOPS=0` lažni `X-Forwarded-For` ne menja `req.ip`; uz `1` uzima se poslednja adresa koju je dodao proksi.
   6. Build, lint, typecheck, testovi i format prolaze.
10. Šta naučiti: zašto se `app` i `server` razdvajaju (testabilnost); redosled middleware-a u Express-u i gde ide error handler; zašto API vraća kodove grešaka umesto tekstova.
11. Reference: overview pogl. 5, 9.6, 23, 28; `coding-standards.md` (Backend).
12. Iz `todo.md` nijedan odloženi zadatak nema okidač u ovom feature-u.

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

### Petak, 18.12.2026. | 20:41 — API osnova (Faza 0, 4/5)

1. Od ovog feature-a commit poruke se pišu na engleskom (odluka vlasnika); ostala komunikacija i context fajlovi ostaju na srpskom.
2. Env se validira pri pokretanju; uz neispravan env server ispisuje svaku problematičnu varijablu i izlazi. Dodati su dozvoljeni origin web-a (obavezan) i broj proksija ispred API-ja.
3. API ima kompletan lanac middleware-a: logger sa request ID-jem (bez header-a, kolačića, tela i query string-a), bezbednosni header-i, CORS samo za web, provera origin-a za zahteve koji menjaju stanje, JSON body sa limitom i čitanje kolačića.
4. Uvedeni su centralni kodovi grešaka u deljenom paketu, klasa greške sa kodom i statusom, centralni error handler i 404 za nepostojeće rute. Odgovor nikad ne sadrži poruku ni stack; neočekivana greška se loguje u jednom redu sa request ID-jem.
5. Validacioni middleware proverava body, params i query odjednom i vraća sva pogrešna polja sa kodovima.
6. OpenAPI dokumentacija se generiše iz Zod šema (zod-openapi, bez proširivanja Zod-a) i servira kroz Swagger UI i kao JSON; health je prvi dokumentovan endpoint. Telemetrija Swagger paketa je isključena.
7. `trust proxy` radi sa brojem hop-ova, pa klijent ne može da podmetne svoju IP adresu.
8. Vitest i Supertest su podešeni za API, sa helperom koji pravi app i fiksnim test env-om; 26 testova pokriva validaciju, error handler, env, health, 404, proveru origin-a, header-e, dokumentaciju i trust proxy.
9. Provereno: vlasnik je u browseru proverio Swagger UI i health. Build, lint, typecheck, testovi i format prolaze. Za deploy (10-02) zapamćeno: produkcija mora imati `NODE_ENV=production`.
