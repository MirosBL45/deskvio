# Zaštita auth-a i reset lozinke

## Pregled

Faza 2, fajl 4/4 — grana `phase/02-auth`. Rate limit, lockout i reset lozinke. Poslednji fajl faze.

## Zahtevi

1. Rate limit middleware nad `@upstash/ratelimit` (konfigurabilan po ruti, ključ po IP-u i/ili email-u); prekoračenje → 429 `RATE_LIMITED` sa `Retry-After`.
2. Limiti iz overview pogl. 9.5 na login, register, resend-verification, forgot-password, reset-password.
3. Lockout: `failedLoginCount` / `lockedUntil` (5 pokušaja → 15 min); uspešan login resetuje brojač; zaključan → `AUTH_ACCOUNT_LOCKED` sa vremenom otključavanja.
4. `POST /auth/forgot-password` (uvek isti odgovor), mejl sa tokenom (1 h); `POST /auth/reset-password { token, password }` → nova lozinka, token iskorišćen, **opoziv svih sesija**, otključavanje naloga.
5. UI (dizajn 06): `/forgot-password`, `/reset-password`, stanje „Account locked" sa preostalim minutima, poruka za 429.
6. Logovanje neuspešnih login pokušaja bez lozinke (userId ili hash email-a, IP).

## Testiranje

1. Supertest: 5 pogrešnih lozinki → lockout; i tačna lozinka tada odbijena; posle isteka (fake timers) radi.
2. Supertest: prekoračen rate limit → 429; forgot za nepostojeći email vraća isto što i za postojeći.
3. Supertest: posle reset-a stare sesije ne rade (refresh pada).
4. UI: ceo tok zaboravljene lozinke na EN i SR.

## Šta naučiti

1. Rate limit vs lockout: šta koji štiti (brute force sa jednog IP-a vs napad na jedan nalog).
2. Enumeracija naloga i zašto odgovori moraju biti isti.

## Reference

1. Dizajn: 06a/b
2. @context/project-overview.md (pogl. 9.4, 9.5)
