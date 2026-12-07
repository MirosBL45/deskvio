# README, pristupačnost i završno poliranje

## Pregled

Faza 10, fajl 3/3 — grana `phase/10-quality-and-launch`. Portfolio pakovanje i završni prolaz kvaliteta. Poslednji fajl projekta.

## Zahtevi

1. README (engleski), redom: jedna rečenica šta je Deskvio + „portfolio project built following production principles"; link na live demo i Swagger; GIF/kratak video toka (vlasnik snima, AI predlaže scenario od ~30 s); **Try it** (demo role i šta koja vidi); funkcije; arhitektura (dijagram monorepa i toka podataka — Mermaid); ključne tehničke odluke (auth bez biblioteke, refresh rotacija, tenant izolacija, real-time sa socket ticket-om, SLA jobovi, FTS, idempotentni webhook-ovi, zaštita AI kredita); stack; lokalno pokretanje; testovi i CI; sekcija **How I built this** (spec-driven rad sa AI asistentom, `context/` folder, review i testiranje — pošteno i kratko).
2. Pristupačnost: prolaz tastaturom kroz ključne tokove, vidljiv fokus, labele, kontrast, `aria-live` za toast-ove i nove poruke, `prefers-reduced-motion`.
3. Performanse: Lighthouse za landing i portal (mobilni), lazy rute, veličina bundle-a po zoni; ispraviti očigledne probleme.
4. Responzivnost: prolaz kroz sve ekrane na 360/390/768/1440 i ispravke.
5. i18n: provera da nema nedostajućih ključeva i hardkodovanih stringova; SR tekstovi ne pucaju layout.
6. Obrisati `/dev/ui` stranicu (01-01) i druge privremene dev stvari.
7. `/cleanup` prolaz (check) i ispravke uz odobrenje vlasnika.

## Testiranje

1. Lighthouse rezultati zapisani u History; e2e i CI zeleni.
2. README pregledan na GitHub-u (render, slike, linkovi).

## Šta naučiti

1. Kako predstaviti tehničke odluke u README-u tako da ih regruter i tehnički intervjuer razumeju za minut.

## Reference

1. @context/project-overview.md (pogl. 1, 26, 29)
