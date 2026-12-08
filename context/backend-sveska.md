# Backend sveska

Lična beleška vlasnika: šta je urađeno na backend-u u svakom feature-u, **zašto baš tako** i koje su bile alternative i **zašto nisu alternative urađene**, plus koncepti koje vredi ponoviti. Služi za učenje i za pripremu tehničkih intervjua.

**Pravila upisa (za AI):**

1. Upis se **dopisuje na kraj** fajla, posle svakog završenog feature-a (vidi `ai-interaction.md`).
2. Naslov: `### Ponedeljak, 07.12.2026. | 14:30 — Faza 2, 2/4: Registracija i verifikacija`
3. Sadržaj: 3–6 numerisanih stavki (šta, zašto, alternativa i zašto nisu alternative urađene), pa red **Za ponavljanje:** sa 1–2 koncepta.
4. Na srpskom (ekavica); tehnički termini na engleskom.
5. Feature bez backend promena → jedan red: „Bez backend promena."
6. Postojeći upisi se ne menjaju.

---

### Ponedeljak, 07.12.2026. | 20:55 — Faza 0, 1/5: Dizajn referenca i radna pravila

Bez backend promena.

### Utorak, 08.12.2026. | 13:06 — Faza 0, 2/5: Monorepo inicijalizacija

1. **`shared` je „source-only" paket.** `package.json` izvozi direktno `src/index.ts`; nema build koraka ni `dist` foldera. Vite, `tsx` (dev API-ja), Vitest i `tsc` (typecheck) svi znaju da čitaju TypeScript, pa promena u `shared` odmah stiže u web i API. Alternative:
   1. build `shared`-a kroz `tsc` u `dist` — traži dodatni watch proces u dev-u, poštovanje redosleda build-a i `.d.ts` fajlove pre typecheck-a;
   2. custom export conditions (dev → `src`, produkcija → `dist`) — ista podešavanja na četiri mesta (TS, Vite, tsx, Vitest);
   3. Node-ovo izvršavanje `.ts` fajlova (type stripping) — `tsc` build API-ja bi tada uvukao `shared` izvorne fajlove van `rootDir`-a, a svi importi bi morali da nose `.ts` ekstenziju.
2. **Build API-ja kroz tsdown (bundler), ne `tsc`.** Jedino mesto gde TypeScript iz `shared`-a mora da postane JavaScript je produkcioni API. tsdown spaja `src/server.ts` + `shared` u jedan `dist/server.mjs`, a npm pakete (`express`, `zod`) ostavlja spolja — oni se učitavaju iz `node_modules` (opcija `deps.alwaysBundle: ['@deskvio/shared']`). Običan `tsc` emit ne radi sa source-only paketom (pukao bi na `rootDir`); ručno podešen esbuild bi radio isto, ali sa više konfiguracije.
3. **Express 5.3, ne 4.** Express 5 sam prosleđuje grešku iz `async` handler-a u error handler, pa ne trebaju `express-async-errors` ni wrapper-i (coding-standards, Backend 4). `app.ts` pravi aplikaciju (`createApp()`), a tek `server.ts` radi `listen` — Supertest testovi kasnije koriste `createApp()` bez otvaranja porta.
4. **Minimalan `config/env.ts` sa Zod-om** (samo `NODE_ENV` i `PORT`, default 4000). Pravilo je da se `process.env` čita samo na jednom mestu i da server ne startuje sa neispravnim env-om; ostale varijable iz pogl. 28.1 dodaje 00-04 kad dođu servisi koji ih koriste. `.env.example` već sadrži sve.
5. **Verzije i alati:** Node 26 (Active LTS) uz `engine-strict` — `npm install` odbija drugu verziju; TypeScript 6.0.3 umesto 7.0, jer `typescript-eslint` još ne podržava 7; tačno pinovane verzije (`save-exact`). npm 11.21 uvodi `allowScripts`: install skripte zavisnosti se izvršavaju samo uz eksplicitno odobrenje — odobren je jedino `esbuild@0.28.2` (koristi ga `tsx`).
6. **npm workspaces:** `npm install` u korenu instalira sve pakete u jedan `node_modules` i pravi symlink `node_modules/@deskvio/shared → packages/shared`, pa `import ... from '@deskvio/shared'` radi kao da je paket sa npm-a. `shared` ne sme da zavisi od app-ova jer bi nastao kružni graf (app → shared → app) i `shared` više ne bi mogao da se koristi i na webu i na API-ju. Alati za ceo repo (ESLint, Prettier, TypeScript, Vitest) su `devDependencies` u korenu; runtime paketi su `dependencies` u paketu koji ih koristi (`express` u `api`, `react` u `web`, `zod` u `shared` i `api`).

**Za ponavljanje:** workspace symlink (kako lokalni paket postaje „npm paket") · `dependencies` vs `devDependencies` (šta treba u produkciji, a šta samo za razvoj i build).

### Utorak, 08.12.2026. | 20:30 — Faza 0, 3/5: Docker za lokalnu bazu i Redis

1. **Docker Compose sa tri servisa: Postgres 18, Redis 8 i Upstash-kompatibilan proxy (serverless-redis-http).** Image je zamrznut šablon, container je pokrenuta instanca koja se briše i pravi ponovo za sekund, a volume je skladište van container-a. Zato baza ima named volume: bez njega bi `docker compose down` obrisao sve podatke. Postgres je 18, a ne najnoviji 19, jer Neon u produkciji podržava najviše 18; lokalno i produkcija moraju da se ponašaju isto. Portovi su vezani samo za `127.0.0.1`, pa baza nije dostupna iz lokalne mreže. Svaki servis ima healthcheck, a `db:up` radi `up --wait`, pa komanda završava tek kad su servisi zaista spremni (proxy bez healthcheck-a je prijavljivao „pokrenut" pre nego što je primao zahteve). Alternative:
   1. Postgres instaliran direktno na Windows — teško se usklađuje verzija sa produkcijom i ostaje „smeće" na sistemu;
   2. Neon dev grana umesto lokalne baze — zavisi od interneta i deli bazu sa drugim okruženjima.
2. **Upstash koristi REST, ne TCP.** Klasičan Redis klijent drži otvorenu TCP konekciju, što ne odgovara serverless okruženjima (funkcija živi sekundama, konekcije se ne mogu deliti ni čuvati). Upstash svaku komandu šalje kao HTTP zahtev (`POST ["PING"]` + Bearer token). Lokalno proxy prima isti REST zahtev i prosleđuje ga pravom Redis-u preko TCP-a, pa `@upstash/redis` radi identično lokalno i u produkciji; razlika je samo u URL-u i tokenu u env-u. Alternativa je bila besplatna Upstash dev baza — zavisi od interneta i deli kvotu, pa je ostala kao rezerva.
3. **Prisma 7.10.1 (stabilna), ne 8.** npm pod `latest` nudi Prismu 8, ali je to RC verzija i potpuno nova arhitektura („Prisma Next"). Prisma 7 donosi tri bitne promene u odnosu na ranije verzije:
   1. URL za CLI (migracije) je u `prisma.config.ts`, ne u šemi; čita se `DIRECT_URL`, jer migracije u produkciji moraju ići na direktnu konekciju, ne kroz Neon pooler;
   2. client se generiše u `src/generated/` (ne u `node_modules`), a do baze ide kroz **driver adapter** (`@prisma/adapter-pg`, običan `pg` drajver) bez Rust query engine-a;
   3. `.env` se ne učitava sam i `migrate dev` više ne pokreće `generate` — otud `postinstall` i `db:generate` skripta.
4. **`db.ts` je običan modul-singleton.** ES modul se izvršava jednom po procesu, pa svaki `import { db }` dobija istu instancu (i isti pool konekcija). `globalThis` trik iz Next.js primera nije potreban: on postoji zbog hot reload-a koji ponovo izvršava module u istom procesu, a `node --watch` restartuje ceo proces.
5. **Health: routes → controller → service, 503 ako bilo šta ne radi.** Servis paralelno proverava bazu (`SELECT 1`) i Redis (`PING`), svaku proveru sa timeout-om od 2 s, i vraća status po zavisnosti. Timeout je bitan jer Upstash klijent pri grešci ponavlja zahtev, pa bi health inače visio, a hosting bi probu proglasio neuspešnom zbog isteka, ne zbog tačnog odgovora. 503 (a ne 200 sa „error" u telu) je zato što hosting i load balancer gledaju samo HTTP status. Baza se posle restarta Postgres-a sama oporavlja (pool otvara nove konekcije), bez restarta API-ja.
6. **Usput rešeni problemi:**
   1. `KEY=` u `.env` daje prazan string, pa Zod `.default()` nije važio i API je pucao na `NODE_ENV`; sada se prazne vrednosti tretiraju kao nepostavljene;
   2. `tsx watch` na Node 26 se pod `concurrently` zaglavljivao pri učitavanju Prisma client-a, pa dev koristi Node-ov `--watch` sa tsx loader-om;
   3. ranjiv `effect` u Prisma CLI-ju (ReDoS) podignut je kroz npm `overrides` na popravljenu minor verziju, umesto da `npm audit fix` vrati Prismu na verziju 6.

**Za ponavljanje:** image vs container vs volume (zašto baza mora imati volume) · REST vs TCP za Redis u serverless okruženju (šta proxy oponaša lokalno).
