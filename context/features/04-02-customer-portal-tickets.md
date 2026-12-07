# Portal korisnika: zahtevi

## Pregled

Faza 4, fajl 2/5 — grana `phase/04-tickets`. Korisnička strana tiketa na portalu organizacije.

## Zahtevi

1. Portal početna (dizajn 16a/b, prijavljen korisnik): pozdrav, velika pretraga baze znanja (za sada vodi na `/kb`, pretraga stiže u 06-02), „Submit a request", poslednji zahtevi korisnika. Popularni članci su placeholder do 06-02.
2. `/portal/$slug/requests` (17a/b): lista sa statusom (portal labele), poslednjom izmenom, filter Open/Solved u URL-u; kartice na mobilnom.
3. `/portal/$slug/requests/new` (18a/b): naslov, kategorija, opis; uspeh sa ID-jem tiketa (18c/d). Prilozi stižu u 04-05 (ostaviti mesto u formi).
4. `/portal/$slug/requests/$number` (19a/b): razgovor (bez internih beleški), polje za odgovor, status običnim jezikom, „This solved my issue".
5. Zaglavlje portala koristi pravi naziv/logo organizacije (iz `GET /portal/:slug` javnog endpointa: naziv, logo, podrazumevani jezik).
6. Prazna stanja i skeleton-i prema dizajnu; greške kroz i18n.

## Testiranje

1. Korisnik šalje zahtev, vidi ga u listi i detalju; odgovor agenta (kroz API ili Swagger) se vidi posle osvežavanja.
2. Korisnik org A sa URL-om org B → nema pristup.
3. Desktop i mobilni 1:1 sa dizajnom; EN/SR.

## Šta naučiti

1. Isti backend resurs, dva „pogleda" (staff i portal) sa različitim DTO-ima — kako se izbegava curenje internih polja.

## Reference

1. Dizajn: 16a/b, 17a/b, 18a–18d, 19a/b
2. @context/project-overview.md (pogl. 11, 25.1)
