# Pozadinski poslovi: SLA i auto-close

## Pregled

Faza 5, fajl 5/5 — grana `phase/05-realtime-and-sla`. Cron poslovi u API procesu koji prate rokove i zatvaraju rešene tikete. Poslednji fajl faze.

## Zahtevi

1. `jobs/` infrastruktura: registracija poslova sa `node-cron` pri startu servera (ne u testovima), logovanje trajanja i broja obrađenih redova, greška u poslu se loguje i ne ruši proces, posao se ne preklapa sam sa sobom (zastavica „running").
2. **SLA job** (svakog minuta, overview pogl. 12.4): tiketi koji su ušli u at risk ili breached → upis `atRiskNotifiedAt` / `...BreachedAt`, `TicketEvent`, notifikacije (`SLA_AT_RISK` assignee-u; `SLA_BREACHED` assignee-u i supervisorima + mejl supervisorima), `ticket:updated` i `inbox:changed`. Idempotentno.
3. Upit za posao koristi indekse (`orgId`, `resolutionDueAt`, status) i obrađuje u serijama.
4. **Auto-close** (svakog sata): `SOLVED` stariji od 7 dana → `CLOSED` + događaj.
5. Env zastavica `JOBS_ENABLED` (podrazumevano true; false u testovima i po potrebi).
6. Ručno pokretanje posla u dev-u (npr. `npm run job:sla`) radi provere.

## Testiranje

1. Unit/integracioni (fake timers + test baza): posao označava at risk/breached tačno jednom — drugo pokretanje ne pravi duplikate notifikacija.
2. Ručno: politika od nekoliko minuta → bedž i notifikacija se pojavljuju uživo bez osvežavanja.

## Šta naučiti

1. Idempotentni pozadinski poslovi i zašto su važni (ponovno pokretanje, restart servera).
2. Zašto `node-cron` u procesu, a ne BullMQ (Upstash REST) i šta bi se menjalo sa više instanci.

## Reference

1. @context/project-overview.md (pogl. 12.4, 14)
