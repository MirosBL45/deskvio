# Registracija i verifikacija email-a

## Pregled

Faza 2, fajl 2/4 — grana `phase/02-auth`. Dva puta registracije, email verifikacija i Resend servis za mejlove.

## Zahtevi

1. Hash lozinki: argon2id (izabrati paket sa prebuilt binarnim fajlovima, proveriti kroz Context7; parametri po aktuelnoj OWASP preporuci).
2. `POST /auth/register` sa dve varijante (discriminated union u `shared`):
   1. **kreiranje organizacije**: ime, email, lozinka, naziv organizacije → `Organization` (Free, slug i prefiks iz 02-01) + `User` + `Membership` ADMIN, u jednoj transakciji;
   2. **korisnik portala**: ime, email, lozinka, `slug` organizacije → `User` + `Membership` CUSTOMER u toj organizaciji.
3. Zauzet email → `AUTH_EMAIL_TAKEN` (409).
4. Email servis `lib/email.ts` (Resend) sa šablonima na en i sr (jezik iz `User.locale`, koji se postavlja iz jezika UI-ja pri registraciji); linkovi iz `WEB_URL`. U testovima mock.
5. Verifikacioni mejl sa jednokratnim tokenom (24 h); `POST /auth/verify-email { token }` → `emailVerifiedAt`; `POST /auth/resend-verification` (isti odgovor postoji li nalog ili ne).
6. UI: `/register` (dizajn 05 — dva puta registracije), `/verify-email` stanja (poslato / verifikovano / istekao link, dizajn 06), registracija na portalu sa `/portal/$slug` (dizajn 07).
7. Forme: React Hook Form + šeme iz `shared`, greške sa API-ja kroz `errors.{code}`.
8. Svi endpointi dokumentovani u Swagger-u.

## Testiranje

1. Supertest: obe varijante registracije prave ispravne redove (org + ADMIN / CUSTOMER u postojećoj org); nepostojeći slug → 404; duplikat email-a → 409; lozinka nikad u odgovoru ni u logu.
2. Supertest: verifikacija tokenom radi jednom; drugi put i posle isteka → greška.
3. UI: ceo tok na EN i SR, desktop i mobilni; mejl proveren u Resend dashboard-u (sandbox šalje na vlasnikovu adresu).

## Šta naučiti

1. Zašto argon2id (memory-hard) umesto običnog SHA hash-a za lozinke.
2. Transakcija: zašto org + korisnik + članstvo moraju nastati zajedno ili nikako.
3. Discriminated union u Zod-u.

## Reference

1. Dizajn: 05a/b, 06a/b, 07a/b
2. @context/project-overview.md (pogl. 9.1, 9.4, 21)
