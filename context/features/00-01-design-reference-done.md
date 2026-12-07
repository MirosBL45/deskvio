# Dizajn referenca i radna pravila

## Pregled

Faza 0, fajl 1/5 — grana `phase/00-setup` (pravi se u ovom feature-u, od `develop`-a). Uvoz dizajna iz Claude Design-a kao lokalne reference. **U ovoj sesiji se NIŠTA ne gradi** — nema koda aplikacije, komponenti ni stranica.

## Zatečeno stanje

1. U `design-export/` (koren repoa) je 10 fajlova izvezenih iz Claude Design-a, sa originalnim nazivima (sa `–`, `·`, `&` i razmacima), ukupno 123 ekrana (artboard-a).
2. Fajlovi su **duplo spakovani**: spoljni HTML ima `<script type="__bundler/manifest">` (gzip + base64 asseti), `__bundler/page_order` i `__bundler/template` (iframe po artboard-u sa naslovom, npr. `09a Ticket detail — desktop — /app/tickets/TM-1042`, i dimenzijama). Svaka stranica iz `page_order` je opet bundle istog formata, čiji `template` sadrži stvarni markup ekrana (`<x-dc>`, `<helmet>` sa `<style>` blokom, `@font-face` za Geist, zajedničke CSS klase `.btn`, `.btn-primary`…, inline `style`, media query-ji za mobilni) plus generisani dc-runtime i React (ne prenose se u projekat).
3. U browseru se originali otvaraju normalno (dvoklik) — tako ih vlasnik pregleda.

## Zahtevi

1. Napraviti granu `phase/00-setup` od ažurnog `develop`-a.
2. Napisati skriptu `context/design-reference/tools/unpack-design.mjs` (Node, bez zavisnosti — `node:zlib`, `node:fs`) koja za svaki originalni fajl:
   1. čita `manifest`, `page_order` i `template`;
   2. iz `template` uzima naslove i dimenzije artboard-a (redosled = `page_order`);
   3. raspakuje svaku stranicu, pa njen unutrašnji bundle, i snima **samo unutrašnji `template`** (čitljiv markup ekrana) kao `context/design-reference/screens/{id}-{slug}.html` — npr. `09a-ticket-detail-desktop.html`;
   4. ne snima runtime skripte ni fontove (fontovi ostaju kao reference, Geist se u aplikaciji učitava posebno).
3. Originale premestiti u `context/design-reference/originals/` sa ASCII nazivima: `01-02-design-system-and-logo.html`, `03-landing.html`, `04-07-auth-and-portal-entry.html`, `08-11-inbox-ticket-notifications.html`, `12-15-dashboard-new-ticket-states.html`, `16-22-customer-portal-and-help-center.html`, `23-24-kb-editor-and-account-settings.html`, `25-32-org-admin-settings.html`, `33-36-platform-admin.html`, `37-39-system-feedback-demo-mode.html`.
4. Napisati `context/design-reference/NOTES.md`:
   1. kako je dizajn uvezen i kako se ponovo raspakuje (komanda za skriptu);
   2. **indeks svih 123 ekrana**: id, naziv, desktop/mobilni, širina × visina, ruta, fajl u `screens/`;
   3. paleta: potvrda tokena iz overview pogl. 26 + **sve dodatne boje** nađene u dizajnu (npr. boje pločica organizacija kao `#0E7C6F`, `#3B3F48`, `#9EA2AA`) sa ulogom i predlogom naziva tokena;
   4. tipografska skala, radijusi, senke, breakpoint-i (media query-ji) i visine kontrola iz CSS-a;
   5. inventar zajedničkih CSS klasa/komponenti (dugmad, bedževi, avatar + presence, tabele, chip, seg kontrola…) sa kratkim opisom — osnova za 01-01;
   6. logo: SVG putanja znaka i wordmark (koristi se u 01-01);
   7. lista onoga što dizajn **ne pokriva** (ako postoji) i interni linkovi između ekrana koji su samo placeholder-i.
5. Obrisati prazan `design-export/` folder.
6. Proveriti da je `context/design-reference/PROMPTS.md` (promptovi kojima je dizajn napravljen) na mestu.

## Šablon prompta za svaku sledeću feature sesiju

```
/feature load {NN-NN-naziv}
/feature start
Vizuelna referenca: ekrani {id-jevi} iz @context/design-reference/NOTES.md (1:1 izgled).
Ništa iz dizajna što feature ne opisuje se ne implementira.
```

## Testiranje

1. `screens/` ima 123 HTML fajla, nazivi se poklapaju sa indeksom u `NOTES.md`.
2. Nasumično otvoriti 3 raspakovana ekrana i potvrditi da je markup čitljiv i potpun (npr. `09a`, `16b`, `30c`).
3. Originali se i dalje otvaraju u browseru.
4. Nijedna komponenta ni stranica nije napravljena.

## Šta naučiti

1. Kako izgleda „bundle" format (base64 + gzip u JSON-u) i kako ga Node raspakuje kroz `zlib.gunzipSync`.

## Reference

1. @context/project-overview.md (pogl. 26)
2. @context/design-reference/PROMPTS.md
