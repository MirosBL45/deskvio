# AI: predlog odgovora sa streaming-om

## Pregled

Faza 8, fajl 4/4 — grana `phase/08-billing-and-ai`. Predlog odgovora koji se ispisuje u kompozer dok stiže; agent ga menja i sam šalje. Poslednji fajl faze.

## Zahtevi

1. `POST /tickets/:number/ai/reply` — streaming odgovor (SSE ili chunked `fetch` stream — izabrati i obrazložiti; mora raditi kroz Vercel rewrite u produkciji), prolazi `aiGuard`.
2. Kontekst: poslednje poruke threada, kategorija, relevantni objavljeni KB članci te org (top 3 iz FTS pretrage po naslovu tiketa) — model ih može citirati kao linkove; jezik odgovora = jezik korisnika (customer `locale`).
3. Prekid: klijent može da prekine („Stop") — server prekida poziv ka provajderu (AbortController) i upisuje stvarno potrošene tokene.
4. **Nikad automatsko slanje:** rezultat ide samo u draft kompozera; slanje je obična akcija agenta.
5. UI (09b): dugme „Suggest reply", stanje streaming-a (tekst se pojavljuje, „Stop"), završen draft koji agent menja; greška/limit kroz i18n; Free plan zaključano.

## Testiranje

1. Supertest (AI mock koji streamuje): klijent dobija delove redom; prekid zaustavlja stream; limit se troši.
2. Ručno: pravi streaming na desktopu i mobilnom, prekid na pola, izmena i slanje; provera da kroz Vite proxy lokalno stream ne kasni (buffering).

## Šta naučiti

1. Server-Sent Events / streaming HTTP odgovori i zašto proxy-ji umeju da ih baferuju.
2. Propagacija prekida (AbortController) od browsera do provajdera.

## Reference

1. Dizajn: 09b
2. @context/project-overview.md (pogl. 19, 30.3)
