# AI osnova i zaštita kredita

## Pregled

Faza 8, fajl 2/4 — grana `phase/08-billing-and-ai`. Anthropic klijent, svi slojevi limita i stranica potrošnje. **Pre početka:** stavka 2 u `todo.md` (Claude Console nalog, kredit, mesečni limit). Pre pisanja koda učitati `claude-api` skill (model, cene, structured output, streaming).

## Zahtevi

1. `lib/ai.ts`: Anthropic TS SDK, model iz `ANTHROPIC_MODEL`, ključ samo iz env-a API-ja, timeout, `max_tokens` po funkciji, mapiranje grešaka provajdera na `AI_UNAVAILABLE` (bez detalja ka klijentu).
2. Model `AiUsage` + migracija; svaki poziv upisuje tokene (ulaz/izlaz) po org, korisniku i funkciji.
3. `aiGuard` middleware/servis (overview pogl. 19.3), redosled provera: `AI_ENABLED` kill switch → `ai:use` permisija → Pro plan → rate limit (5/min po korisniku) → dnevni limit korisnika → dnevni limit org → globalni dnevni limit. Brojači u Upstash-u sa istekom u ponoć UTC; kod greške govori koji limit je pao (`AI_LIMIT_USER`, `AI_LIMIT_ORG`, `AI_LIMIT_GLOBAL`, `AI_DISABLED`).
4. Brojač se uvećava **pre** poziva provajdera (rezervacija), da paralelni zahtevi ne probiju limit.
5. Priprema ulaza: thread skraćen na poslednjih N poruka i max karaktera; sadržaj tiketa jasno označen kao podatak (npr. u XML tagovima), sistemske instrukcije odvojene.
6. Limiti iz env-a (`AI_LIMIT_*`), sa razumnim podrazumevanim vrednostima u `env.ts`.
7. `GET /ai/usage` (`settings:manage`): zahtevi ovog meseca po danu i funkciji, preostali dnevni limiti; `GET /ai/status` (za UI: da li je AI dostupan i preostalo za korisnika).
8. UI `/app/settings/ai` (31a/b); stanje „Daily AI limit reached — resets at 00:00" u detalju tiketa (31c/d).

## Testiranje

1. Unit (fake timers, Redis mock): svaki sloj limita blokira tačno na granici; brojači se resetuju posle ponoći UTC; paralelni zahtevi ne prelaze limit.
2. Supertest: Free org → `PLAN_REQUIRED`; CUSTOMER → 403; `AI_ENABLED=false` → `AI_DISABLED`.
3. Ručno: jedan pravi poziv (npr. test endpoint samo u dev-u) i upis u `AiUsage`.

## Šta naučiti

1. Defense in depth za troškove: više nezavisnih slojeva limita.
2. Prompt injection: zašto je sadržaj korisnika podatak, a ne instrukcija.

## Reference

1. Dizajn: 31a–31d
2. @context/project-overview.md (pogl. 19)
3. @context/todo.md (stavka 2)
