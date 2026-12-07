# Detalj tiketa (staff)

## Pregled

Faza 4, fajl 4/5 — grana `phase/04-tickets`. Najvažniji ekran aplikacije: thread, interne beleške, kompozer i panel svojstava. AI i real-time delovi su samo mesto u layout-u (stižu u fazama 5 i 8).

## Zahtevi

1. `/app/tickets/$number` (dizajn 09a): zaglavlje (ID, naslov, status/prioritet bedževi, SLA odbrojavanje — placeholder do 05-04, „also viewing" — placeholder do 05-03).
2. Thread: poruke korisnika, odgovori agenata, **interne beleške** (amber, „Internal · only staff can see this"), sistemski događaji (status, dodela, prioritet…), relativno vreme sa tačnim vremenom u tooltip-u.
3. Kompozer: tabovi Reply / Internal note, slanje (Ctrl/Cmd+Enter), izbor statusa pri slanju (npr. „Send and set Pending"), draft po tiketu u Zustand store-u (preživi prelazak na drugi tiket).
4. Desni panel: status, prioritet, assignee, kategorija, tagovi (dodavanje postojećih), korisnik (ime, email, ranije zahteve), activity log. Izmene odmah šalju `PATCH` sa optimističkim ažuriranjem i vraćanjem pri grešci.
5. Mesta za AI (summary blok iznad threada, „Suggest reply" dugme, AI čip kategorije) postoje u layout-u ali su skrivena dok 08-03/08-04 ne stignu.
6. Mobilni (09c/09d): thread preko cele širine, svojstva u sheet-u iz zaglavlja, kompozer zakačen na dno.
7. 404 za nepostojeći ili tuđi tiket.

## Testiranje

1. Odgovor, beleška, promena statusa i dodele rade i prikazuju se kao događaji; optimističko ažuriranje se vraća pri grešci (simulirati 409).
2. Korisnik u portalu ne vidi belešku dodatu ovde (provera u drugom pregledaču).
3. Desktop i mobilni 1:1; tastatura (slanje prečicom, fokus posle slanja).

## Šta naučiti

1. Optimističko ažuriranje u TanStack Query-ju (`onMutate` / `onError` rollback / `onSettled` invalidacija).

## Reference

1. Dizajn: 09a, 09c, 09d
2. @context/project-overview.md (pogl. 11, 24)
