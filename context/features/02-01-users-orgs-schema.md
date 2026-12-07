# Šema: korisnici, organizacije, sesije

## Pregled

Faza 2, fajl 1/4 — grana `phase/02-auth` (pravi se u ovom feature-u). Prvi Prisma modeli i migracija — osnova za ceo auth. Bez endpointa.

## Zahtevi

1. Proveriti aktuelnu Prisma verziju i konvencije (generator, output, config fajl, driver adapter za Postgres) kroz Context7; uskladiti `src/lib/db.ts`.
2. Modeli iz overview pogl. 10: `User`, `Organization`, `Membership`, `Session`, `VerificationToken`, `Invite` + enumi `Role`, `Plan`, `Locale`, `MembershipStatus`, `TokenPurpose`, sa relacijama i `onDelete` pravilima.
3. Migracija `init_auth` kroz `prisma migrate dev`.
4. `packages/shared`: Zod šeme za email (normalizacija trim + lowercase), lozinku (10–128), ime, slug organizacije (`a-z0-9-`, 3–40) i ticket prefiks (2–4 velika slova).
5. Helper za generisanje slug-a i jedinstvenog ticket prefiksa iz naziva organizacije (sa sufiksom ako je zauzet).
6. Helper `lib/tokens.ts`: generisanje nasumičnog tokena (crypto, 32 bajta) i SHA-256 hash za čuvanje u bazi; poređenje bez curenja vremena.
7. Seed skelet (`prisma/seed/`) sa komandom `npm run db:seed` — za sada samo jedan Super Admin iz env-a (`SEED_SUPERADMIN_EMAIL`, lozinka iz env-a), da se ne pravi kroz UI.

## Testiranje

1. `db:migrate` i `db:status` čisti; tabele vidljive u Prisma Studio-u.
2. Unit: slug/prefix helperi (zauzet → sufiks), Zod šeme (granični slučajevi), token hash (isti ulaz → isti hash, token se nikad ne čuva u čistom obliku).
3. `db:seed` dvaput zaredom ne pravi duplikat (upsert).

## Šta naučiti

1. Zašto se u bazi čuva **hash** tokena, a ne sam token (isto kao lozinka — curenje baze ne daje upotrebljive tokene).
2. Membership kao veza više-na-više sa atributom (rola) — korisnik u više organizacija.

## Reference

1. @context/project-overview.md (pogl. 7, 9.2, 10)
