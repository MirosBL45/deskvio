# Baza znanja na portalu i pretraga

## Pregled

Faza 6, fajl 2/3 — grana `phase/06-kb-and-csat`. Javni help centar organizacije sa full-text pretragom.

## Zahtevi

1. `GET /portal/:slug/kb` — objavljeni članci po sekcijama; `GET /portal/:slug/kb/:articleSlug` — članak + povezani (ista sekcija).
2. `GET /portal/:slug/kb/search?q=` — `websearch_to_tsquery` + `ts_rank` + `ts_headline` (isečak sa označenim pogocima), parametrizovan `$queryRaw` (tagged template), samo `PUBLISHED` i samo ta org; rate limit.
3. `POST /portal/:slug/kb/:articleSlug/feedback { helpful: boolean }` — jedan glas po pregledaču (Redis ključ sa TTL-om, bez naloga).
4. UI: `/portal/$slug/kb` (21a/b), rezultati pretrage sa označenim pogocima (21c/d — isečak se renderuje bezbedno, bez `dangerouslySetInnerHTML` sirovog HTML-a iz baze: oznake pogodaka se parsiraju u elemente), bez rezultata sa „Submit a request" (21e/f), članak (22a/b) sa „Was this helpful?".
5. Portal početna (16a/b): pretraga i popularni članci (najviše `helpfulYes` ili najnoviji) sada pravi.

## Testiranje

1. Supertest: draft se ne vidi na portalu; pretraga ne vraća članke druge org; specijalni karakteri u `q` ne ruše upit.
2. Pretraga „sso" nalazi članak koji ima reč u telu, a naslov je rangiran više; SR članak se nalazi preko `simple` konfiguracije.
3. Desktop i mobilni; EN/SR.

## Šta naučiti

1. `tsvector`, `tsquery`, rangiranje i `ts_headline` — osnove Postgres full-text pretrage.
2. Zašto parametrizovan raw upit nije SQL injection, a string konkatenacija jeste.

## Reference

1. Dizajn: 16a/b, 21a–21f, 22a/b
2. @context/project-overview.md (pogl. 15)
