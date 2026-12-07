# Analitika: API

## Pregled

Faza 7, fajl 1/3 — grana `phase/07-analytics-and-settings` (pravi se u ovom feature-u). Agregacioni upiti za dashboard sa keširanjem i živim brojačima.

## Zahtevi

1. Endpointi (`analytics:read` + `requirePlan("analytics")`), svi sa periodom (`from`, `to`, max 90 dana) i po `orgId`:
   1. `GET /analytics/kpis` — otvoreni, nedodeljeni, SLA at risk, prosečno vreme prvog odgovora, CSAT prosek (+ trend u odnosu na prethodni period);
   2. `GET /analytics/volume` — kreirani vs rešeni po danu (`date_trunc`, popunjeni dani bez podataka);
   3. `GET /analytics/by-status`, `/by-category`, `/sla-compliance`, `/csat-distribution`;
   4. `GET /analytics/agents` — po agentu: rešeno, prosečan prvi odgovor, CSAT.
2. Prisma `groupBy`/`count` gde može; parametrizovan `$queryRaw` za vremenske serije i proseke. Proveriti planove upita (`EXPLAIN`) za glavne upite i dodati indekse ako treba (migracija).
3. Redis keš po `orgId` + endpoint + period (TTL 60 s); `analytics` modul ne vraća ništa van org.
4. Živi brojači: posle promena tiketa `dashboard:counters` u `org:{orgId}:staff` sobu sa throttle-om (najviše 1 u 5 s po org).
5. Seed proširiti istorijom tiketa za poslednjih 90 dana (osnova i za demo u 09-03).

## Testiranje

1. Supertest nad poznatim test podacima: tačni brojevi i proseci; dan bez tiketa postoji sa nulom; tenant izolacija; Free → `PLAN_REQUIRED`; AGENT → 403.
2. Drugi poziv u roku od 60 s ne ide u bazu (provera kroz log ili spy).

## Šta naučiti

1. Agregacija u bazi vs u aplikaciji; `date_trunc` i popunjavanje praznih dana (`generate_series`).
2. Cache-aside obrazac i izbor TTL-a.

## Reference

1. @context/project-overview.md (pogl. 10, 17)
