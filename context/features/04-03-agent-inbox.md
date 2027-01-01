# Inbox agenta

## Pregled

Faza 4, fajl 3/5 — grana `phase/04-tickets`. Red tiketa za staff sa pogledima, filterima i grupnim akcijama, plus otvaranje tiketa u ime korisnika.

## Zahtevi

1. `/app/inbox` (dizajn 08a): predefinisani pogledi kao tabovi/lista, filteri, sortiranje, kolone (ID, naslov + korisnik, status, prioritet, assignee avatar, SLA bedž — placeholder do 05-04, poslednja izmena), „Load more" (kursor).
2. **Sve u URL-u** (search params, tipizirano): pogled, filteri, sort — link je deljiv, back/forward rade. Pogled je param `view`; „My tickets" iz navigacije (01-02) već vodi na `/app/inbox?view=mine`.
3. Grupne akcije: izbor redova + dodela i promena statusa (`POST /tickets/bulk` sa listom brojeva; svaka promena prolazi iste provere i događaje kao pojedinačna).
4. Mobilni (08b/08c): kartice umesto tabele, filteri u bottom sheet-u.
5. Brojači u sidebar-u (Inbox, My tickets) iz `GET /tickets/counts`, umesto placeholder brojeva iz 01-02.
6. Novi tiket u ime korisnika (dizajn 14a modal / 14b ceo ekran): korisnik (pretraga postojećih ili nov email), naslov, kategorija, prioritet, opis.
7. Prazna stanja, skeleton, greška (dizajn 15).

## Testiranje

1. Filteri i pogledi menjaju URL i rezultate; deljen URL otvara isto stanje.
2. Grupna dodela 3 tiketa → 3 događaja; nevažeći prelaz za neki tiket → jasna poruka koji nije promenjen.
3. Desktop i mobilni 1:1; bez horizontalnog skrola na 360px.

## Šta naučiti

1. Zašto filteri žive u URL-u (deljivost, back dugme, server kao izvor istine).
2. Grupne operacije: delimičan uspeh i kako ga prijaviti.

## Reference

1. Dizajn: 08a, 08b, 08c, 14a, 14b, 15a/b
2. @context/project-overview.md (pogl. 11.2, 23.5, 24)
