# API osnova

## Pregled

Faza 0, fajl 4/5 — grana `phase/00-setup`. Infrastruktura Express API-ja na koju se kače svi moduli: konfiguracija, greške, validacija, logovanje, bezbednosni headeri, OpenAPI i test setup.

## Zahtevi

1. `src/config/env.ts`: Zod šema env-a (overview pogl. 28.1, za sada samo varijable koje se koriste); server ne startuje uz neispravan env i ispisuje koja varijabla fali.
2. Podela `app.ts` (Express app, bez `listen`) i `server.ts` (http server) — da Supertest testira app bez porta.
3. Middleware: `helmet`, `cors` (samo `WEB_ORIGIN`, `credentials: true`), JSON body sa limitom veličine, `cookie-parser`, request ID, pino HTTP logger (bez tela zahteva i kolačića u logu).
4. `packages/shared/src/error-codes.ts`: početni kodovi (`VALIDATION_ERROR`, `NOT_FOUND`, `INTERNAL_ERROR`, `RATE_LIMITED`…).
5. `AppError(code, status, details?)` + centralni error handler (format iz overview pogl. 23.3) + 404 handler za nepostojeće rute. Proveriti kroz Context7 kako aktuelna Express verzija hvata async greške.
6. `validate({ body, params, query })` middleware sa Zod-om; greške → `VALIDATION_ERROR` sa `details` (polje + kod).
7. `originCheck` middleware za POST/PUT/PATCH/DELETE (overview pogl. 9.6).
8. OpenAPI: izabrati biblioteku za Zod → OpenAPI kompatibilnu sa korišćenom Zod verzijom (proveriti kroz Context7, obrazložiti izbor), registry, generisanje dokumenta, Swagger UI na `/docs`, JSON na `/docs.json`. Health endpoint dokumentovan kao prvi primer.
9. Vitest + Supertest setup u `apps/api`; test helper koji pravi app.
10. Modul obrazac (routes → controller → service) prikazan na health modulu.
11. `trust proxy` iz `TRUST_PROXY_HOPS` (overview pogl. 28, stavka 12): `req.ip` je jedini izvor IP adrese za rate limit-e; nikad ručno čitanje `X-Forwarded-For`. Proveriti kroz Context7 kako aktuelna Express verzija tumači broj hop-ova.

## Testiranje

1. Unit: `validate` vraća `VALIDATION_ERROR` sa ispravnim `details`; error handler ne vraća stack.
2. Supertest: `/health` 200; nepostojeća ruta 404 sa `NOT_FOUND`; POST sa pogrešnim `Origin` → 403.
3. `/docs` prikazuje Swagger UI sa health endpointom.
4. Pokretanje sa obrisanom obaveznom env varijablom → jasna greška i izlaz.
5. Supertest: uz `TRUST_PROXY_HOPS=0` lažni `X-Forwarded-For` ne menja `req.ip`; uz `1` uzima se poslednja adresa koju je dodao proksi.

## Šta naučiti

1. Zašto se `app` i `server` razdvajaju (testabilnost).
2. Redosled middleware-a u Express-u i gde ide error handler.
3. Zašto API vraća kodove grešaka umesto tekstova.

## Reference

1. @context/project-overview.md (pogl. 5, 9.6, 23, 28)
2. @context/coding-standards.md (Backend)
