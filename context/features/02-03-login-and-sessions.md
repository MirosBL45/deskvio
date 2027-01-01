# Login, sesije i refresh rotacija

## Pregled

Faza 2, fajl 3/4 — grana `phase/02-auth`. Srce auth-a: JWT access token, refresh rotacija sa reuse detection, odjava i zaštita ruta.

## Zahtevi

1. `POST /auth/login`: provera lozinke (isti odgovor za pogrešan email i lozinku — `AUTH_INVALID_CREDENTIALS`), neverifikovan → `AUTH_EMAIL_NOT_VERIFIED`; izdaje access token (JWT, `jose`, 15 min, claims iz overview 9.2) i refresh token (nova `Session`, nova familija), oba u httpOnly kolačićima (9.2).
2. Aktivna organizacija pri loginu: poslednja korišćena ili prva staff članstvo; korisnik samo sa CUSTOMER članstvima nema `orgId` u tokenu (portal radi preko slug-a).
3. `POST /auth/refresh`: rotacija u istoj familiji; iskorišćen/opozvan token → **opoziv cele familije** + `AUTH_SESSION_REVOKED` (9.3).
4. `POST /auth/logout` (tekuća sesija) i `POST /auth/logout-all` (sve sesije korisnika).
5. `GET /auth/me`: korisnik, članstva (org, rola, plan), aktivna org, permisije (za sada prazne — 03-01).
6. `POST /auth/switch-org { orgId }`: provera članstva, nov access token sa drugim `orgId`.
7. Middleware `authenticate` (čita access token iz kolačića, `AUTH_TOKEN_EXPIRED` kad istekne) i `ctx` na `req`.
8. Frontend:
   1. `/login` (dizajn 04): email + lozinka, link na reset; dugme „Continue with Google" i „Demo access" blok su samo UI dok ne stignu 03-04 i 09-03;
   2. API klijent: pri `AUTH_TOKEN_EXPIRED` jedan refresh, pa ponovljen zahtev; paralelni zahtevi čekaju isti refresh; neuspeh → odjava i `/login`;
   3. `useMe()` hook (TanStack Query) kao izvor stanja prijave; zaštita `/app` i `/portal/$slug/requests` ruta u `beforeLoad`;
   4. posle logina: staff → `/app/inbox`, korisnik → portal njegove organizacije;
   5. „Log out" u meniju naloga i u mobilnom „More" sheet-u (01-02, do sada samo link na `/login`) poziva `POST /auth/logout`;
   6. placeholder korisnici iz 01-02 (app, portal, admin) se uklanjaju; ime, rola i aktivna organizacija dolaze iz `useMe()`.

## Testiranje

1. Supertest: login postavlja oba kolačića (`HttpOnly`, `SameSite=Lax`); refresh rotira; ponovna upotreba starog refresh tokena opoziva familiju i sledeći refresh pada; logout-all opoziva sve.
2. Supertest: istekao access token (fake timers) → `AUTH_TOKEN_EXPIRED`; switch-org u org bez članstva → 403.
3. UI: ceo tok login → app → refresh (sačekati istek ili skratiti TTL u dev-u) → logout, na desktopu i mobilnom.

## Šta naučiti

1. Kratak access + dug refresh token: zašto dva tokena.
2. Refresh token rotation i reuse detection — kako otkriva ukraden token.
3. Zašto su tokeni u httpOnly kolačićima a ne u localStorage-u.

## Reference

1. Dizajn: 04a/b
2. @context/project-overview.md (pogl. 9.2, 9.3, 24.3)
