# Coding Standards

## TypeScript

1. Strict mode svuda (`apps/web`, `apps/api`, `packages/shared`).
2. Bez `any` — pravi tipovi ili `unknown` + sužavanje.
3. Tipovi formi i API ulaza/izlaza dolaze iz Zod šema (`z.infer`) u `packages/shared`; ne pisati ih ručno dvaput.
4. Prisma tipovi ne izlaze iz `apps/api` — ka webu idu DTO-ovi definisani u `packages/shared`.
5. Type inference gde je očigledno, eksplicitni tipovi na granicama (exportovane funkcije, props, servisi).

## Naming

1. Fajlovi komponenti: PascalCase, isto ime kao komponenta (`TicketCard.tsx`).
2. Ostali fajlovi: kebab-case (`ticket-status.ts`, `tickets.service.ts`).
3. Funkcije i promenljive: camelCase. Konstante: SCREAMING_SNAKE_CASE.
4. Interfejsi: PascalCase sa `I` prefiksom (`ITicket`, `ITicketCardProps`).
5. Type alias-i: PascalCase sa `Type` na kraju (`TicketStatusType`, `ApiErrorType`).
6. TS enum-i (ako se koriste van Prisme): PascalCase sa `Enum` na kraju; članovi PascalCase.
7. Bez `I`/`T`/`E` prefiksa za klase, komponente, funkcije i promenljive.

## Komentari

1. Komentar samo kad kod ne objašnjava **zašto** (neočigledna odluka, zamka, bezbednosni razlog).
2. Jedan kratak red, na engleskom. Bez višeredih objašnjenja, bez „Step 1/Step 2" komentara, bez ponavljanja onoga što kod već kaže.
3. Bez zakomentarisanog koda. Ne diraj postojeće komentare.

## Monorepo

1. `packages/shared` ne zavisi ni od `apps/web` ni od `apps/api`, i nema runtime zavisnosti osim Zod-a.
2. Sve što važi i za web i za api (šeme, permisije, planovi, statusi, kodovi grešaka, tipovi događaja) živi u `shared`.
3. Komande se pokreću iz korena (`npm run dev`, `npm run test`…) kroz workspaces.

## Backend (Express)

## Backend (Express)

1. Slojevi po modulu: `*.routes.ts` (ruta + middleware) → `*.controller.ts` (čita validiran ulaz, poziva servis, vraća odgovor) → `*.service.ts` (poslovna logika + Prisma). Opciono `*.mapper.ts` za javne `select` objekte i mapiranje u DTO tog modula. Controller ne zna za Prismu; servis ne zna za `req`/`res`.
2. Servis prima `ctx` (`userId`, `orgId`, `role`, `permissions`) kao prvi argument — tenant nikad iz body-ja (overview pogl. 8). Svaki upit nad tenant podacima ima `orgId: ctx.orgId` u `where`; resurs iz druge organizacije vraća 404, ne 403 (ne otkriva se da postoji).
3. Svaki ulaz kroz `validate(schema)` middleware; servis radi sa već validiranim tipovima. Zod šeme koje koristi i frontend žive u `shared`.
4. Greške se bacaju kao `AppError(code, status)` i hvata ih centralni error handler. `code` dolazi iz centralne liste kodova u `shared` (frontend ih mapira na `t()`), nikad slobodan string. Bez `try/catch` samo radi prosleđivanja greške; async greške hvata Express (proveriti ponašanje verzije kroz Context7 u 00-04, **Napomena** od Express 5 verzije, async greške se hvataju automatski bez dodatnih wrappera; ako koristiš Express 4, potreban je express-async-errors ili wrapper, to proveri na početku i neka bude usklađeno za ceo projekat).
5. Odgovori vraćaju samo potrebna polja (eksplicitan `select` ili mapiranje u DTO) — nikad ceo Prisma objekat sa `passwordHash`, tokenima i sl.
6. Logovanje kroz pino logger (nikad `console.log`); bez tajni i ličnih podataka u logovima.
7. Env se čita isključivo iz `config/env.ts` (Zod-validiran), nigde `process.env` direktno.
8. Jedna funkcija = jedna odgovornost; ako ime funkcije mora da sadrži „i" (npr. `createAndNotify`), verovatno radi dve stvari — deli se. Funkcije kraće od ~50 linija gde je moguće.
9. DRY — gde šta ide:
   - Provera „sme li ova uloga ovu akciju" → middleware na ruti (npr. `requirePermission('project:update')`), ne ručno u svakom servisu.
   - Provera „postoji li resurs i pripada li ovom tenantu/korisniku" → privatni helper u `*.service.ts` (npr. `findOwnedOrThrow(ctx, id)`), umesto ponavljanja `findFirst` + `if (!x) throw` u svakoj metodi.
   - Javni `select` objekti i DTO mapiranje → `*.mapper.ts` modula; ono što koriste drugi moduli izvozi modul-vlasnik (npr. `userPublicSelect` iz `users` modula). Bez copy-paste `where`/`select` objekata kroz metode.
   - Generička logika koja se ponavlja u 2+ modula (paginacija, slug, slanje mejla, upload fajla) → `lib/` na serveru.
   - `shared` je samo za ono što koristi i frontend (Zod šeme, tipovi, kodovi grešaka) — nikad Prisma ni Node-only kod.
   - Izvlači se tek kad se ponavljanje stvarno pojavi na 2+ mesta. Bez apstrakcija za jednokratnu logiku i bez generičkih slojeva unapred (base repository, generic CRUD service i sl.).
10. Liste su uvek paginirane, sa maksimalnim `take` (npr. 100) — nikad `findMany` bez limita nad tabelom koja raste.
11. Bez upita u petlji (N+1) — koristiti `include`/`select` ili jedan upit sa `in`. Više upisa koji moraju da uspeju zajedno → `prisma.$transaction`.

## Baza (Prisma)

1. Šema se menja isključivo kroz `prisma migrate dev` (nikad `db push`); migracija po feature-u.
2. Pre commit-a proveri `npm run db:status`.
3. Upit po ID-ju nad tenant podacima: `findFirst({ where: { id, orgId } })`.
4. Operacije koje moraju uspeti zajedno → `$transaction`.
5. `$queryRaw` samo kao tagged template, samo za FTS i analitiku; `$queryRawUnsafe` zabranjen.
6. Svaki novi upit koji filtrira/sortira listu ima odgovarajući indeks.

## Frontend (React)

1. Samo funkcionalne komponente i hooks. Jedna komponenta = jedan posao; ciljano do ~150 linija, max ~200 — deli se tamo gde ima smisla, ne na silu.
2. DRY: ponovljiv UI izvući u manju komponentu; ponovljivu logiku u custom hook.
3. Podaci sa API-ja isključivo kroz TanStack Query (hook po domenu u `features/`). Bez `useEffect` + `fetch`.
4. Zustand samo za UI stanje koje ne pripada URL-u ni serveru.
5. Filteri, sort, paginacija, otvoren modal/sheet → search params (TanStack Router), tipizirani.
6. Forme: React Hook Form + `zodResolver` sa šemom iz `shared`.
7. Linkovi isključivo kroz `Link` iz TanStack Router-a sa tipiziranim rutama; spoljni linkovi `<a target="_blank" rel="noopener noreferrer">`.
8. Nula hardkodovanih UI stringova — sve kroz `t()`.
9. Pristupačnost: semantički HTML, vidljiv fokus, labele uvek vidljive, `aria-*` gde treba (Radix pokriva većinu), touch mete ≥ 44px na mobilnom.

## Tailwind CSS v4

1. Konfiguracija isključivo u CSS-u (`@theme` u `globals.css`) — **ne praviti** `tailwind.config.js/ts`.
2. Boje, radijusi, font samo kroz tokene; bez sirovih hex vrednosti u klasama.
3. Poštuj `suggestCanonicalClasses`: `min-h-45` umesto `min-h-[180px]` (180 = 45 × 4px).
4. `cn()` helper za uslovne klase; bez `@apply` osim izuzetno u `globals.css`.
5. Bez inline `style` atributa.
6. **Samo svetla tema — bez dark mode-a** i bez `dark:` varijanti.
7. Mobile-first: osnovne klase za mobilni, `md:`/`lg:` za veće ekrane.

## Slike

1. Avatari i logotipi: fiksne dimenzije (`width`/`height`), `loading="lazy"` van prvog ekrana.
2. Prilozi u threadu: thumbnail fiksne visine; puna slika tek na klik (lightbox/dialog).
3. `alt` uvek smislen (ime osobe za avatar, naziv fajla za prilog).

## Testiranje

1. Vitest za unit testove: `packages/shared` i čista logika u `apps/api` (ne komponente).
2. Supertest za API integracione testove nad test bazom; spoljni servisi mock-ovani (`vi.mock`).
3. Playwright za e2e (`e2e/`), samo ključni tokovi (overview pogl. 29).
4. Test fajl pored izvornog: `tickets.service.test.ts`, `ticket-status.test.ts`.
5. `vi.useFakeTimers()` za vremensku logiku (SLA, tokeni, limiti).
6. Komande: `npm run test` (sve), `npm run test:watch`, `npm run test:e2e`.

## Kvalitet

1. Bez neiskorišćenih import-a i promenljivih; bez `console.log` (osim u skriptama).
2. ESLint + Prettier čisti pre commit-a.
3. Svaka promena u načinu razvoja (nova komanda, env varijabla, servis, korak setup-a) → ažurirati `README.md` (developer onboarding na engleskom).
