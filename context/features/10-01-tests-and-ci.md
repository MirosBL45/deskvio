# E2E testovi i CI

## Pregled

Faza 10, fajl 1/3 — grana `phase/10-quality-and-launch` (pravi se u ovom feature-u). Playwright za ključne tokove i GitHub Actions pipeline.

## Zahtevi

1. Playwright u `e2e/` (Chromium + mobilni viewport), pokreće web i API nad test bazom sa seed-om; mejl i spoljni servisi mock-ovani ili preskočeni kroz test env.
2. Tokovi iz overview pogl. 29.4 (5 testova), sa stabilnim selektorima (role/labele, ne CSS klase).
3. Pregled pokrivenosti: dopuniti nedostajuće Supertest slučajeve iz 29.2 (spisak „obavezno" — svaki mora postojati).
4. `.github/workflows/ci.yml`: na PR i push na `develop`: install (keš) → lint → typecheck → unit → API testovi (Postgres + Redis service containers, migracije) → build; zaseban job za e2e sa artefaktom izveštaja kad padne. Node verzija iz `.nvmrc`.
5. Uputstvo za vlasnika: gde se vide rezultati na GitHub-u i kako dodati status badge u README; po želji zaštita `develop` grane da traži zelen CI (podešava vlasnik).
6. Komande `test:e2e`, `test:e2e:ui`.

## Testiranje

1. Svi testovi zeleni lokalno i u CI-ju.
2. Namerno pokvaren test u probnom commit-u → CI pada, pa vratiti.

## Šta naučiti

1. Piramida testova: zašto mnogo unit/integracionih, a samo 5 e2e.
2. Service containers u CI-ju — prava baza umesto mock-a za API testove.

## Reference

1. @context/project-overview.md (pogl. 29)
