# Current Feature: Dizajn referenca i radna pravila

## Status

Completed

## Faza i grana

<!-- npr. Faza 0, 1/5 — grana phase/00-setup -->
Faza 0, 1/5 — grana phase/00-setup (pravi se u ovom feature-u, od ažurnog develop-a)

## Goals

1. Grana `phase/00-setup` napravljena od ažurnog `develop`-a.
2. Skripta `context/design-reference/tools/unpack-design.mjs` (Node, bez zavisnosti — `node:zlib`, `node:fs`) raspakuje svaki originalni fajl: čita `manifest`, `page_order` i `template`, uzima naslove i dimenzije artboard-a, raspakuje stranicu pa njen unutrašnji bundle i snima samo unutrašnji `template` kao `screens/{id}-{slug}.html` (bez runtime skripti i fontova).
3. Originali premešteni u `context/design-reference/originals/` sa ASCII nazivima (10 fajlova, nazivi iz spec-a).
4. `context/design-reference/NOTES.md` sadrži: postupak uvoza i komandu za ponovno raspakivanje; indeks svih 123 ekrana (id, naziv, desktop/mobilni, širina × visina, ruta, fajl); paletu (potvrda tokena iz pogl. 26 + sve dodatne boje sa ulogom i predlogom naziva tokena); tipografsku skalu, radijuse, senke, breakpoint-e i visine kontrola; inventar zajedničkih CSS klasa/komponenti; logo (SVG putanja znaka i wordmark); šta dizajn ne pokriva i placeholder linkove.
5. Prazan `design-export/` obrisan.
6. `context/design-reference/PROMPTS.md` potvrđen na mestu.
7. Nijedna komponenta, stranica ni kod aplikacije nije napravljen.

## Notes

1. Ulaz: 10 fajlova u `design-export/` (originalni nazivi sa `–`, `·`, `&` i razmacima), ukupno 123 artboard-a, duplo spakovani (spoljni bundle → stranica iz `page_order` je opet bundle sa `template`-om).
2. U `screens/` ide samo čitljiv markup ekrana (`<x-dc>`, `<helmet>` sa `<style>`, zajedničke klase, inline `style`, media query-ji); dc-runtime i React se ne prenose.
3. Testiranje: 123 fajla u `screens/` koji se poklapaju sa indeksom; ručno otvoriti `09a`, `16b`, `30c`; originali se i dalje otvaraju u browseru.
4. Šta naučiti: bundle format (base64 + gzip u JSON-u) i `zlib.gunzipSync`.
5. Reference: overview pogl. 26 (paleta i dizajn sistem), `context/design-reference/PROMPTS.md`.
6. Iz `todo.md` nijedan odloženi zadatak nema okidač u ovom feature-u.
7. Šablon prompta za sledeće feature sesije je u spec-u (vizuelna referenca = ekrani iz `NOTES.md`, 1:1; ništa van feature-a se ne implementira).

## History

<!-- Zapis po feature-u, od najstarijeg ka najnovijem. Format naslova:
### Ponedeljak, 07.12.2026. | 14:30 — Naziv feature-a (Faza N, X/Y)
Bez naziva fajlova u tekstu. -->

### Ponedeljak, 07.12.2026. | 20:55 — Dizajn referenca i radna pravila (Faza 0, 1/5)

1. Napravljena je grana faze 0 od ažurnog develop-a.
2. Napisana je Node skripta bez zavisnosti koja raspakuje dvostruki bundle iz Claude Design-a (base64 + gzip u JSON-u) i snima 123 čitljiva ekrana, bez dc-runtime-a i fontova. Dc sintaksa šablona je ostavljena netaknuta.
3. Deset originala je premešteno pod ASCII nazive i i dalje se otvara u pregledaču. Privremeni folder izvoza je obrisan.
4. Napisane su beleške dizajna:
   1. indeks 123 ekrana sa rutama;
   2. potvrda tokena iz pogl. 26 i dodatne boje sa predlogom naziva tokena;
   3. tipografija, radijusi, senke, breakpoint-i i visine kontrola;
   4. inventar komponenti za 01-01 i logo;
   5. šta dizajn ne pokriva i placeholder linkovi.
5. Zabeleženo je 12 odstupanja dizajna od overview-a (cena po agentu, domen, veličine i tipovi fajlova, kanal tiketa, dodatne SLA opcije, AI kvote, KB i kategorije, pravila lozinke, naplata, maintenance). Odluka vlasnika: sve ostaje po overview-u.
6. Nijedna komponenta ni stranica nije napravljena. Build, lint, typecheck i testovi nisu pokrenuti jer projekat još nema npm komande (uvodi ih 00-02).
