# Landing i sistemske stranice

## Pregled

Faza 1, fajl 3/3 — grana `phase/01-ui-and-layouts`. Javna landing stranica i stranice grešaka. Poslednji fajl faze.

## Zahtevi

1. Landing (`/`, dizajn 03a/03b): hero sa mockup-om tiket ekrana (kako je u dizajnu), „How it works" (3 koraka), grid funkcija, poređenje planova Free vs Pro (cene iz `packages/shared/plans.ts`), sekcija „Try the demo — log in as any role" (link na `/login`), footer sa jednim redom da je reč o portfolio projektu. Sekcije nose `id` `features`, `pricing` i `demo`, jer na njih vode linkovi Features, Pricing i Demo roles iz header-a i footer-a (01-02).
2. Sav tekst kroz i18n (en + sr); kratak i pošten copy, bez tvrdnji o pravim klijentima.
3. Sistemske stranice (dizajn 37): 404 (nepoznata ruta), 403 (nema permisiju), 500 (error boundary sa „Try again"), Maintenance.
4. Globalni error boundary u ruteru koji prikazuje 500 stranicu; 404 kao „not found" ruta.
5. Meta: `<title>` i description po stranici (javne stranice), favicon iz 01-01.

## Testiranje

1. Landing 1:1 sa 03a i 03b; bez horizontalnog skrola na 360px.
2. Nepostojeća ruta → 404 u odgovarajućem layout-u; bačena greška u komponenti → 500.
3. EN/SR na svim stranicama.

## Šta naučiti

1. Error boundary u React-u / ruteru: šta hvata, a šta ne (async greške van rendera).

## Reference

1. Dizajn: 03a, 03b, 37a–37h
2. @context/project-overview.md (pogl. 7.3, 25.1)
