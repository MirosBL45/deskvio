# AI: sažetak i predlog kategorije/prioriteta

## Pregled

Faza 8, fajl 3/4 — grana `phase/08-billing-and-ai`. Dve AI funkcije bez streaming-a, obe kroz `aiGuard` iz 08-02.

## Zahtevi

1. **Summary:** `POST /tickets/:number/ai/summary` — sažetak threada (uključujući interne beleške, jer ga vidi samo staff), jezik sažetka = jezik UI-ja korisnika; čuva se u `Ticket.aiSummary` + `aiSummaryAt`; „Regenerate" pravi nov poziv (troši limit).
2. **Triage:** `POST /tickets/:number/ai/triage` — strukturisan izlaz (kategorija iz liste kategorija org, prioritet iz enuma, kratko obrazloženje); izlaz validiran Zod šemom — nevažeća kategorija ili prioritet → odbacuje se predlog (`AI_INVALID_OUTPUT`), ne čuva se ništa. Predlog se **ne primenjuje** sam.
3. Triage se automatski traži pri kreiranju tiketa samo za Pro org (asinhrono, ne blokira kreiranje; rezultat stiže kroz `ticket:updated` kao predlog) — troši org limit, ne korisnički.
4. `TicketEvent` za primenjen AI predlog („Priority set to High (AI suggestion)").
5. UI (09a): sažetak blok iznad threada (sklopiv, „Regenerate", mala AI oznaka, vreme generisanja); čip „AI suggested: Billing · High — Apply" u panelu; Free plan zaključano (10a/b); stanje dostignutog limita (31c/d).

## Testiranje

1. Unit (AI mock): triage sa nepostojećom kategorijom → odbačen; ispravan → predlog vraćen; summary upisan u tiket.
2. Supertest: korisnik ne dobija `aiSummary` ni kroz koji portal endpoint.
3. Ručno: pravi pozivi na seed tiketima (EN i SR UI), primena predloga i događaj u threadu.

## Šta naučiti

1. Structured output + Zod validacija: AI izlaz kao nepoverljiv ulaz.
2. Asinhron posao posle odgovora korisniku (fire-and-forget sa logovanjem greške) i rezultat kroz WebSocket.

## Reference

1. Dizajn: 09a, 10a/b, 31c/d
2. @context/project-overview.md (pogl. 19)
