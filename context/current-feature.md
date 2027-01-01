# Current Feature: Layouti — app, portal, javni deo i admin

## Status

Completed

## Faza i grana

<!-- npr. Faza 0, 1/5 — grana phase/00-setup -->
Faza 1, 2/3 — grana phase/01-ui-and-layouts

## Goals

1. **AppShell** (`/app/*`, dizajn 08a–09d):
   1. desktop, sidebar: logo, org switcher sa planom, navigacija sa brojačima, korisnik i presence na dnu;
   2. desktop, top bar: globalna pretraga (samo UI), EN/SR, zvonce sa bedžom, avatar;
   3. mobilni: top bar i donja traka sa 4 stavke (dizajn nema drawer); „More" otvara bottom sheet.
2. **Navigacija opisana podacima:** ruta, ikonica, i18n ključ i potrebna permisija. Filtriranje po permisiji stiže u 03-01, a sada se sve vidi.
3. **Meni podešavanja** (dizajn 25a/25b): leva kolona na desktopu, a na mobilnom lista na `/app/settings` koja vodi na detalj.
4. **PortalShell** (`/portal/$slug/*`, dizajn 07 i 16): zaglavlje sa logom i nazivom organizacije (placeholder), linkovi (Home, My requests, Help articles, „Submit a request"), EN/SR, nalog; footer „Powered by Deskvio".
5. **PublicLayout** (dizajn 03): header (logo, Features, Pricing, Demo roles, Log in, „Try the live demo") i footer. Auth stranice imaju svoj layout prema 04–06.
6. **AdminShell** (`/admin/*`, dizajn 33): isti obrazac kao AppShell, sa istaknutom trakom „Platform admin".
7. **Prazne stranice** (naslov iz i18n) za svih 38 ruta iz overview pogl. 25.1, da navigacija radi.
8. **Aktivna ruta** je označena u navigaciji, uz `aria-current="page"`.

## Notes

1. Samo placeholder podaci: bez API poziva, bez zaštite ruta i bez backend promena. Pravi korisnik stiže u 02-03, a permisije i rad org switcher-a u 03-01.
2. **Odluke vlasnika (petak, 01.01.2027.):**
   1. **„More" na mobilnom** je bottom sheet: baza znanja, podešavanja, org switcher, EN/SR, nalog i odjava. Mobilni app te stavke nema na drugom mestu. U dizajnu „More" na ekranima podešavanja vodi na listu 25b, a na ostalim ekranima je mrtav link; do liste se sada stiže iz sheet-a.
   2. **„My tickets"** vodi na `/app/inbox?view=mine`, bez posebne rute, jer 04-03 drži poglede u URL-u.
   3. **Meni podešavanja** se pravi sada, sa rutom `/app/settings`, a ne u 07-03, jer stranice podešavanja stižu već od faze 3.
   4. **Org switcher** prikazuje tri demo organizacije sa kvačicom na aktivnoj; do 03-01 izbor samo zatvara meni. **Meni naloga** ima „Account settings" i „Log out" (do 02-03 vodi na `/login`).
   5. **Linkovi iz dizajna** koje spec nije navodio se prave: portal „Home" i „Submit a request", landing „Demo roles".
   6. **Globalna pretraga** je sada samo polje na desktopu, bez ikonice na mobilnom; dalje u `todo.md`, stavka 5.
3. Mere iz dizajna:
   1. sidebar 232px, org switcher 36px, stavka 34px; top bar 56px; donja traka 64px;
   2. portal: zaglavlje 64px, sadržaj do 1040px (gost u 07 do 1120px); landing: header 64px, sadržaj do 1264px;
   3. traka „Platform admin": najmanje 32px, `violet`; na mobilnom samo naziv, bez opisa i linka „Back to my workspace";
   4. prelaz na mobilni je `md` (721px).
4. Mobilni top bar zavisi od stranice (naslov, dugme nazad, akcije), a detalj tiketa (09c) nema ni njega ni donju traku. Zato svaka ruta sama opisuje svoj mobilni okvir.
5. Portal ima dva zaglavlja: gost (07: baza znanja i EN/SR) i prijavljen korisnik (16: puna navigacija i donja traka). `/rate/$token` koristi zaglavlje portala bez navigacije (20a).
6. Auth okviri se razlikuju: login je podeljen ekran (04), registracija ima header bez linije (05), a ostale stranice header sa linijom i centriranu karticu (06). Tamni „Demo access" panel na login-u stiže u 02-03.
7. Plan za sitnice koje spec ne određuje:
   1. placeholder korisnik je Jelena Ilić (Admin, Taskmint, Pro), jer se vidi cela navigacija; portal Laura Bennett, admin Nikola Stojanović; sve na jednom mestu, da se lako ukloni;
   2. `/app` preusmerava na `/app/inbox`;
   3. zvonce do 05-02 vodi na `/app/notifications`;
   4. u `packages/shared` ide samo lista naziva permisija, a mapa rola → permisije ostaje za 03-01;
   5. veličina logotipa po ekranima (znak/wordmark): sidebar 20/16, landing header 24/20, auth i landing footer 22/18, portal footer 16/14;
   6. „Settings" u sidebar-u vodi na `/app/settings/general` (kao u 25a), a na mobilnom iz „More" na `/app/settings`;
   7. meni podešavanja nema „Customers", jer je to u dizajnu tab pored „Team" na stranici članova (26a/26e);
   8. „More" u AdminShell-u je isti sheet sa manje stavki: „Back to my workspace", EN/SR i odjava, jer ih mobilni admin nema na drugom mestu.
8. Iz 01-01 i dalje važi:
   1. toast se postavlja po zoni (app, admin, portal), da ga landing ne učitava;
   2. ikonice su iz sopstvenog skupa, a nove se dodaju iz dizajna;
   3. ikonično dugme ima `aria-label` i tooltip; touch mete na mobilnom ≥ 44px; tekst u poljima 16px na mobilnom;
   4. bez fiksnih širina (srpski je 20–30% duži), bez hex vrednosti u klasama i bez inline `style`-a; sav tekst kroz i18n.
9. Postoji u dizajnu, a **ne pravi se** sada:
   1. bez rute u 25.1: „Platform settings", „Notifications" u podešavanjima, Privacy i Terms;
   2. kasniji feature-i: demo oznaka i prekidač role (39a, 09-03), dropdown notifikacija (05-02), traka impersonacije (09-02);
   3. sadržaj landing-a i dizajn stranica 404/403/500 (01-03). Do tada ostaju privremena 404 stranica i prikaz stanja API-ja na početnoj.
10. Kroz Context7 proveriti za TanStack Router: layout rute (sa putanjom i bez nje), podatke po ruti, `aria-current` i aktivno stanje linka (i kad zavisi od search params), deljenje koda po layout-u.
11. Testiranje:
    1. Sve rute iz 25.1 se otvaraju u odgovarajućem layout-u, na EN i SR.
    2. Desktop i mobilni prema dizajnu (1440 i 390); bez horizontalnog skrola na 360px, i na srpskom.
    3. Tastatura: navigacija, org switcher i meni naloga rade bez miša; „More" sheet se zatvara posle izbora.
    4. Build: landing i portal ne učitavaju kod AppShell-a; izmeriti veličinu po zoni.
    5. Unit testovi samo za čistu logiku navigacije (npr. aktivna stavka).
    6. Build, lint, typecheck, testovi i format prolaze.
12. Šta naučiti: layout rute u TanStack Router-u (zajednički okvir za grupu ruta) i zašto se zone (public/portal/app/admin) dele na posebne chunk-ove.
13. Reference: dizajn 03a/b, 04a/b, 05, 06, 07a/b, 08a/b, 09c, 16a/b, 20a, 25a/b, 33a/b, 39a; overview pogl. 7.2, 24 i 25.1; `NOTES.md`, odeljci 7–11.
14. Iz `todo.md` nijedan odloženi zadatak nema okidač u ovom feature-u; globalna pretraga (stavka 5) čeka 10-02.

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

### Četvrtak, 31.12.2026. | 16:08 — UI primitivi i logo (Faza 1, 1/3)

1. Napravljena je grana faze 1 od ažurnog develop-a.
2. Napravljeni su logo (svetla i tamna podloga, samo znak), favicon i svi primitivi iz dizajna: dugmad, polja i izbori, labele sa hint-om i greškom, bedževi, avatari, tabovi, segmentirana kontrola, tabela, paginacija, prazna stanja, greška i skeleton.
3. Dijalozi, sheet, meni, popover, tooltip, select i tabovi rade preko Radix-a, a toast preko Sonner-a. Ikonice su sopstveni skup iz dizajna, bez lucide-a.
4. Statusi i prioriteti su u deljenom paketu (samo vrednosti), a njihove boje i labele na jednom mestu u web-u. Dodati su i stilovi za AI blok, internu belešku i sistemski događaj.
5. Odluke vlasnika posle pregleda: nepročitano je blago ljubičasto, jer je boja iz dizajna bila previše slična izabranoj; tekst u poljima je 16px na mobilnom, zbog zumiranja u iOS Safari-ju.
6. Odstupanja od dizajna i shadcn-a:
   1. paginacija na mobilnom ima samo strelice i broj prikazanih redova, jer dugmad od 44px ne staju u red;
   2. confirm dijalog koristi običan Radix dijalog, da bi se zatvarao i klikom na pozadinu; fokus kreće sa „Cancel";
   3. meni na mobilnom ostaje padajući, a dizajn traži bottom sheet; rešava se po ekranu.
7. Privremena stranica sa svim komponentama postoji samo u dev-u; u produkciji vraća 404 i ne ulazi u bundle.
8. Radix je instaliran bez dupliranja njegovih pomoćnih paketa, koje je Prisma Studio već povukao u starijoj verziji. Početna je veća za 1.2 kB JS i 4.5 kB CSS (gzip); Radix i Sonner se učitavaju tek kad ih neka stranica koristi.
9. Ranjiv `minimatch` (koristi ga samo ESLint) ispravljen je na posebnoj fix grani, koju je vlasnik spojio u develop.
10. Dodato je 12 testova, ukupno 61.
11. Provereno: vlasnik je pregledao stranicu u browseru; automatski su u Chrome-u provereni mere i boje prema dizajnu, tastatura i fokus, kontrast, touch mete, oba jezika i prikaz na 390px. Na pravom telefonu i u Safari-ju nije provereno. Build, lint, typecheck i testovi prolaze.
12. Za 01-02 zapamćeno: toast se postavlja jednom po layout-u zone, da ga landing ne učitava.

### Petak, 01.01.2027. | 20:27 — Layouti: app, portal, javni deo i admin (Faza 1, 2/3)

1. Svaka zona ima svoj layout:
   1. radni prostor i admin dele isti okvir: sidebar i top bar na desktopu, donja traka i „More" sheet na mobilnom; admin ima i ljubičastu traku „Platform admin";
   2. portal ima zaglavlje za gosta i za prijavljenog korisnika, a stranica ocene samo naziv organizacije i jezik;
   3. landing ima header sa menijem i footer, a auth stranice tri okvira (podeljen ekran, široki, kartica).
2. Napravljene su prazne stranice za svih 38 ruta iz overview-a, na en i sr. Nepostojeća adresa unutar zone zadržava njen layout.
3. Navigacija je opisana podacima, zajedno sa potrebnom permisijom; filtriranje stiže u 03-01. U deljenom paketu je za sada samo lista naziva permisija.
4. Meni podešavanja je leva kolona na desktopu, a na mobilnom posebna lista.
5. Ljudi, organizacije i brojači su placeholder podaci na jednom mestu, da se lako uklone u 02-03, 03-01 i 04-03. Rute još nisu zaštićene.
6. Odluke vlasnika sa početka feature-a (sheet „More", „My tickets" kao pogled inbox-a, meni podešavanja odmah, globalna pretraga samo kao polje) upisane su u overview, naredne feature-e i odložene zadatke.
7. Odstupanja od dizajna i pravila, prihvaćena na review-u:
   1. „Submit a request" je između 721 i 860px samo ikonica bez tooltip-a, jer bi Radix tooltip portalu dodao oko 23 kB (gzip); tooltip nemaju ni ikonice koje postoje samo na mobilnom;
   2. „Settings" na desktopu vodi na listu podešavanja, koja odmah preusmerava na „General".
8. Landing i portal ne učitavaju kod radnog prostora. JS po zoni (gzip): landing 183 kB, login 170 kB, portal 188 kB, app 232 kB, admin 231 kB. Prevodi svih zona su u glavnom bundle-u (novi oko 2.6 kB).
9. Dodato je 25 testova za aktivnu stavku navigacije, ukupno 86.
10. Provereno: vlasnik je pregledao stranice u browseru. Automatski je u Chrome-u provereno 490 prikaza (sve rute, en i sr, od 360 do 1440px), tastatura, fokus, „More" sheet i vraćanje skrola. Na pravom telefonu i u Safari-ju nije provereno. Build, lint, typecheck, testovi i format prolaze.
11. Za 09-01 zapamćeno: link „Back to my workspace" iz dizajna nema smisla za Super Admina, jer nije član nijedne organizacije; predlog je da se ukloni.
