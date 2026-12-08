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
