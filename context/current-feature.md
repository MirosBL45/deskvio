# Current Feature: Web osnova

## Status

Completed

## Faza i grana

<!-- npr. Faza 0, 1/5 — grana phase/00-setup -->
Faza 0, 5/5 — grana phase/00-setup (već postoji, nastavlja se na njoj; poslednji fajl faze → posle commit-a i push-a javiti vlasniku da otvori PR)

## Goals

1. Tailwind CSS v4 (Vite plugin) + `styles/globals.css` sa `@theme` tokenima iz overview pogl. 26 i dodatnim tokenima iz `NOTES.md` (boje, radijusi, font, breakpoint-i). Bez `tailwind.config`.
2. Geist font (sve težine korišćene u dizajnu), `font-variant-numeric: tabular-nums` kao utility.
3. shadcn/ui init (bez dark mode bloka); semantičke shadcn varijable (`primary`, `muted`, `ring`, `destructive`…) mapirane na naše tokene, da tokeni ostanu jedini izvor istine. Komponente se dodaju tek u 01-01.
4. TanStack Router (file-based sa Vite plugin-om ili code-based — izabrati i obrazložiti), tipizirane rute; za sada `/` i 404 placeholder.
5. TanStack Query: `QueryClient` sa razumnim podrazumevanim vrednostima (retry ne za 4xx), Devtools samo u dev-u.
6. react-i18next: `en` (default) i `sr`, namespace `common`, tipizirani ključevi (en kao izvor tipa), detekcija jezika (localStorage → pregledač), `Intl` helperi za datum, relativno vreme i brojeve.
7. API klijent (`lib/api-client.ts`): `fetch` wrapper sa `credentials: "include"`, JSON, `ApiError` sa `code` i `details`, mesto za automatski refresh (implementacija u 02-03).
8. `lib/utils.ts` sa `cn()`.
9. Početna stranica prikazuje health status API-ja kroz TanStack Query (dokaz da front ↔ back radi), na oba jezika.

## Notes

1. Polazno stanje: `apps/web` ima samo React + Vite i stranicu sa nazivom aplikacije iz shared paketa. Health šema, kodovi grešaka i format greške već postoje u `packages/shared` i koriste se odatle, ne pišu se ponovo.
2. Kroz Context7 proveriti (aktuelne verzije i API): Tailwind v4 + Vite plugin, shadcn/ui init za Vite i Tailwind v4, TanStack Router, TanStack Query + Devtools, i18next / react-i18next (tipizacija, detekcija jezika), paket za Geist font.
3. Verzije se pinuju tačno, kao u prethodnim feature-ima; proveriti kompatibilnost sa Vite 8, React 19 i TypeScript 6.
4. Odluke vlasnika (27.12.2026.):
   1. **Breakpoint-i:** uvode se odmah, ne u 01-01: `md` = 721px, plus pragovi 861 / 961 / 1181px iz dizajna (`NOTES.md`, odeljak 8).
   2. **Naziv `muted`:** `text-muted` ostaje naša boja prigušenog teksta (`#5F636B`), a shadcn pozadina `bg-muted` pokazuje na `surface-sunken`. Pre pisanja koda proveriti kroz Context7 kako Tailwind v4 to podržava.
   3. **`VITE_API_URL`:** vrednost uvek uključuje `/api`, a API klijent sam dodaje `/v1`. Lokalno `http://localhost:4000/api` (tako se proverava i CORS sa kolačićima), u produkciji `/api` preko rewrite-a.
5. Health vraća 503 sa telom health odgovora (ne u formatu greške) kad baza ili Redis ne rade — API klijent i početna moraju to da podnesu, kao i slučaj kad API uopšte ne radi (mrežna greška).
6. Težine fonta su 400, 500 i 600. Dodatne boje, radijusi, senke i tipografija su u `NOTES.md`, odeljci 5–7.
7. Početna, prekidač EN/SR i 404 su privremeni prikazi; prave komponente, layout-i i stranice stižu u fazi 1.
8. Sav vidljivi tekst ide kroz i18n; bez sirovih hex vrednosti u klasama, bez `dark:` varijanti i bez inline `style`-a. Prikaz proveriti i na 390px.
9. Nove komande, env vrednosti ili koraci setup-a → README i `.env.example`.
10. Testiranje:
    1. `npm run dev`: početna prikazuje „API: ok" (i grešku kad API ne radi).
    2. Prebacivanje EN/SR menja tekst; izbor preživi refresh.
    3. Tokeni potvrđeni u kompajliranom CSS-u (npr. `bg-surface`, `text-muted`, `rounded-md`).
    4. Build, lint, typecheck, testovi i format prolaze.
11. Šta naučiti: server state (TanStack Query) vs client state (Zustand) i zašto ih ne mešamo; zašto `credentials: "include"` i šta to traži od CORS-a na API-ju.
12. Reference: overview pogl. 22, 24, 26; `NOTES.md` (tokeni); `coding-standards.md` (Frontend, Tailwind CSS v4).
13. Iz `todo.md` nijedan odloženi zadatak nema okidač u ovom feature-u.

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

### Utorak, 08.12.2026. | 13:06 — Monorepo inicijalizacija (Faza 0, 2/5)

1. Postavljen je monorepo sa tri workspace-a (web, api, shared), zajedničkom strogom TypeScript konfiguracijom, ESLint-om sa type-checked pravilima i Prettier-om; verzije su proverene i tačno pinovane.
2. Node 26 (Active LTS) je obavezan za projekat. Vlasnik je instalirao nvm-windows u shim modu, pa projekat automatski koristi Node 26, a ostali projekti ostaju na Node 24.
3. TypeScript je ostao na 6.0 jer typescript-eslint još ne podržava verziju 7.
4. Shared paket se ne build-uje; web i dev API ga čitaju direktno iz izvornog koda, a produkcioni build API-ja ga ugrađuje u bundle (tsdown).
5. API ima health endpoint i minimalnu Zod validaciju env-a; web prikazuje naziv aplikacije iz shared paketa.
6. Dodati su primeri env fajlova sa svim varijablama, uputstvo za pokretanje u README-u, preporučene VS Code ekstenzije i LF kraj linija za ceo repo. Prettier preskače context dokumente i šablon PR-a.
7. npm install-skripta esbuild-a je eksplicitno odobrena (novi npm mehanizam allowScripts).
8. Build, lint, typecheck, testovi (bez testova, prolaze) i provera formatiranja prolaze na Node 26; vlasnik je proverio web i health u browseru.

### Utorak, 08.12.2026. | 20:30 — Docker za lokalnu bazu i Redis (Faza 0, 3/5)

1. Vlasnik je korak po korak instalirao WSL 2 i Docker Desktop. Prvo pokretanje je palo jer na sistemskom disku nije bilo slobodnog prostora; posle čišćenja npm keša Docker radi, a podaci ostaju na sistemskom disku jer je tamo sada više mesta.
2. Lokalni servisi rade kroz Docker Compose: Postgres 18 (ista major verzija kao Neon) sa bazama za razvoj i testove, Redis i Upstash-kompatibilan REST proxy. Svi imaju healthcheck, portovi su dostupni samo sa lokalne mašine, a podaci su u named volume-ima.
3. Uvedena je Prisma 7.10.1 (stabilna; Prisma 8 je još RC) sa driver adapterom za Postgres, praznom šemom i generisanim client-om van git-a; client se generiše posle instalacije. Uveden je i Upstash klijent.
4. Health proverava bazu i Redis sa timeout-om i vraća 503 ako nešto ne radi; posle povratka servisa sam se oporavlja.
5. Root skripte za lokalne servise i bazu (gore, dole, migracija, generisanje, status, Studio, reset), sa prosleđivanjem argumenata do Prisme. README ima sekciju o lokalnim servisima i rešavanju čestih problema.
6. Usput ispravljeno: prazne env vrednosti se tretiraju kao nepostavljene; dev API koristi Node-ov watch umesto tsx watch-a (zaglavljivao se pod concurrently na Node 26, zapisano u hard-features); ranjiva zavisnost Prisma CLI-ja podignuta kroz override (0 ranjivosti); Prisma install skripte odobrene.
7. Container Tools dodat u preporučene VS Code ekstenzije.
8. Provereno: servisi healthy, health ok i 503 kad Postgres ili proxy ne rade, podaci ostaju posle gašenja i ponovnog podizanja, Prisma Studio radi (vlasnik je proverio health i Studio u browseru). Build, lint, typecheck, testovi i format prolaze. Status migracija javlja grešku dok ne postoji prva migracija (modeli stižu u 02-01), što je očekivano.

### Petak, 18.12.2026. | 20:41 — API osnova (Faza 0, 4/5)

1. Od ovog feature-a commit poruke se pišu na engleskom (odluka vlasnika); ostala komunikacija i context fajlovi ostaju na srpskom.
2. Env se validira pri pokretanju; uz neispravan env server ispisuje svaku problematičnu varijablu i izlazi. Dodati su dozvoljeni origin web-a (obavezan) i broj proksija ispred API-ja.
3. API ima kompletan lanac middleware-a: logger sa request ID-jem (bez header-a, kolačića, tela i query string-a), bezbednosni header-i, CORS samo za web, provera origin-a za zahteve koji menjaju stanje, JSON body sa limitom i čitanje kolačića.
4. Uvedeni su centralni kodovi grešaka u deljenom paketu, klasa greške sa kodom i statusom, centralni error handler i 404 za nepostojeće rute. Odgovor nikad ne sadrži poruku ni stack; neočekivana greška se loguje u jednom redu sa request ID-jem.
5. Validacioni middleware proverava body, params i query odjednom i vraća sva pogrešna polja sa kodovima.
6. OpenAPI dokumentacija se generiše iz Zod šema (zod-openapi, bez proširivanja Zod-a) i servira kroz Swagger UI i kao JSON; health je prvi dokumentovan endpoint. Telemetrija Swagger paketa je isključena.
7. `trust proxy` radi sa brojem hop-ova, pa klijent ne može da podmetne svoju IP adresu.
8. Vitest i Supertest su podešeni za API, sa helperom koji pravi app i fiksnim test env-om; 26 testova pokriva validaciju, error handler, env, health, 404, proveru origin-a, header-e, dokumentaciju i trust proxy.
9. Provereno: vlasnik je u browseru proverio Swagger UI i health. Build, lint, typecheck, testovi i format prolaze. Za deploy (10-02) zapamćeno: produkcija mora imati `NODE_ENV=production`.

### Nedelja, 27.12.2026. | 23:36 — Web osnova (Faza 0, 5/5)

1. Uveden je Tailwind CSS v4 sa svim tokenima dizajna na jednom mestu (boje, radijusi, senke, tipografija, font, breakpoint-i). Podrazumevane Tailwind boje, radijusi, senke i breakpoint-i su uklonjeni, pa klasa van dizajna ne radi ništa. Font je Geist, hostovan uz aplikaciju.
2. Odluke vlasnika: breakpoint-i se uvode odmah (`md` 721px, `lg` 861px, `xl` 961px, `2xl` 1181px, bez `sm`); `text-muted` je boja teksta, a `bg-muted` pozadina; `VITE_API_URL` uvek uključuje `/api`, bez verzije.
3. shadcn/ui je podešen (Radix varijanta), a njegove varijable pokazuju na naše tokene. Potreban CSS je prebačen u projekat, pa sam paket nije zavisnost. `dark:` klase iz njegovih komponenti su neutralisane. Za spajanje klasa se koristi paket `cn`, koji shadcn komponente same uvoze.
4. TanStack Router je file-based (tipizirane rute, lazy učitavanje po ruti), sa početnom i privremenom 404 stranicom.
5. TanStack Query ne ponavlja zahteve posle 4xx grešaka; Devtools postoje samo u dev-u.
6. i18n na en i sr sa tipiziranim ključevima (ključ koji fali u srpskom obara typecheck), pamćenje izabranog jezika, detekcija iz pregledača i helperi za datum, broj i relativno vreme.
7. API klijent šalje kolačiće, proverava odgovor šemom i razlikuje grešku API-ja, nedostupan API i neočekivan odgovor. Mesto za automatski refresh (02-03) je označeno. Aplikacija odmah javlja ako adresa API-ja nije podešena.
8. Početna prikazuje stanje API-ja na oba jezika (ok, bez baze ili Redis-a, nedostupan).
9. Ranjiv `mysql2` iz Prisma CLI-ja podignut je kroz override (0 ranjivosti); ukloniti ga kad Prisma sama pređe na ispravljenu verziju.
10. Dodata su 23 testa za web logiku, ukupno 49.
11. Provereno: vlasnik je proverio stranicu u browseru; automatski su u Chrome-u provereni sva stanja API-ja, jezik posle osvežavanja, 404 i prikaz na 390px. Build, lint, typecheck, testovi i format prolaze.
12. Za 01-01 zapamćeno: klase shadcn komponenti prilagoditi našim tokenima (nema `sm:` ni podrazumevanih boja); radijus od 8px i boja nepročitanog reda još čekaju odluku.
