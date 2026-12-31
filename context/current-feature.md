# Current Feature: UI primitivi i logo

## Status

Completed

## Faza i grana

<!-- npr. Faza 0, 1/5 — grana phase/00-setup -->
Faza 1, 1/3 — grana phase/01-ui-and-layouts

## Goals

1. **Logo:** `Logo` komponenta (znak + wordmark „deskvio") iz SVG-a u `NOTES.md`; varijante za svetlu i tamnu podlogu i samo znak; favicon iz znaka.
2. **Primitivi** prema ekranima 01a–01d:
   1. Button — primary, secondary, ghost, destructive, link; sm/md/lg; icon; disabled i loading;
   2. Input, Textarea, Select, Checkbox, Radio, Switch;
   3. Field — labela + hint + greška;
   4. Badge — status tiketa, prioritet, SLA (on track / at risk / breached), plan;
   5. Avatar — inicijali, slika, presence tačka, grupa avatara;
   6. Tabs, Segmented control (EN/SR), Chip, Kbd.
3. **shadcn komponente** (samo potrebne): Dialog, Sheet, DropdownMenu, Popover, Tooltip, Select, Tabs, Toast/Sonner, AlertDialog — stilizovane našim tokenima, touch mete ≥ 44px na mobilnom.
4. **Prikaz podataka:** Table (zaglavlje, red, hover, selektovan red), Pagination/„Load more", EmptyState, Skeleton, ErrorState sa „Retry".
5. **Stilovi za tiket** iz 01d: AI blok (tiha ikonica + labela), interna beleška (amber tint + „Internal"), sistemski događaj u threadu.
6. **Mapa statusa i prioriteta** → boja i i18n labela na jednom mestu (statusi i prioriteti iz `packages/shared`).
7. **Privremena dev stranica `/dev/ui`** (samo u dev buildu, briše se u 10-03) sa svim varijantama i stanjima, za vizuelnu proveru.

## Notes

1. Bez poslovne logike i bez backend promena.
2. Polazno stanje iz 00-05: svi tokeni su u `globals.css`, shadcn/ui je podešen (Radix varijanta), a nijedna komponenta još nije dodata. Podrazumevane Tailwind boje, radijusi, senke i `sm` breakpoint su uklonjeni, pa se klase preuzetih shadcn komponenti moraju prilagoditi našim tokenima.
3. **Odluke vlasnika (31.12.2026.):**
   1. **Radijus 8px** (ikonice-pločice, thumbnail priloga, radio kartica, callout): uvodi se token `radius-tile`.
   2. **Izabrano i nepročitano se razlikuju:** izabrano ostaje `selected` (`#E8EDFC`), a nepročitano dobija nove tokene: blago ljubičastu pozadinu `unread` (`#F1E6FA`; `#F1F4FD` iz dizajna je bila previše slična izabranoj, promenjeno posle pregleda stranice) i traku uz levu ivicu `unread-border` (`#9FB0E0`), uz plavu tačku iz dizajna. Trake nema u dizajnu, dodaje se po odluci vlasnika. `#9FB0E0` se ne koristi kao pozadina, jer sivi tekst na njoj ima kontrast 2.80:1. U tabeli tiketa nepročitan red ostaje kao u 01d: bez pozadine, samo tačka i podebljan tekst.
   3. **Statusi i prioriteti u `packages/shared`:** spec ih koristi odatle, ali ih uvodi tek 04-01. Sada se dodaju samo liste vrednosti i tipovi, a prelazi statusa ostaju za 04-01. SLA stanja i plan ostaju u web komponentama do 05-04 i 03-01.
   4. **Ikonice:** shadcn podrazumeva `lucide-react` (još nije instaliran), a dizajn ima svoje SVG ikonice (16px, stroke 1.5). Koriste se ikonice iz dizajna kao mali sopstveni skup, bez lucide zavisnosti. Razlog je izgled 1:1, a ne brzina (50 ikonica: 1.7 kB naspram 5.7 kB gzip).
   5. **Select:** dizajn crta native `select`, a spec ga navodi i kao primitiv i kao shadcn komponentu. Pravi se jedna komponenta, shadcn (Radix) Select, sa izgledom iz 01b. Razlog je isti izgled liste na svim uređajima; cena je oko 7.6 kB gzip. Stavke liste na mobilnom su ≥ 44px.
   6. **Tekst na `/dev/ui`:** labele samih komponenti idu kroz i18n, a naslovi i primeri na dev stranici su samo na engleskom (odobren izuzetak), jer ne ulaze u produkciju i brišu se u 10-03.
   7. **Tekst u poljima:** input, textarea i select imaju 16px na mobilnom, a 14px od `md` naviše. Dizajn svuda ima 14px, ali iOS Safari zumira stranicu kad fokus dobije polje sa tekstom manjim od 16px.
4. Kroz Context7 proveriti: shadcn/ui komponente (Radix varijanta, Tailwind v4), Sonner i kako TanStack Router izostavlja rutu iz produkcije. Verzije se pinuju tačno.
5. `/dev/ui` ne sme da uđe u produkcioni bundle. Generisano stablo ruta je u git-u, pa produkcioni build ne sme da ga menja.
6. Visine kontrola su u `NOTES.md`, odeljak 8. Gde beleške za mobilni navode 40px (malo dugme, čipovi pogleda), važi strože pravilo iz spec-a: ≥ 44px. Checkbox (16px) i switch (34 × 20) zadržavaju izgled, a touch meta se širi kroz labelu ili red.
7. Tabs, Select i Toast se prave po jednom: shadcn komponenta je naš primitiv, bez duplikata. Postojeći prekidač EN/SR prelazi na Segmented control.
8. Pravila iz dizajna:
   1. bez fiksnih širina na dugmadi, tabovima i zaglavljima (srpski je 20–30% duži);
   2. ikonično dugme uvek ima `aria-label` i tooltip;
   3. greška polja zamenjuje hint; loading zadržava širinu dugmeta;
   4. toast je dole desno na desktopu, a gore na mobilnom;
   5. modal ide na pun ekran na mobilnom, osim confirm dijaloga;
   6. boja nikad nije jedini znak: status ima tačku, prioritet stubiće, SLA sat, uvek uz labelu.
9. Kontrast (izračunat iz tokena): tekst bedževa, avatara, beleške i dugmadi prolazi AA. Ograničenja:
   1. `placeholder` samo na `surface` (na `background` je 4.22:1);
   2. ivica checkbox-a, radio-a i switch-a (`border-strong`) samo na `surface` (na `background` je 2.72:1);
   3. amber ikonica (High, at risk) uvek uz tekst, jer sama ima 2.34:1.
10. Postoji u 01a–01d, a spec ga ne traži, pa se **ne pravi** sada: kalendar, traka „Marko and Stefan are viewing", indikator kucanja, stavke sidebar-a (01-02), kompozer, streaming kursor, predlog trijaže, „Seen by" i prečice na tastaturi (`Kbd` je samo prikaz).
11. Sav tekst u komponentama kroz i18n (i skriveni tekst u shadcn komponentama, npr. „Close"); bez hex vrednosti u klasama, bez `dark:` varijanti i bez inline `style`-a.
12. Testiranje:
    1. `/dev/ui` uporediti sa 01a–01d i 02 (logo): 1:1 boje, radijusi, visine i razmaci.
    2. Tastatura: fokus vidljiv (2px ring + offset) na svim interaktivnim elementima.
    3. Kontrast AA za sve varijante, proveren alatom u browseru.
    4. Mobilni (390px): komponente ne pucaju, touch mete ≥ 44px.
    5. Unit testovi samo za čistu logiku (npr. inicijali), ne za komponente.
    6. Build, lint, typecheck, testovi i format prolaze.
13. Šta naučiti: kako shadcn „vendoruje" komponente u projekat (kod je naš) i zašto se mapiraju na tokene umesto da imaju svoje boje.
14. Reference: dizajn 01a, 01b, 01c, 01d, 02; overview pogl. 11.1, 12 i 26; `NOTES.md`, odeljci 5–10.
15. Iz `todo.md` nijedan odloženi zadatak nema okidač u ovom feature-u.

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
