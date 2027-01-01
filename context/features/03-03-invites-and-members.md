# Pozivnice, članovi i korisnici

## Pregled

Faza 3, fajl 3/5 — grana `phase/03-tenancy-and-roles`. Admin poziva staff i korisnike, menja role i uklanja članove; supervisor/admin upravlja korisnicima.

## Zahtevi

1. `POST /invites` (`members:manage`): više email-ova + rola; postojeći član → preskače se sa razlogom u odgovoru; Free plan poštuje limit staff članova (7.3) → `PLAN_LIMIT_REACHED`.
2. Mejl pozivnice (jezik: `Organization.defaultLocale`), token 7 dana; `GET /invites` (pending), `POST /invites/:id/resend`, `DELETE /invites/:id` (revoke).
3. `GET /invites/token/:token` (javno — naziv org, rola, email) i `POST /invites/accept`: prijavljen korisnik sa istim email-om → dodaje se članstvo; nov korisnik → registracija kroz pozivnicu (email unapred popunjen i automatski verifikovan).
4. `GET /members`, `PATCH /members/:id { role }`, `DELETE /members/:id` — admin ne može da ukloni ili degradira **poslednjeg** admina (`LAST_ADMIN`); uklanjanje opoziva sesije tog korisnika za tu org (članstvo se ionako proverava pri svakom zahtevu).
5. `GET /customers` (pretraga, paginacija), `PATCH /customers/:id { status: BLOCKED|ACTIVE }` (`customers:manage`); blokiran korisnik ne može da se prijavi na portal te organizacije.
6. Sve akcije u audit log (03-02).
7. UI: `/app/settings/members` (dizajn 26a/b), modal/stranica pozivanja (26c/d), korisnici `/app/settings/customers` (26e/f — tab „Customers" pored „Team", bez svoje stavke u meniju podešavanja), potvrda uklanjanja (26g/h), `/invite/$token` stranica (dizajn 06 — prihvatanje pozivnice).

## Testiranje

1. Supertest: pozivnica → prihvatanje → članstvo sa ispravnom rolom; istekla ili opozvana pozivnica → greška; tuđa org ne vidi pozivnice ni članove.
2. Supertest: poslednji admin ne može biti uklonjen/degradiran; Free limit staff-a.
3. UI: ceo tok pozivanja i prihvatanja (dva pregledača / inkognito), desktop i mobilni.

## Šta naučiti

1. Invariante poslovne logike („uvek bar jedan admin") i gde ih proveravati (servis, u transakciji).

## Reference

1. Dizajn: 06a/b (invite), 26a–26h
2. @context/project-overview.md (pogl. 7, 9.2, 21)
