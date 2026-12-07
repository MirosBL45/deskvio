# Google OAuth (ručna implementacija)

## Pregled

Faza 3, fajl 4/5 — grana `phase/03-tenancy-and-roles`. Prijava preko Google-a bez auth biblioteke: Authorization Code + PKCE.

## Zahtevi

1. Uputstvo za vlasnika korak po korak: Google Cloud projekat, OAuth consent screen (test mode), OAuth client (Web), redirect URI za lokalno okruženje, `GOOGLE_CLIENT_ID/SECRET/REDIRECT_URI` u `.env`.
2. `GET /auth/google/start?intent=login|portal&slug=…`: generiše `state`, `nonce`, `code_verifier` → `code_challenge` (S256); čuva ih u kratkom httpOnly kolačiću (10 min); redirect na Google sa `scope=openid email profile`.
3. `GET /auth/google/callback`: provera `state`; razmena `code` + `code_verifier` za tokene (direktan `fetch` ka token endpointu); verifikacija ID tokena preko Google JWKS (`jose`): potpis, `iss`, `aud`, `exp`, `nonce`; `email_verified` mora biti true.
4. Povezivanje naloga (overview 9.7): `googleId` postoji → login; isti verifikovan email → poveži `googleId`; inače nov korisnik (za `portal` intent sa CUSTOMER članstvom u org iz slug-a; za `login` bez članstva → poruka da nalog ne pripada nijednoj organizaciji).
5. Posle uspeha: iste sesije/kolačići kao običan login; redirect na web (`WEB_URL`) prema intent-u.
6. Greške (odbijen consent, nevažeći state) → redirect na `/login?error=CODE`, poruka kroz i18n.
7. UI: „Continue with Google" na `/login`, `/register` (portal varijanta) i portal ulazu (dizajn 04, 07).

## Testiranje

1. Unit: PKCE `code_challenge` iz `code_verifier` (poznat test vektor iz RFC 7636).
2. Supertest (Google mock-ovan): pogrešan `state` → odbijeno; pogrešan `nonce`/`aud` u ID tokenu → odbijeno; postojeći email → povezivanje, ne duplikat.
3. Ručno: pravi Google login lokalno.

## Šta naučiti

1. Authorization Code flow korak po korak i čemu služe `state` (CSRF), `nonce` (replay) i PKCE (presretnut code).
2. Zašto se ID token verifikuje potpisom (JWKS), a ne samo dekodira.

## Reference

1. Dizajn: 04a/b, 05a/b, 07a/b
2. @context/project-overview.md (pogl. 9.7)
