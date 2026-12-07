# Tiketi: model i API

## Pregled

Faza 4, fajl 1/5 — grana `phase/04-tickets` (pravi se u ovom feature-u). Jezgro domena: modeli, state machine statusa, numeracija i API za tikete i poruke. UI stiže u sledećim fajlovima.

## Zahtevi

1. Modeli `Category`, `Tag`, `Ticket`, `TicketTag`, `Message`, `TicketEvent` + enumi (overview pogl. 10) + migracija sa indeksima. SLA polja postoje, ali ih popunjava 05-04.
2. Pri kreiranju organizacije (i u seed-u) prave se podrazumevane kategorije (npr. General, Billing, Bug, Account) — CRUD kategorija/tagova stiže u 07-03.
3. `packages/shared/src/ticket-status.ts`: statusi, dozvoljeni prelazi i automatski prelazi (pogl. 11.1) + `canTransition(from, to)`; portal labele statusa.
4. Numeracija: atomski `ticketCounter` increment u istoj transakciji sa kreiranjem; prikaz `{prefix}-{number}`; rute rade sa tim prikazom (parse + provera prefiksa organizacije).
5. Endpointi staff (`/tickets`):
   1. `GET /tickets` — filteri (status, prioritet, assignee, kategorija, tag, period, pretraga po naslovu), predefinisani pogledi (All open, Unassigned, Mine, SLA at risk — za sada bez SLA, Urgent), sortiranje, kursorska paginacija;
   2. `POST /tickets` — staff otvara tiket u ime korisnika (postojeći ili nov korisnik po email-u);
   3. `GET /tickets/:number` — tiket + requester + assignee + tagovi;
   4. `PATCH /tickets/:number` — status (kroz `canTransition`), prioritet, kategorija, tagovi, assignee (`ticket:assign:self` vs `:any`); svaka promena → `TicketEvent`;
   5. `GET /tickets/:number/thread` — poruke + događaji hronološki;
   6. `POST /tickets/:number/messages { kind: REPLY|NOTE, body }` — automatski prelazi statusa, `firstRespondedAt`;
   7. `DELETE /tickets/:number` (`ticket:delete`) + audit.
6. Endpointi portala (`/portal/:slug/requests`): lista **samo svojih** tiketa, kreiranje (naslov, kategorija, opis — bez prioriteta), detalj i thread **bez `NOTE` poruka i internih događaja**, odgovor, „This solved my issue" (→ SOLVED).
7. DTO mapiranje: korisniku nikad ne idu interna polja (assignee detalji osim imena, tagovi, prioritet, AI polja, beleške).
8. Mejlovi: potvrda kreiranog tiketa korisniku; novi javni odgovor korisniku. (Notifikacije staff-u stižu u 05-02.)
9. Sve u Swagger-u.

## Testiranje

1. Unit: `canTransition` za sve parove; parsiranje `TM-1042`.
2. Supertest: tenant izolacija (tiket org B → 404); korisnik ne vidi tuđe tikete; **interne beleške se ne vraćaju korisniku** ni u threadu ni u listi; nevažeći prelaz → 409; agent bez `assign:any` ne može da dodeli drugom.
3. Supertest: paralelno kreiranje 20 tiketa daje 20 različitih uzastopnih brojeva.

## Šta naučiti

1. State machine kao podatak (mapa prelaza) umesto `if` grananja po kodu.
2. Kursorska vs offset paginacija — zašto kursor za listu koja se stalno menja.
3. Race condition kod brojača i kako ga rešava atomski increment.

## Reference

1. @context/project-overview.md (pogl. 8, 10, 11, 23)
