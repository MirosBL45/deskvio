# SLA politike i rokovi

## Pregled

Faza 5, fajl 4/5 — grana `phase/05-realtime-and-sla`. Politike po prioritetu, računanje rokova sa pauzom i prikaz SLA stanja.

## Zahtevi

1. Model `SlaPolicy` + migracija; podrazumevane politike (overview pogl. 12, tabela) pri kreiranju organizacije i za postojeće (migracija/seed).
2. Čista funkcija u `shared` ili `api/lib`: `computeDueDates(createdAt, priority, policy)`, pomeranje roka posle pauze (PENDING/ON_HOLD) i `slaState(now, dueAt, startedAt)` → on track / at risk (≤ 25%) / breached, sa preostalim vremenom.
3. Integracija u tikete: rokovi pri kreiranju, ponovno računanje pri promeni prioriteta, pauza/nastavak pri ulasku/izlasku iz PENDING/ON_HOLD (praćenje vremena pauze — dodati polje ako treba, kroz migraciju), `firstRespondedAt` zaustavlja prvi rok.
4. `GET /sla-policies`, `PUT /sla-policies` (`sla:manage` + `requirePlan("customSla")`) + audit.
5. UI: SLA bedž sa odbrojavanjem u inbox-u i detalju (sat se osvežava lokalno, bez upita), SLA sekcija u panelu tiketa (prvi odgovor / rešenje), pogled „SLA at risk" u inbox-u.
6. `/app/settings/sla`: Pro uređivanje (28a/b), Free samo čitanje sa diskretnim upsell-om (28c/d).

## Testiranje

1. Unit (fake timers): rokovi po prioritetu, promena prioriteta, pauza 2 h pomera rok za 2 h, granica at risk tačno na 25%.
2. Supertest: Free org ne može `PUT /sla-policies` (`PLAN_REQUIRED`); AGENT → 403.
3. UI: bedževi menjaju stanje kako vreme prolazi (skratiti politiku na nekoliko minuta za proveru).

## Šta naučiti

1. Vremenska logika kao čista funkcija (lako testiranje sa fake timers) odvojena od baze.

## Reference

1. Dizajn: 08a, 09a, 28a–28d
2. @context/project-overview.md (pogl. 7.3, 12)
