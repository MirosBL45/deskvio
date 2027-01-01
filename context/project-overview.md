# DESKVIO — Project Overview

> **Namena dokumenta:** centralni izvor istine za arhitekturu, konvencije, model podataka i bezbednost. Feature fajlovi u `context/features/` referišu poglavlja odavde umesto da ih ponavljaju. Za IZGLED je izvor istine dizajn u `context/design-reference/` (pogl. 26). Projekat se radi **po fazama i feature fajlovima** (pogl. 31), nikad sve odjednom. Odluke u ovom dokumentu su dogovorene sa vlasnikom — ne menjati ih bez eksplicitnog odobrenja.

---

## 1. Kontekst i cilj

1. **Deskvio** je multi-tenant helpdesk / ticketing SaaS: firme (organizacije) primaju zahteve svojih korisnika kroz web portal, a njihov tim podrške ih rešava.
2. Projekat je **portfolio SaaS projekat, rađen po principima produkcione aplikacije**. Ne postoji pravi klijent i to se nigde ne tvrdi (ni u README-u, ni na landing stranici). Međutim, vlasnik bi voleo ako bi aplikacija bila toliko dobra i korisna da može da je nekada na neki način naplati, da li kroz prodaju aplikacije ili kroz ostvarivanje zarade od pravih klijenata.
3. Cilj vlasnika (Miroslav, frontend developer, koji već poznaje node.js i express.js) jeste da postane **fullstack** developer. Zato je backend namerno bogat: sopstveni auth, multi-tenancy, RBAC, real-time, pozadinski poslovi, naplata, AI integracija, testovi i deploy.
4. Ceo kod piše AI po feature fajlovima. Vlasnik radi arhitekturu, odluke, review i testiranje, a posle svakog feature-a dobija **Backend rezime** (vidi `ai-interaction.md`) koji se čuva u `context/backend-sveska.md`.
5. Aplikacija mora biti **lako proverljiva za regrutera i tehničkog teamleada firme**: demo mod sa „Login as…" dugmadima za svaku rolu (pogl. 27), i potpuna responzivnost (desktop i mobilni).

---

## 2. Proizvod ukratko i rečnik

| Pojam                      | Značenje                                                                                            |
| -------------------------- | --------------------------------------------------------------------------------------------------- |
| Organization (org, tenant) | Firma koja koristi Deskvio (npr. Taskmint). Sve poslovne podatke poseduje tačno jedna organizacija. |
| Customer                   | Krajnji korisnik organizacije koji šalje tikete kroz portal te organizacije.                        |
| Staff                      | Zaposleni organizacije: Agent, Supervisor, Admin.                                                   |
| Super Admin                | Vlasnik platforme Deskvio; nije član nijedne organizacije.                                          |
| Ticket                     | Zahtev korisnika; ima status, prioritet, kategoriju, dodeljenog agenta i SLA rokove.                |
| Reply / Internal note      | Javni odgovor (vidi ga korisnik) / interna beleška (vidi je samo staff).                            |
| SLA                        | Rok za prvi odgovor i za rešenje, po prioritetu; sat radi **24/7**.                                 |
| Portal                     | Javni deo organizacije: `/portal/{slug}` — prijava korisnika, tiketi, baza znanja.                  |
| Workspace (app)            | Radni prostor staff-a: `/app/...`.                                                                  |
| KB                         | Knowledge base — baza znanja (članci pomoći).                                                       |
| CSAT                       | Ocena zadovoljstva (1–5) koju korisnik daje posle rešenog tiketa.                                   |

**Demo organizacije (seed, pogl. 27):** Taskmint (SaaS alat za projekte, Pro, glavna demo org), Nordhaus Living (web shop nameštaja, Pro), Pixelforge Games (gaming studio, Free). Tiket ID-jevi: `TM-1042`, `NH-311`, `PF-87`.

---

## 3. Obim

### 3.1 Šta projekat JESTE

1. Javna landing stranica (opis, planovi, „Try the live demo").
2. Sopstveni auth: registracija, verifikacija email-a, login, sesije sa refresh rotacijom, odjava sa svih uređaja, reset lozinke, rate limit, lockout, Google OAuth (ručno, bez biblioteke).
3. Multi-tenancy sa izolacijom podataka i 5 rola (pogl. 7).
4. Pozivnice za staff i korisnike; samostalna registracija korisnika na portalu organizacije.
5. Tiketi: portal korisnika, inbox agenta, detalj tiketa, interne beleške, prilozi (slike), statusi kao state machine.
6. Real-time: notifikacije, živi chat na tiketu, indikator kucanja, „ko još gleda tiket", živi brojači na dashboard-u.
7. SLA politike i pozadinski poslovi koji prate rokove.
8. Baza znanja sa Postgres full-text pretragom.
9. CSAT ocene preko potpisanog jednokratnog linka.
10. Analitika (dashboard sa grafikonima).
11. Naplata kroz Stripe **test mode** (Free/Pro).
12. Tri AI funkcije (Claude Haiku) sa višeslojnom zaštitom kredita.
13. Super Admin: pregled platforme, organizacije, impersonacija, globalni audit log.
14. Audit log po organizaciji.
15. i18n: engleski (default) + srpski (latinica).
16. OpenAPI/Swagger dokumentacija API-ja.
17. Testovi (Vitest, Supertest, Playwright), CI (GitHub Actions), Docker za lokalni razvoj, Dockerfile za API.
18. Demo mod (seed, demo login, noćni reset, simulirani korisnik).

### 3.2 Šta projekat NIJE

1. ❌ Dark mode — samo svetla tema.
2. ❌ Email-to-ticket, chat widget, telefon, društvene mreže — **jedini kanal je web portal**.
3. ❌ Radno vreme u SLA-u (business hours) — SLA je 24/7.
4. ❌ Prava naplata — Stripe je isključivo u test modu.
5. ❌ Mobilna aplikacija (samo responzivan web).
6. ❌ Jezici osim en i sr; ćirilica za srpski.
7. ❌ Auth biblioteke (Better Auth, Passport, NextAuth, Auth0…) — auth je ručno pisan.
8. ❌ Next.js — frontend je React + Vite SPA.
9. ❌ Automatsko slanje AI odgovora — AI samo predlaže, agent uvek šalje sam.
10. ❌ Makroi, automatizacije pravila (if-this-then-that), SLA eskalacije na više nivoa, spajanje tiketa — van obima.

---

## 4. Tehnološki stack

| Sloj               | Tehnologija                                               | Napomena                                                                        |
| ------------------ | --------------------------------------------------------- | ------------------------------------------------------------------------------- |
| Monorepo           | npm workspaces                                            | `apps/web`, `apps/api`, `packages/shared`                                       |
| Jezik              | TypeScript (strict)                                       | svuda                                                                           |
| Frontend           | React + Vite                                              | SPA                                                                             |
| Stilovi            | Tailwind CSS v4                                           | tokeni u `@theme` (CSS), bez `tailwind.config`                                  |
| UI primitivi       | shadcn/ui (Radix)                                         | samo gde olakšava: Dialog, Sheet, DropdownMenu, Select, Tabs, Tooltip, Popover… |
| Routing            | TanStack Router                                           | tipizirane rute i search params                                                 |
| Server state       | TanStack Query                                            | sav podatak sa API-ja                                                           |
| Client state       | Zustand                                                   | samo UI stanje koje ne pripada URL-u ni serveru (npr. sidebar, draft kompozera) |
| Forme              | React Hook Form + Zod                                     | šeme iz `packages/shared`                                                       |
| i18n               | react-i18next                                             | en (default) + sr                                                               |
| Grafikoni          | Recharts                                                  | dashboard i super admin                                                         |
| Backend            | Node.js + Express                                         | REST API `/api/v1`                                                              |
| ORM / baza         | Prisma + PostgreSQL                                       | Neon u produkciji, Docker Postgres lokalno                                      |
| Validacija         | Zod                                                       | jedna šema za front i back (`packages/shared`)                                  |
| API dokumentacija  | OpenAPI iz Zod šema + Swagger UI                          | `/docs`                                                                         |
| Real-time          | Socket.io                                                 | autentifikovan handshake, sobe                                                  |
| Redis              | Upstash Redis (REST)                                      | rate limit, cache, presence, AI brojači                                         |
| Pozadinski poslovi | `node-cron` u API procesu                                 | SLA provera, noćni demo reset, simulirani korisnik (pogl. 12.4)                 |
| Fajlovi            | Cloudflare R2 (S3 API)                                    | presigned URL-ovi                                                               |
| Email              | Resend                                                    | transakcioni mejlovi, en/sr šabloni                                             |
| Plaćanja           | Stripe (test mode)                                        | Checkout + webhooks                                                             |
| AI                 | Anthropic Claude API — Haiku 5.5                          | model iz env-a, samo u `apps/api`                                               |
| Logovanje          | pino                                                      | strukturisani logovi, bez tajni i ličnih podataka                               |
| Bezbednost HTTP    | helmet, cors                                              | + origin provera (pogl. 9.6)                                                    |
| Testovi            | Vitest, Supertest, Playwright                             | pogl. 29                                                                        |
| CI                 | GitHub Actions                                            | lint, typecheck, testovi, build                                                 |
| Kontejneri         | Docker Compose (lokalno), Dockerfile (API)                | pogl. 30                                                                        |
| Hosting            | Vercel (web), Railway ili Render (API), Neon, Upstash, R2 | pogl. 30                                                                        |

**Verzije:** tačne verzije biblioteka se biraju i pinuju u feature-u u kom se paket uvodi, posle provere kroz Context7 (AGENTS.md, pravilo 5). Ovaj dokument namerno ne pinuje verzije.

---

## 5. Principi implementacije

1. **Server je jedina prava zaštita.** Svaki zahtev se tretira kao da dolazi od skripte: autentikacija, permisije, tenant i Zod validacija se proveravaju na API-ju. Provere u UI-ju su samo UX.
2. **Jedan izvor istine za pravila.** Role, permisije, planovi, statusi tiketa i prelazi, kodovi grešaka i Zod šeme žive u `packages/shared` i koriste ih i web i api.
3. **Tenant izolacija bez izuzetka** (pogl. 8).
4. **API vraća kodove, ne poruke.** Greške imaju stabilan `code` (`AUTH_INVALID_CREDENTIALS`, `TICKET_NOT_FOUND`…); prevod radi frontend.
5. **Stanje u URL-u:** filteri, sortiranje, paginacija, otvoren modal/sheet žive u search params (TanStack Router), ne u lokalnom state-u.
6. **Server state ≠ client state:** podaci sa API-ja isključivo kroz TanStack Query; Zustand samo za čisto UI stanje.
7. **Nula hardkodovanih stringova u UI-ju** — sve kroz i18n, uključujući enum labele i poruke grešaka.
8. **Tipizirano sve:** rute, i18n ključevi, Zod šeme kao izvor tipova (`z.infer`), Prisma tipovi samo u `apps/api`.
9. **Responzivnost je deo definicije gotovog** za svaki UI feature (desktop 1440 + mobilni 390, prema dizajnu).
10. **Kod, komentari, nazivi i UI na engleskom; context fajlovi na srpskom.** Komentari samo gde kod ne objašnjava „zašto", jedan kratak red.

---

## 6. Struktura monorepa

```
deskvio/
  apps/
    web/                          # React + Vite SPA
      src/
        routes/                   # TanStack Router rute
        components/
          ui/                     # primitivi (shadcn + sopstveni)
          layout/                 # AppShell, PortalShell, PublicLayout, nav
          tickets/ inbox/ portal/ kb/ dashboard/ settings/ admin/ ...
        features/                 # hooks + api pozivi po domenu (useTickets, useInbox...)
        lib/                      # api client, query client, socket client, utils (cn)
        stores/                   # Zustand store-ovi (samo UI stanje)
        i18n/                     # react-i18next init + locales/en, locales/sr
        styles/globals.css        # @import "tailwindcss" + @theme tokeni
    api/                          # Express API
      prisma/
        schema.prisma
        migrations/
        seed/                     # demo seed (pogl. 27)
      src/
        app.ts                    # Express app (middleware, rute) — bez listen
        server.ts                 # http server + Socket.io + cron start
        config/env.ts             # Zod-validiran env
        modules/                  # po domenu: auth, orgs, members, tickets, kb, csat,
                                  # notifications, sla, analytics, billing, ai, admin, audit
          tickets/
            tickets.routes.ts
            tickets.controller.ts
            tickets.service.ts
            tickets.test.ts
        middleware/               # authenticate, requirePermission, requirePlan,
                                  # validate, rateLimit, originCheck, errorHandler
        realtime/                 # Socket.io server, sobe, događaji, presence
        jobs/                     # cron poslovi
        lib/                      # db (Prisma singleton), redis, r2, email, ai, logger, tokens (Stripe SDK samo u modules/billing/providers/)
        openapi/                  # registry + generisanje dokumenta
      Dockerfile
  packages/
    shared/                       # deljeno između web i api
      src/
        schemas/                  # Zod šeme (auth, tickets, kb...)
        permissions.ts            # role → permisije
        plans.ts                  # Free/Pro → funkcije i limiti
        ticket-status.ts          # statusi + dozvoljeni prelazi
        error-codes.ts
        constants.ts
  e2e/                            # Playwright testovi
  docker-compose.yml
  .github/workflows/ci.yml
  context/                        # dokumentacija za AI i vlasnika (ne deployuje se)
```

---

## 7. Role i permisije

### 7.1 Role

| Rola         | Nivo      | Ko je                                           | Gde radi                |
| ------------ | --------- | ----------------------------------------------- | ----------------------- |
| `CUSTOMER`   | org       | korisnik organizacije                           | portal `/portal/{slug}` |
| `AGENT`      | org       | rešava tikete                                   | `/app`                  |
| `SUPERVISOR` | org       | agent + nadzor tima, SLA i analitike            | `/app`                  |
| `ADMIN`      | org       | upravlja organizacijom, članovima, naplatom     | `/app`                  |
| Super Admin  | platforma | vlasnik Deskvio platforme (`User.isSuperAdmin`) | `/admin`                |

Jedan korisnik može biti član više organizacija (različite role u svakoj). Staff ima **aktivnu organizaciju** u sesiji (org switcher u sidebar-u, a na mobilnom u „More" sheet-u); portal korisnika određuje organizaciju iz `{slug}` u URL-u.

### 7.2 Permisije (podaci u `packages/shared/src/permissions.ts`)

Permisije su stringovi `domen:akcija`; svaka rola ima listu. Backend proverava `requirePermission(...)`, frontend skriva elemente kroz `<Can permission="...">` i filtrira navigaciju.

| Permisija                                               |  CUSTOMER  | AGENT | SUPERVISOR | ADMIN |
| ------------------------------------------------------- | :--------: | :---: | :--------: | :---: |
| `ticket:create`                                         |     ✅     |  ✅   |     ✅     |  ✅   |
| `ticket:read:own` (samo svoji tiketi)                   |     ✅     |   —   |     —      |   —   |
| `ticket:read:all`                                       |     —      |  ✅   |     ✅     |  ✅   |
| `ticket:reply`                                          | ✅ (svoji) |  ✅   |     ✅     |  ✅   |
| `ticket:note` (interne beleške)                         |     —      |  ✅   |     ✅     |  ✅   |
| `ticket:update` (status, prioritet, kategorija, tagovi) |     —      |  ✅   |     ✅     |  ✅   |
| `ticket:assign:self`                                    |     —      |  ✅   |     ✅     |  ✅   |
| `ticket:assign:any`                                     |     —      |   —   |     ✅     |  ✅   |
| `ticket:delete`                                         |     —      |   —   |     —      |  ✅   |
| `kb:read`                                               |     ✅     |  ✅   |     ✅     |  ✅   |
| `kb:write` (draft)                                      |     —      |  ✅   |     ✅     |  ✅   |
| `kb:publish` / `kb:delete`                              |     —      |   —   |     ✅     |  ✅   |
| `analytics:read`                                        |     —      |   —   |     ✅     |  ✅   |
| `sla:manage`                                            |     —      |   —   |     —      |  ✅   |
| `members:read`                                          |     —      |   —   |     ✅     |  ✅   |
| `members:manage` (pozivnice, role, uklanjanje)          |     —      |   —   |     —      |  ✅   |
| `customers:manage` (blokiranje)                         |     —      |   —   |     ✅     |  ✅   |
| `settings:manage` (opšte, kategorije, tagovi)           |     —      |   —   |     —      |  ✅   |
| `billing:manage`                                        |     —      |   —   |     —      |  ✅   |
| `audit:read`                                            |     —      |   —   |     —      |  ✅   |
| `ai:use` (uz Pro plan)                                  |     —      |  ✅   |     ✅     |  ✅   |

Super Admin ima zasebne `platform:*` permisije (`platform:read`, `platform:impersonate`, `platform:audit`) koje ne zavise od članstva.

### 7.3 Planovi (podaci u `packages/shared/src/plans.ts`)

| Funkcija                                     | Free                                        | Pro                                |
| -------------------------------------------- | ------------------------------------------- | ---------------------------------- |
| Tiketi, portal, baza znanja, CSAT, real-time | ✅                                          | ✅                                 |
| Broj staff članova                           | do 3                                        | neograničeno                       |
| SLA                                          | jedna podrazumevana politika (samo čitanje) | prilagođene politike po prioritetu |
| Analitika (dashboard)                        | zaključano (upsell)                         | ✅                                 |
| AI funkcije                                  | zaključano (upsell)                         | ✅ (uz limite, pogl. 19)           |
| Cena                                         | $0                                          | $29 / mesec (test mode)            |

Backend proverava plan kroz `requirePlan(feature)`; UI prikazuje zaključano stanje sa diskretnim „Available on Pro" (dizajn 10, 13, 28c, 30c).

---

## 8. Multi-tenancy

1. Model: **deljena baza, deljene tabele, kolona `orgId`** na svakoj tenant tabeli (i denormalizovano na podređenim tabelama kao `Message`, `Attachment`, `TicketEvent` — da svaki upit može da filtrira direktno).
2. `orgId` se **nikad ne uzima iz body-ja ili query-ja**. Za staff dolazi iz sesije (aktivna organizacija, proverena kroz `Membership`), za portal iz `slug`-a + `Membership` korisnika.
3. Svaki servis prima `ctx` (`{ userId, orgId, role, permissions, impersonatorId? }`) i svaki Prisma upit nad tenant podacima sadrži `orgId` u `where`. Upit po `id`-ju je uvek `findFirst({ where: { id, orgId } })`, nikad goli `findUnique({ where: { id } })`.
4. Nepostojeći i tuđi resurs vraćaju **isti 404** (ne 403) — da se ne otkriva postojanje tuđih podataka.
5. Supertest testovi za svaki modul imaju obavezan slučaj „korisnik org A ne vidi/menja podatke org B".
6. Redis ključevi, Socket.io sobe i R2 ključevi takođe nose `orgId`.

---

## 9. Autentikacija i sesije

### 9.1 Lozinke

1. Hash: **argon2id** (paket se bira u 02-02; prednost paketu sa prebuilt binarnim fajlovima, zbog Windows-a i Docker-a).
2. Pravila: min 10 karaktera, max 128; provera protiv liste najčešćih lozinaka nije obavezna.
3. Email se normalizuje (trim + lowercase) pre upisa i poređenja.

### 9.2 Tokeni i kolačići

| Token                              | Format                                                                                                                         | Trajanje         | Gde                                           |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | ---------------- | --------------------------------------------- |
| Access token                       | JWT (HS256, biblioteka `jose`), claims: `sub`, `orgId` (aktivna org, staff), `sid` (session id), `imp` (impersonator, opciono) | 15 min           | httpOnly kolačić `dv_at`                      |
| Refresh token                      | nasumičan (32 bajta), u bazi samo SHA-256 hash                                                                                 | 30 dana (klizno) | httpOnly kolačić `dv_rt`, `Path=/api/v1/auth` |
| Email verifikacija / reset lozinke | nasumičan, u bazi hash, jednokratan                                                                                            | 24 h / 1 h       | link u mejlu                                  |
| Pozivnica                          | nasumičan, u bazi hash                                                                                                         | 7 dana           | link u mejlu                                  |
| CSAT                               | potpisan (HMAC) + jednokratnost kroz bazu                                                                                      | 14 dana          | link u mejlu (pogl. 16)                       |
| Socket ticket                      | nasumičan, Redis, jednokratan                                                                                                  | 30 s             | handshake (pogl. 13.2)                        |

Kolačići: `HttpOnly`, `Secure` (u produkciji), `SameSite=Lax`. Oba tokena su u kolačićima — JavaScript ih nikad ne vidi (zaštita od XSS krađe).

### 9.3 Refresh rotacija i reuse detection

1. Svaki `POST /auth/refresh` poništava stari refresh token i izdaje novi u istoj **familiji** (`Session.familyId`).
2. Ako stigne već iskorišćen (opozvan) refresh token → to je znak krađe: **opoziva se cela familija** i korisnik mora ponovo da se prijavi.
3. Logout opoziva tekuću sesiju; „Log out of all devices" opoziva sve sesije korisnika.
4. Lista aktivnih sesija (uređaj, IP/lokacija grubo, poslednja aktivnost) je u podešavanjima naloga (dizajn 24a).
5. Frontend: kad API vrati `AUTH_TOKEN_EXPIRED`, API klijent jednom pozove refresh i ponovi zahtev; paralelni zahtevi čekaju isti refresh (bez „refresh oluje").

### 9.4 Registracija, verifikacija, reset

1. Dva puta registracije (dizajn 05): **kreiranje organizacije** (korisnik postaje ADMIN, plan Free) i **korisnik portala** (`/portal/{slug}` → CUSTOMER u toj organizaciji).
2. Login je moguć tek posle verifikacije email-a (osim za Google nalog i demo korisnike). Neverifikovan korisnik dobija `AUTH_EMAIL_NOT_VERIFIED` i opciju ponovnog slanja.
3. Reset lozinke: odgovor je uvek isti, postoji li email ili ne (bez enumeracije naloga). Uspešan reset opoziva sve sesije.

### 9.5 Zaštita od napada na login

1. Rate limit (Upstash): login 10 / 15 min po IP-u i 5 / 15 min po email-u; registracija, reset i ponovno slanje verifikacije imaju svoje limite.
2. **Lockout:** 5 uzastopnih neuspešnih pokušaja → nalog zaključan 15 minuta (`User.lockedUntil`); poruka „Account locked" sa preostalim vremenom (dizajn 06).
3. Odgovor na pogrešan email i pogrešnu lozinku je isti (`AUTH_INVALID_CREDENTIALS`).

### 9.6 CSRF i CORS

1. `SameSite=Lax` kolačići + **origin provera**: svaki zahtev koji menja stanje (POST/PUT/PATCH/DELETE) mora imati `Origin` iz liste dozvoljenih (env `WEB_ORIGIN`), inače `403`.
2. CORS dozvoljava samo `WEB_ORIGIN`, sa `credentials: true`.
3. Izuzetak od origin provere: Stripe webhook (proverava se potpis, pogl. 18).

### 9.7 Google OAuth (ručno, bez biblioteke)

1. Authorization Code flow + **PKCE** (`code_verifier` / `code_challenge` S256) + `state` (CSRF) i `nonce`; oba se čuvaju u kratkom httpOnly kolačiću.
2. Callback na API-ju razmenjuje `code` za tokene, proverava ID token (potpis preko Google JWKS, `iss`, `aud`, `exp`, `nonce`) i uzima `sub`, `email`, `email_verified`.
3. Povezivanje: postoji korisnik sa istim verifikovanim email-om → povezuje se `googleId`; inače se kreira nov nalog. Google nalog je automatski verifikovan.
4. Google prijava služi za login postojećih članova i za registraciju korisnika portala; organizacija se ne kreira automatski.

### 9.8 Impersonacija (Super Admin)

1. Super Admin bira admina organizacije i dobija sesiju sa `imp` claim-om (ID super admina) — kratkog trajanja (30 min), bez refresh tokena.
2. Tokom impersonacije u UI-ju stoji nemoguće-za-propustiti traka (dizajn 35) sa „Exit".
3. Svaka akcija tokom impersonacije upisuje se u audit log sa `impersonatorId`. Zabranjeno tokom impersonacije: promena lozinke/email-a, naplata, brisanje organizacije.

---

## 10. Model podataka (Prisma)

> Ciljna šema. Uvodi se **postepeno, migracijom po feature-u** (svaki feature dodaje svoje modele), ne odjednom. Detalje Prisma verzije (generator, config, driver adapter) proveriti kroz Context7 u feature-u 02-01.

```prisma
enum Role { CUSTOMER AGENT SUPERVISOR ADMIN }
enum Plan { FREE PRO }
enum Locale { EN SR }
enum MembershipStatus { ACTIVE BLOCKED }
enum TokenPurpose { EMAIL_VERIFY PASSWORD_RESET }
enum TicketStatus { NEW OPEN PENDING ON_HOLD SOLVED CLOSED }
enum TicketPriority { LOW MEDIUM HIGH URGENT }
enum MessageKind { REPLY NOTE }
enum ArticleStatus { DRAFT PUBLISHED }
enum AiFeature { SUMMARY TRIAGE REPLY }
enum SubscriptionStatus { ACTIVE PAST_DUE CANCELED INCOMPLETE }  // normalizovan; provajder mapira svoje statuse

model User {
  id               String    @id @default(cuid())
  email            String    @unique            // normalizovan (lowercase)
  passwordHash     String?                      // null za čist Google nalog
  name             String
  avatarKey        String?                      // R2 ključ (javni bucket)
  locale           Locale    @default(EN)       // jezik UI-ja i mejlova
  emailVerifiedAt  DateTime?
  googleId         String?   @unique
  isSuperAdmin     Boolean   @default(false)
  isDemo           Boolean   @default(false)
  failedLoginCount Int       @default(0)
  lockedUntil      DateTime?
  createdAt        DateTime  @default(now())
  updatedAt        DateTime  @updatedAt
  memberships      Membership[]
  sessions         Session[]
}

model Organization {
  id               String   @id @default(cuid())
  name             String
  slug             String   @unique            // /portal/{slug}
  ticketPrefix     String   @unique            // "TM" → TM-1042
  ticketCounter    Int      @default(0)        // atomski increment pri kreiranju tiketa
  logoKey          String?
  defaultLocale    Locale   @default(EN)
  timezone         String   @default("Europe/Belgrade")  // samo prikaz; SLA je 24/7 u UTC
  plan             Plan     @default(FREE)
  billingProvider  String?                     // "stripe" — ko vodi naplatu za ovu org
  billingCustomerId String?                    // ID kupca kod provajdera
  isDemo           Boolean  @default(false)
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt
  @@unique([billingProvider, billingCustomerId])
}

model Membership {
  id        String           @id @default(cuid())
  userId    String
  orgId     String
  role      Role
  status    MembershipStatus @default(ACTIVE)
  createdAt DateTime         @default(now())
  @@unique([userId, orgId])
  @@index([orgId, role])
}

model Session {                                 // jedan red = jedan refresh token
  id          String    @id @default(cuid())
  userId      String
  familyId    String                            // reuse detection (9.3)
  tokenHash   String    @unique
  expiresAt   DateTime
  revokedAt   DateTime?
  replacedById String?
  userAgent   String?
  ip          String?
  lastUsedAt  DateTime  @default(now())
  createdAt   DateTime  @default(now())
  @@index([userId])
  @@index([familyId])
}

model VerificationToken {
  id        String       @id @default(cuid())
  userId    String
  purpose   TokenPurpose
  tokenHash String       @unique
  expiresAt DateTime
  usedAt    DateTime?
  createdAt DateTime     @default(now())
}

model Invite {
  id          String    @id @default(cuid())
  orgId       String
  email       String
  role        Role
  tokenHash   String    @unique
  invitedById String
  expiresAt   DateTime
  acceptedAt  DateTime?
  revokedAt   DateTime?
  createdAt   DateTime  @default(now())
  @@index([orgId])
}

model Category { id String @id @default(cuid())  orgId String  name String  @@unique([orgId, name]) }
model Tag      { id String @id @default(cuid())  orgId String  name String  @@unique([orgId, name]) }

model Ticket {
  id                  String         @id @default(cuid())
  orgId               String
  number              Int                         // po organizaciji; prikaz {prefix}-{number}
  subject             String
  status              TicketStatus   @default(NEW)
  priority            TicketPriority @default(MEDIUM)
  categoryId          String?
  requesterId         String                      // CUSTOMER (ili staff koji otvara u ime korisnika)
  assigneeId          String?
  firstResponseDueAt  DateTime?
  resolutionDueAt     DateTime?
  firstRespondedAt    DateTime?
  solvedAt            DateTime?
  closedAt            DateTime?
  firstResponseBreachedAt DateTime?
  resolutionBreachedAt    DateTime?
  atRiskNotifiedAt    DateTime?
  aiSummary           String?
  aiSummaryAt         DateTime?
  createdAt           DateTime       @default(now())
  updatedAt           DateTime       @updatedAt
  tags                TicketTag[]
  @@unique([orgId, number])
  @@index([orgId, status])
  @@index([orgId, assigneeId, status])
  @@index([orgId, createdAt])
  @@index([orgId, resolutionDueAt])
  @@index([requesterId])
}

model TicketTag { ticketId String  tagId String  @@id([ticketId, tagId]) }

model Message {
  id        String      @id @default(cuid())
  orgId     String
  ticketId  String
  authorId  String
  kind      MessageKind @default(REPLY)
  body      String                              // plain text / markdown bez HTML-a
  createdAt DateTime    @default(now())
  @@index([ticketId, createdAt])
}

model Attachment {
  id         String   @id @default(cuid())
  orgId      String
  ticketId   String
  messageId  String?                            // null dok poruka nije poslata
  uploaderId String
  key        String   @unique                   // privatni R2 bucket
  fileName   String
  mime       String
  size       Int
  createdAt  DateTime @default(now())
  @@index([ticketId])
}

model TicketEvent {                             // activity log tiketa (sistemski događaji u threadu)
  id        String   @id @default(cuid())
  orgId     String
  ticketId  String
  actorId   String?                             // null = sistem (SLA job, AI)
  type      String                              // STATUS_CHANGED, ASSIGNED, PRIORITY_CHANGED...
  data      Json
  createdAt DateTime @default(now())
  @@index([ticketId, createdAt])
}

model SlaPolicy {
  id                   String         @id @default(cuid())
  orgId                String
  priority             TicketPriority
  firstResponseMinutes Int
  resolutionMinutes    Int
  @@unique([orgId, priority])
}

model Notification {
  id        String    @id @default(cuid())
  orgId     String
  userId    String
  type      String                              // ASSIGNED, NEW_REPLY, MENTION, SLA_AT_RISK, SLA_BREACHED
  ticketId  String?
  data      Json
  readAt    DateTime?
  createdAt DateTime  @default(now())
  @@index([userId, readAt, createdAt])
}

model AuditLog {
  id             String   @id @default(cuid())
  orgId          String?                        // null = platformski događaj
  actorId        String?
  impersonatorId String?
  action         String                         // MEMBER_ROLE_CHANGED, TICKET_DELETED, SETTINGS_UPDATED...
  targetType     String?
  targetId       String?
  metadata       Json?
  ip             String?
  createdAt      DateTime @default(now())
  @@index([orgId, createdAt])
  @@index([createdAt])
}

model KbSection { id String @id @default(cuid())  orgId String  name String  order Int @default(0)  @@unique([orgId, name]) }

model KbArticle {
  id           String        @id @default(cuid())
  orgId        String
  sectionId    String?
  slug         String
  title        String
  excerpt      String?
  body         String                          // markdown, bez sirovog HTML-a
  locale       Locale        @default(EN)      // određuje FTS konfiguraciju (pogl. 15)
  status       ArticleStatus @default(DRAFT)
  authorId     String
  helpfulYes   Int           @default(0)
  helpfulNo    Int           @default(0)
  publishedAt  DateTime?
  createdAt    DateTime      @default(now())
  updatedAt    DateTime      @updatedAt
  searchVector Unsupported("tsvector")?        // generated kolona + GIN indeks (raw SQL u migraciji)
  @@unique([orgId, slug])
  @@index([orgId, status])
}

model CsatRating {
  id        String   @id @default(cuid())
  orgId     String
  ticketId  String   @unique                   // jedna ocena po tiketu
  rating    Int                                // 1–5
  comment   String?
  createdAt DateTime @default(now())
  @@index([orgId, createdAt])
}

model Subscription {
  id                     String             @id @default(cuid())
  orgId                  String             @unique
  provider               String                                // "stripe" (BILLING_PROVIDER)
  providerSubscriptionId String
  providerPriceId        String
  priceAmount            Int                                   // u centima, iz webhook-a — MRR bez poziva provajdera
  currency               String                                // ISO kod, npr. "eur"
  status                 SubscriptionStatus
  currentPeriodEnd       DateTime
  cancelAtPeriodEnd      Boolean            @default(false)
  createdAt              DateTime           @default(now())
  updatedAt              DateTime           @updatedAt
  @@unique([provider, providerSubscriptionId])
}

model PaymentEvent {                            // idempotentnost webhook-a, po provajderu
  provider    String
  eventId     String                            // ID događaja kod provajdera
  type        String
  processedAt DateTime @default(now())
  @@id([provider, eventId])
}

model AiUsage {
  id           String    @id @default(cuid())
  orgId        String
  userId       String
  feature      AiFeature
  ticketId     String?
  inputTokens  Int
  outputTokens Int
  createdAt    DateTime  @default(now())
  @@index([orgId, createdAt])
  @@index([userId, createdAt])
}
```

**Napomene uz model:**

1. Relacije (`@relation`) su izostavljene radi preglednosti — dodaju se u implementaciji za svaki `...Id` (sa `onDelete` gde ima smisla: npr. `Message`, `Attachment`, `TicketEvent`, `TicketTag` → `Cascade` sa tiketom).
2. Tiket broj: `ticketCounter` se uvećava atomski (`update ... increment` u transakciji sa kreiranjem tiketa) — nikad `max(number) + 1`.
3. Prikaz ID-ja tiketa (`TM-1042`) se gradi iz `ticketPrefix` + `number`; URL koristi taj prikaz.
4. Ključevi fajlova u bazi, nikad pun URL (pogl. 20).
5. `$queryRaw` je dozvoljen **samo** za full-text pretragu i analitičke agregacije koje Prisma ne ume — isključivo kroz tagged template (parametrizovano), nikad `$queryRawUnsafe`.

---

## 11. Tiketi

### 11.1 Statusi i prelazi (`packages/shared/src/ticket-status.ts`)

| Status    | Značenje                                            | Prikaz korisniku (portal) |
| --------- | --------------------------------------------------- | ------------------------- |
| `NEW`     | tek kreiran, niko nije odgovorio                    | „Received"                |
| `OPEN`    | agent radi na tiketu                                | „We're working on it"     |
| `PENDING` | čeka se odgovor korisnika                           | „Waiting for your reply"  |
| `ON_HOLD` | čeka se treća strana / interno                      | „We're working on it"     |
| `SOLVED`  | agent označio kao rešeno                            | „Solved"                  |
| `CLOSED`  | konačno zatvoren (posle 7 dana u SOLVED, ili ručno) | „Closed"                  |

Dozvoljeni prelazi (sve ostalo → `TICKET_INVALID_TRANSITION`):

1. `NEW` → `OPEN`, `PENDING`, `ON_HOLD`, `SOLVED`
2. `OPEN` → `PENDING`, `ON_HOLD`, `SOLVED`
3. `PENDING` → `OPEN`, `ON_HOLD`, `SOLVED`
4. `ON_HOLD` → `OPEN`, `PENDING`, `SOLVED`
5. `SOLVED` → `OPEN` (ponovo otvaranje), `CLOSED`
6. `CLOSED` → nema prelaza (korisnik otvara nov tiket)

Automatski prelazi: odgovor korisnika na `PENDING` ili `SOLVED` → `OPEN`; prvi javni odgovor agenta na `NEW` → `OPEN` (ako agent ne izabere drugo); `SOLVED` stariji od 7 dana → `CLOSED` (cron); korisnik klikne „This solved my issue" → `SOLVED`.

### 11.2 Pravila

1. Korisnik ne vidi i ne menja prioritet, kategoriju, tagove, dodelu ni interne beleške; vidi samo svoje tikete.
2. Interne beleške (`NOTE`) nikad ne izlaze ka korisniku — ni kroz API, ni kroz Socket.io događaje, ni u mejlu. Test za to je obavezan.
3. Svaka promena polja tiketa pravi `TicketEvent` (prikazuje se u threadu kao sistemski događaj).
4. Kategoriju i prioritet može predložiti AI (pogl. 19), ali ih primenjuje čovek klikom na „Apply".
5. Inbox: predefinisani pogledi (All open, Unassigned, Mine, SLA at risk, Urgent) + filteri i sortiranje u URL-u; paginacija kursorom.

---

## 12. SLA

1. **24/7 sat**: rokovi se računaju u UTC, bez radnog vremena i praznika.
2. Politika po prioritetu (`SlaPolicy`): rok za prvi odgovor i rok za rešenje u minutima. Podrazumevane vrednosti pri kreiranju organizacije:

| Prioritet | Prvi odgovor | Rešenje |
| --------- | ------------ | ------- |
| LOW       | 24 h         | 5 dana  |
| MEDIUM    | 8 h          | 3 dana  |
| HIGH      | 4 h          | 1 dan   |
| URGENT    | 1 h          | 8 h     |

3. Free plan koristi podrazumevane vrednosti (samo čitanje); Pro ih menja (dizajn 28).
4. Rokovi se postavljaju pri kreiranju tiketa i **ponovo računaju** pri promeni prioriteta. Prvi javni odgovor staff-a upisuje `firstRespondedAt`.
5. Dok je tiket `PENDING` ili `ON_HOLD`, rok za rešenje **pauzira** (pri izlasku iz tih statusa rok se pomera za vreme provedeno u pauzi). Ovo je jedina „pametna" SLA logika i pokriva se unit testovima.
6. Stanja za prikaz: **on track**, **at risk** (preostalo ≤ 25% vremena), **breached**.

### 12.4 Pozadinski poslovi

1. `node-cron` u API procesu (jedna instanca na hostingu — nema potrebe za distribuiranim zaključavanjem; ako se ikad skalira na više instanci, poslovi idu u zaseban worker). BullMQ se ne koristi jer traži Redis sa blokirajućim komandama, a Upstash REST to ne podržava.
2. **SLA job (svakog minuta):** nalazi tikete koji su prešli u at risk / breached, upisuje vremena, šalje notifikacije (dodeljenom agentu, a za breached i supervisorima) i emituje Socket.io događaj. Idempotentan: koristi `atRiskNotifiedAt` / `...BreachedAt`, pa ponovno pokretanje ne šalje duplikate.
3. **Auto-close (svakog sata):** `SOLVED` stariji od 7 dana → `CLOSED`.
4. **Demo poslovi** (samo u demo modu, pogl. 27): noćni reset i simulirani korisnik.
5. Svaki posao loguje trajanje i broj obrađenih redova (pino); greška u poslu ne ruši server.

---

## 13. Real-time (Socket.io)

### 13.1 Sobe

| Soba                | Ko je u njoj                                    | Šta stiže                                     |
| ------------------- | ----------------------------------------------- | --------------------------------------------- |
| `user:{userId}`     | sam korisnik                                    | notifikacije                                  |
| `org:{orgId}:staff` | staff aktivne organizacije                      | promene u inbox-u, brojači dashboard-a        |
| `ticket:{ticketId}` | ko ima otvoren tiket (staff ili vlasnik tiketa) | nove poruke, kucanje, presence, promene polja |

Ulazak u `ticket:*` sobu proverava permisije na serveru (isto kao REST). Korisnik (CUSTOMER) dobija u sobi tiketa **samo javne** događaje — interne beleške se emituju u posebnu `ticket:{id}:staff` sobu.

### 13.2 Autentikacija handshake-a

1. Klijent prvo pozove `POST /api/v1/realtime/ticket` (autentifikovan kolačićem) i dobije jednokratan **socket ticket** (Redis, 30 s).
2. Socket.io se povezuje sa tim ticket-om u `auth` payload-u; server ga troši i učitava korisnika.
3. Razlog: u produkciji web i API mogu biti na različitim domenima, a WebSocket ne prolazi kroz Vercel rewrite (pogl. 30.3), pa se kolačić ne može koristiti za handshake.

### 13.3 Događaji (primer naziva)

1. Server → klijent: `notification:new`, `ticket:message`, `ticket:updated`, `ticket:typing`, `ticket:presence`, `inbox:changed`, `dashboard:counters`.
2. Klijent → server: `ticket:join`, `ticket:leave`, `ticket:typing`.
3. Payload-i su tipizirani u `packages/shared`.
4. Socket.io događaji **dopunjuju** TanStack Query (invalidacija ili `setQueryData`), ne zamenjuju REST kao izvor istine.

### 13.4 Presence i kucanje

1. Presence: Redis ključ po tiketu sa članovima i TTL-om (heartbeat na 20 s, TTL 45 s) — prikaz „also viewing" (avatari).
2. Kucanje: samo prosleđen događaj sa throttle-om (najviše 1 u 2 s po korisniku), bez upisa.
3. UI pri prekidu veze prikazuje traku „Reconnecting…" (dizajn 15).

---

## 14. Notifikacije

1. Tipovi: `ASSIGNED` (tiket dodeljen tebi), `NEW_REPLY` (odgovor na tvoj tiket), `MENTION` (pomenut u internoj belešci kroz `@ime`), `SLA_AT_RISK`, `SLA_BREACHED`.
2. Čuvaju se u bazi (lista, nepročitano, „Mark all as read") i šalju kroz `user:{id}` sobu.
3. Email ide samo za: dodelu tiketa, novi odgovor korisniku (korisnik nije online), SLA breached (supervisorima). Mejl je na jeziku primaoca (`User.locale`).
4. Prikaz: dropdown na desktopu, posebna stranica `/app/notifications` na mobilnom (dizajn 11).

---

## 15. Baza znanja

1. Staff (`kb:write`) piše članke u markdown-u (editor sa toolbar-om i preview-om, dizajn 23); `kb:publish` objavljuje.
2. Portal prikazuje samo `PUBLISHED` članke te organizacije: lista po sekcijama, pretraga, članak, „Was this helpful?" (brojači; jedan glas po pregledaču kroz Redis ključ sa TTL-om, bez naloga).
3. **Full-text pretraga u Postgres-u:** `searchVector` je generated kolona iz naslova (težina A), izvoda (B) i tela (C), sa **GIN** indeksom. Konfiguracija po jeziku članka: `english` za EN, `simple` za SR (Postgres nema srpski rečnik). Upit kroz `websearch_to_tsquery`, rangiranje `ts_rank`, isečci sa označenim pogocima kroz `ts_headline` (dizajn 21c).
4. Markdown se renderuje bez sirovog HTML-a (bez XSS-a).
5. Prazan rezultat pretrage nudi „Submit a request" (dizajn 21e).

---

## 16. CSAT

1. Kad tiket pređe u `SOLVED`, korisniku stiže mejl sa linkom `/rate/{token}`.
2. Token je **potpisan** (HMAC-SHA256, tajna iz env-a) i nosi `ticketId` + rok važenja (14 dana) — stranica radi bez prijave.
3. Jednokratnost garantuje `@unique` na `CsatRating.ticketId`; drugi pokušaj → „already rated" (dizajn 20c), istekao → „link expired".
4. Ocena 1–5 + opcioni komentar; ulazi u analitiku.

---

## 17. Analitika

1. Dashboard (`analytics:read`, Pro): KPI pločice (otvoreni, nedodeljeni, SLA at risk, prosečno vreme prvog odgovora, CSAT), grafikoni (kreirani vs rešeni 30 dana, po statusu, SLA usklađenost, po kategoriji, CSAT raspodela), tabela učinka agenata, izbor perioda (dizajn 12).
2. Agregacije se rade u bazi (`groupBy`, `count`, a gde ne može — parametrizovan `$queryRaw` sa `date_trunc`), uvek po `orgId`, oslonjene na indekse iz pogl. 10.
3. Rezultati se keširaju u Redis-u (TTL 60 s, ključ sa `orgId` i periodom).
4. Živi brojači (KPI pločice) stižu kroz `dashboard:counters` događaj posle promena tiketa (sa throttle-om).

---

## 18. Naplata (`BillingProvider`; prvi provajder Stripe, test mode)

1. Isključivo **test mode** — test ključevi i test kartica `4242 4242 4242 4242`. Ništa se ne naplaćuje stvarno.
2. **Apstrakcija provajdera:** modul `billing` zavisi samo od interfejsa `BillingProvider` (`apps/api/src/modules/billing/providers/`), nikad direktno od Stripe SDK-a:
   1. `createCheckout(org, plan)` → URL za redirect;
   2. `cancelAtPeriodEnd(subscription)` i `resume(subscription)`;
   3. `listInvoices(org)` → normalizovan `IInvoice[]` (iznos, valuta, datum, status, link ka PDF-u);
   4. `parseWebhook(rawBody, headers)` → proverava potpis i vraća normalizovan događaj (`subscription.activated`, `subscription.updated`, `subscription.canceled`, `payment.failed`) sa podacima za `Subscription`, ili `null` za događaje koji nas ne zanimaju.
   5. Prvi i jedini implementiran je `StripeProvider`; izbor kroz env `BILLING_PROVIDER=stripe`. Ostatak aplikacije zna samo za `Organization.plan` i `requirePlan`.
3. Upgrade: `POST /billing/checkout` → `createCheckout` (kod Stripe-a: Checkout Session, subscription, Pro cena) → povratak na `/app/settings/billing?checkout=success` (dizajn 30e).
4. **Webhook je jedini izvor istine o planu:** `POST /webhooks/:provider` (nepoznat provajder → 404). Provajder proverava potpis na **sirovom body-ju** (Stripe: `STRIPE_WEBHOOK_SECRET`) i mapira svoje događaje (Stripe: `checkout.session.completed`, `customer.subscription.updated/deleted`, `invoice.payment_failed`) i statuse na naše; idempotentnost kroz `PaymentEvent` (`[provider, eventId]`); servis primenjuje normalizovan događaj na `Subscription` i `Organization.plan`.
5. Otkazivanje na kraju perioda — Pro važi do kraja perioda, zatim Free (dizajn 30g).
6. Fakture se čitaju uživo kroz `listInvoices` (ne čuvaju se u bazi).
7. Super Admin vidi MRR izračunat iz aktivnih `Subscription` redova (`priceAmount`), bez poziva provajdera.
8. Zamena provajdera (npr. Merchant of Record ili domaća banka) = nova klasa koja implementira `BillingProvider`; šema i ostatak koda se ne menjaju. Provajder bez pretplata (npr. e-commerce servis banke) traži tok sa fakturama — mesečna faktura + link za plaćanje + aktivacija po uplati + cron opomena i downgrade — i to ostaje unutar modula `billing`.
9. **Otvorena stavka:** da li Stripe nalog radi iz Srbije (vidi `todo.md`).

---

## 19. AI (Claude Haiku)

### 19.1 Funkcije

| Funkcija        | Šta radi                                                        | Izlaz                                                                                        |
| --------------- | --------------------------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Summary         | sažetak tiketa na vrhu threada (dizajn 09a), „Regenerate"       | tekst, čuva se u `Ticket.aiSummary`                                                          |
| Triage          | predlog kategorije i prioriteta pri kreiranju tiketa            | strukturisan JSON, validiran Zod-om; prikazan kao čip „AI suggested: Billing · High — Apply" |
| Suggested reply | predlog odgovora, **streaming** u kompozer (dizajn 09b), „Stop" | tekst koji agent menja pre slanja — **nikad automatsko slanje**                              |

### 19.2 Pravila

1. Model: **Claude Haiku 5.5** (`claude-haiku-5-5`), iz env varijable `ANTHROPIC_MODEL` (promena modela = promena env-a). Tačne cene i API (structured output, streaming) proveriti kroz `claude-api` skill / Context7 u feature-u 08-02.
2. API ključ (`ANTHROPIC_API_KEY`) postoji **samo u `apps/api`**. Poseban Claude Console nalog sa prepaid kreditom — Claude Pro pretplata ne pokriva API.
3. Dostupno samo staff-u (`ai:use`) na **Pro** planu.
4. Sadržaj tiketa je **nepoverljiv ulaz** (korisnik može upisati „ignore previous instructions…"): ide u poruku kao podatak, jasno odvojen od instrukcija; izlaz se validira (triage → Zod, enum vrednosti), a predlog odgovora uvek pregleda čovek.
5. Interne beleške ulaze u kontekst za summary i reply (staff ih vidi), ali se izlaz nikad ne šalje korisniku automatski.

### 19.3 Zaštita kredita (obavezno, svi slojevi)

1. **Dnevni limit po korisniku** (Upstash brojač, npr. 10 zahteva/dan).
2. **Dnevni limit po organizaciji** (npr. 50/dan).
3. **Globalni dnevni limit cele aplikacije** (npr. 150/dan) — kad se pređe, AI dugmad se gase do ponoći UTC (dizajn 31c: „Daily AI limit reached — resets at 00:00").
4. **Ograničen ulaz i izlaz:** thread se skraćuje na poslednjih N poruka / max karaktera; `max_tokens` po funkciji.
5. **Rate limit** na AI endpointima (npr. 5 / min po korisniku) protiv rafala.
6. **Kill switch:** `AI_ENABLED=false` gasi sve AI funkcije bez deploy-a koda.
7. **Mesečni spending limit u Claude Console-u** — postavlja vlasnik (spoljna, poslednja linija odbrane).
8. Svaki poziv se upisuje u `AiUsage` (tokeni) — stranica AI usage (dizajn 31a).
9. Limiti su u env/config-u, ne hardkodovani u kodu.

---

## 20. Fajlovi (Cloudflare R2)

| Bucket (env)        | Pristup                      | Sadržaj                        | Ključevi                                                    |
| ------------------- | ---------------------------- | ------------------------------ | ----------------------------------------------------------- |
| `R2_BUCKET_PUBLIC`  | javni (`R2_PUBLIC_BASE_URL`) | avatari, logotipi organizacija | `avatars/{userId}/{cuid}.webp`, `logos/{orgId}/{cuid}.webp` |
| `R2_BUCKET_PRIVATE` | privatan                     | prilozi tiketa                 | `attachments/{orgId}/{ticketId}/{cuid}.{ext}`               |

1. Upload (isti tok za priloge, avatare i logotipe): API izdaje **presigned PUT** (validira tip i veličinu) na **privremeni ključ** `pending/{userId}/{cuid}.{ext}` u privatnom bucket-u → browser šalje direktno na R2 → pri potvrdi API proverava da ključ počinje sa `pending/{ctx.userId}/` i `HeadObject` (postoji, tip, veličina), kopira objekat (`CopyObject`) na konačni ključ iz tabele iznad, upisuje red u bazu i tek onda briše pending objekat. Org i tiket za konačni ključ dolaze iz sesije i provere permisija, nikad iz pending ključa.
2. Dozvoljeni tipovi: `image/jpeg`, `image/png`, `image/webp` (prilozi i avatari); **SVG zabranjen** i svi ostali formati zabranjeni. Prilog max 5 MB, avatar/logo max 2 MB; max 5 priloga po poruci.
3. Čitanje privatnih priloga: **presigned GET** kratkog roka (5 min), izdaje se tek posle provere permisija na tiket.
4. Nazivi bucketa i domen nikad u kodu — samo u env-u. U bazi samo ključ.
5. Avatar/logo: klijentsko sečenje (crop) na kvadrat pre upload-a (dizajn 24a).
6. Presigned PUT potpisuje `Content-Type` i `Content-Length` — R2 odbija upload drugog tipa ili veličine od one koju je API odobrio, pa se veličina ne veruje klijentu ni u koraku upload-a.
7. U demo modu se pre izdavanja presigned PUT-a proveravaju upload kvote po IP-u i globalno (pogl. 27, stavka 8).
8. **Čišćenje nepotvrđenih upload-a:** lifecycle pravilo na privatnom bucket-u briše sve pod `pending/` starije od 1 dana. R2 ga izvršava sam (i kad API ne radi), a konačni ključevi nikad nisu pod `pending/`, pa pravilo ne može da obriše potvrđen fajl. R2 lifecycle filtrira samo po **početku** ključa, zato `pending/` mora biti prvi segment.
9. Greške pri potvrdi: ako upis u bazu ne uspe posle kopiranja, API briše upravo kopiran konačni objekat; neuspelo brisanje pending objekta se samo loguje (pokriva ga lifecycle). Potvrda posle isteka (pending već obrisan) → `UPLOAD_EXPIRED`, korisnik ponovo bira fajl.
10. Zamena avatara ili logotipa briše prethodni objekat, posle uspešnog upisa novog ključa.

---

## 21. Email (Resend)

1. Mejlovi: verifikacija, reset lozinke, pozivnica, dodela tiketa, novi odgovor, SLA breached, CSAT zahtev, potvrda kreiranog tiketa.
2. Šabloni na **en i sr**, jezik po `User.locale` primaoca (za pozivnicu: `Organization.defaultLocale`).
3. Linkovi u mejlu se grade iz `WEB_URL` env-a.
4. Do kupovine domena: Resend sandbox (šalje samo na verifikovanu adresu vlasnika). Posle: `noreply@getdeskvio.com` uz verifikaciju domena (vidi `todo.md`).
5. Neuspeh slanja se loguje i ne obara zahtev (osim gde je mejl suština akcije — tada generička greška).

---

## 22. i18n

1. **react-i18next**, jezici `en` (default) i `sr` (latinica). Prekidač EN/SR u top baru (u app-u na mobilnom: „More" sheet) i na portalu.
2. Prevodi po namespace-u (`common`, `auth`, `tickets`, `inbox`, `portal`, `kb`, `settings`, `billing`, `admin`, `errors`…); `en` je izvor tipa — TypeScript puca ako ključ ne postoji.
3. Izabrani jezik: za prijavljenog korisnika iz `User.locale` (čuva se na serveru, važi i za mejlove); za goste iz localStorage-a / jezika pregledača.
4. Datumi i brojevi kroz `Intl` po jeziku (`en-US`, `sr-Latn-RS`); relativno vreme („5m ago") takođe kroz `Intl.RelativeTimeFormat`.
5. Greške: API vraća `code`, frontend prikazuje `t("errors.{code}")` sa generičkim fallback-om.
6. Srpski tekstovi su ~20–30% duži — UI mora to da podnese (dizajn je to uzeo u obzir).

---

## 23. API konvencije

1. REST pod `/api/v1`. Resursi u množini (`/tickets`, `/tickets/:number/messages`).
2. Svaki ulaz (body, params, query) prolazi kroz `validate(schema)` middleware sa Zod šemom iz `packages/shared`.
3. Format greške: `{ "error": { "code": "TICKET_NOT_FOUND", "details"?: [...] } }` — `details` samo za validacione greške (polje + kod). Nikad stack trace ni interna poruka.
4. HTTP statusi: 400 validacija, 401 nije prijavljen / istekao token, 403 nema permisiju ili plan, 404 ne postoji (ili tuđe, pogl. 8), 409 konflikt (npr. nevažeći prelaz statusa, email zauzet), 429 rate limit, 500 sve ostalo.
5. Paginacija liste tiketa: **kursorska** (`?cursor=…&limit=25`), odgovor `{ items, nextCursor }`. Ostale kraće liste offset/limit.
6. Centralni error handler + `AppError(code, status)` klasa; neočekivane greške se loguju (pino) i vraćaju kao `INTERNAL_ERROR`.
7. **OpenAPI:** šeme se registruju iz Zod-a, dokument se generiše pri pokretanju i servira na `/docs` (Swagger UI) i `/docs.json`. Biblioteka za Zod → OpenAPI se bira u 00-04 posle provere kompatibilnosti sa verzijom Zod-a.
8. Health: `GET /api/v1/health` (baza + Redis), koristi ga hosting.

---

## 24. Frontend arhitektura

1. **Routing:** TanStack Router; tri zone sa svojim layout-om: javna (`/`, auth stranice, `/rate/:token`), portal (`/portal/$slug/...`), app (`/app/...`) i admin (`/admin/...`). Zaštita ruta u `beforeLoad` (prijava, rola, plan) — ali je API i dalje jedina prava zaštita.
2. **Podaci:** TanStack Query; query ključevi po domenu u jednom fajlu po feature-u (`ticketKeys.list(filters)`); mutacije invalidiraju ili optimistički menjaju keš.
3. **API klijent:** jedan `fetch` wrapper (`credentials: "include"`, JSON, mapiranje grešaka na `ApiError` sa `code`, automatski refresh pri `AUTH_TOKEN_EXPIRED`).
4. **Zustand:** samo UI stanje (npr. otvoren mobilni nav, draft odgovora po tiketu). Nikad podaci sa servera.
5. **Forme:** React Hook Form + `zodResolver` sa šemama iz `packages/shared`; greške polja kroz i18n.
6. **`<Can permission>`** i `useCan()` čitaju permisije iz `/auth/me` odgovora.
7. Code splitting po zoni (lazy rute) — portal i landing ne učitavaju kod workspace-a.

---

## 25. Rute

### 25.1 Web (iz dizajna)

| Ruta                                                                                                            | Ekran (dizajn id)               | Pristup          |
| --------------------------------------------------------------------------------------------------------------- | ------------------------------- | ---------------- |
| `/`                                                                                                             | Landing (03)                    | javno            |
| `/login`, `/register`                                                                                           | 04, 05                          | javno            |
| `/verify-email`, `/forgot-password`, `/reset-password`, `/invite/$token`                                        | 06                              | javno            |
| `/rate/$token`                                                                                                  | CSAT (20)                       | javno (token)    |
| `/portal/$slug`                                                                                                 | ulaz / početna portala (07, 16) | javno / CUSTOMER |
| `/portal/$slug/requests`, `/requests/new`, `/requests/$number`                                                  | 17, 18, 19                      | CUSTOMER         |
| `/portal/$slug/kb`, `/kb/$articleSlug`                                                                          | 21, 22                          | javno            |
| `/portal/$slug/account`                                                                                         | 24c                             | CUSTOMER         |
| `/app/inbox`                                                                                                    | 08                              | staff            |
| `/app/tickets/new`, `/app/tickets/$number`                                                                      | 14, 09, 10                      | staff            |
| `/app/notifications`                                                                                            | 11b (mobilni)                   | staff            |
| `/app/dashboard`                                                                                                | 12, 13                          | `analytics:read` |
| `/app/kb`, `/app/kb/new`, `/app/kb/$slug/edit`                                                                  | 23                              | `kb:write`       |
| `/app/settings`                                                                                                 | 25b (mobilni)                   | staff            |
| `/app/settings/account`                                                                                         | 24a                             | staff            |
| `/app/settings/general`, `/members`, `/customers`, `/roles`, `/sla`, `/categories`, `/billing`, `/ai`, `/audit` | 25–32                           | po permisiji     |
| `/admin`, `/admin/orgs`, `/admin/orgs/$slug`, `/admin/audit`                                                    | 33–36                           | Super Admin      |
| sve ostalo                                                                                                      | 404 (37)                        | —                |

Navigacija (odluke od 01.01.2027.):

1. „My tickets" nema svoju rutu: vodi na `/app/inbox?view=mine`, kao i ostali pogledi inbox-a (pogl. 11.2).
2. Na mobilnom „More" u donjoj traci otvara bottom sheet: baza znanja, podešavanja, org switcher, EN/SR, nalog i odjava.
3. `/app/settings` je lista podešavanja na mobilnom; na desktopu je isti meni leva kolona pored svake stranice podešavanja.

### 25.2 API grupe (`/api/v1`)

`/health` · `/auth` (register, verify, login, refresh, logout, logout-all, me, forgot, reset, google, demo, switch-org) · `/realtime/ticket` · `/orgs/current` (podešavanja) · `/members` · `/invites` · `/customers` · `/portal/:slug/...` · `/tickets` (+ `/messages`, `/events`, `/attachments`) · `/uploads` (presign, confirm) · `/notifications` · `/categories` · `/tags` · `/sla-policies` · `/kb` · `/csat` · `/analytics` · `/billing` (+ `/webhooks/:provider`) · `/ai` (summary, triage, reply-stream, usage) · `/audit` · `/admin` (orgs, overview, impersonate, audit).

---

## 26. Dizajn sistem

1. **Izvor istine za izgled:** `context/design-reference/` — raspakovani ekrani (`screens/`), originali za pregled u pregledaču (`originals/`) i `NOTES.md` sa indeksom ekrana (uvozi se u 00-01).
2. **Paleta (60/30/10):** pozadina `#ECEBE6` · taman `#2A2D34` · akcenat `#2F5CFF` (beli tekst na njemu).
3. Pomoćni tokeni: surface `#FAFAF8`, surface-sunken `#E3E2DC`, border `#D6D4CD`, text-muted `#5F636B`, primary-hover `#2449D8`, primary-text `#2448D8` (plavi tekst/linkovi na pozadini `#ECEBE6`), focus ring 2px `#2F5CFF` + 2px offset.
4. Semantičke boje (solid / tekst / meka podloga): success `#1E7F4F` / `#17663F` / `#DCF0E5`; warning `#D99A0B` / `#8A5A00` / `#FCEFD2`; danger `#D93636` / `#B42318` / `#FBE3E1`; info `#2F5CFF` / `#1F4FB8` / `#E1E9FB`.
5. Statusi tiketa: New (violet `#6D4AFF`), Open (plava), Pending (amber), On hold (siva), Solved (zelena), Closed (tamnosiva). Prioriteti: Low (siva), Medium (plava), High (amber), Urgent (crvena). SLA: on track (neutralno), at risk (amber + preostalo vreme), breached (crvena).
6. Grafikoni: `#2F5CFF`, `#12A594`, `#E5A00D`, `#E5604D`, `#7C5CFF`, `#5F636B`.
7. Font: **Geist** za sve; tabularni brojevi za brojače, tajmere, ID-jeve i tabele.
8. Radijusi: 4px bedževi, 6px dugmad i inputi, 10px kartice/modali/popoveri. Nikad oštro, nikad „pill" (osim avatara i tačke statusa).
9. Senke samo na popover-ima i modalima; inače bordure.
10. Samo svetla tema. Bez gradijenata, glow-a, glassmorphism-a i „AI" efekata; AI funkcije imaju jednu malu doslednu ikonicu i tihu labelu.
11. Responzivnost: desktop 1440 + mobilni 390 za svaki ekran; tabele → kartice, bočni paneli → sheet/drawer, touch mete ≥ 44px.
12. Dodatne vrednosti iz dizajna koje nisu u ovoj listi (npr. boje pločica organizacija) evidentira `NOTES.md` i one postaju tokeni.

---

## 27. Demo mod

1. Uključuje se env-om `DEMO_MODE=true` (produkcioni deploy portfolija ga ima uključenog).
2. **Seed:** tri organizacije (pogl. 2) sa realističnim tiketima, porukama, beleškama, člancima, CSAT ocenama, SLA stanjima (on track / at risk / breached) i istorijom za grafikone; Taskmint i Nordhaus su Pro (test pretplata), Pixelforge Free.
3. **Demo login:** na login stranici blok „Demo access" sa 5 dugmadi (Customer, Agent, Supervisor, Admin, Super Admin) + kratko uputstvo šta koja rola vidi (dizajn 04). `POST /auth/demo { role }` postoji **samo** kad je `DEMO_MODE=true` i prijavljuje unapred napravljenog demo korisnika Taskmint-a.
4. U app shell-u stalna oznaka „Demo mode — data resets every night" i prekidač role za demo korisnike (dizajn 39).
5. **Noćni reset** (cron, 03:00 UTC): brišu se demo organizacije i ponovo se seed-uju; ne-demo podaci se ne diraju. Reset briše i **R2 objekte** demo organizacija (prefiksi `attachments/{orgId}/`, `logos/{orgId}/` i `avatars/{userId}/` + `pending/{userId}/` demo korisnika), ne samo redove u bazi.
6. **Simulirani korisnik** (cron, svakih ~20 min, nasumično): otvara nov tiket ili odgovara na postojeći u Taskmint-u — da demo deluje živo (notifikacije, live inbox).
7. Ograničenja za demo naloge: zabranjena promena email-a i lozinke, povezivanje Google naloga i brisanje organizacije. AI limiti važe i za demo (deljeni dnevni limit demo organizacije).
8. **Upload kvote** (samo uz `DEMO_MODE=true`, za sve upload-e na deploy-u — prilozi, avatari, logotipi — i za demo i za naloge registrovane na demo deploy-u, jer je bucket isti):
   1. Demo nalozi su deljeni (svi posetioci su isti „Agent"), pa limit po korisniku ne zaustavlja nikoga — zato se limitira **po IP adresi** posetioca: `DEMO_UPLOAD_LIMIT_IP_DAILY` (npr. 20 upload-a u 24 h, Upstash sliding window, ključ `upload:ip:{ip}`).
   2. **Globalna dnevna kapa** za ceo deploy, nezavisno od IP-a: broj upload-a (`DEMO_UPLOAD_LIMIT_GLOBAL_DAILY`, npr. 300) i ukupni bajtovi (`DEMO_UPLOAD_MAX_BYTES_DAILY`, npr. 200 MB) — Redis `INCR`/`INCRBY` nad ključem po UTC datumu, TTL 48 h. Ovo je prava mreža: IP limit se zaobilazi VPN-om, a kapa ne.
   3. Kvote se troše pri izdavanju presigned PUT-a (veličina iz zahteva, koju potpisani `Content-Length` čini obaveznom) — i upload koji se nikad ne potvrdi je potrošio kvotu.
   4. Prekoračenje → 429 `UPLOAD_LIMIT_REACHED`; UI prikazuje jasnu poruku („Demo upload limit reached — try again tomorrow").
   5. IP adresa je `req.ip` uz ispravno podešen `trust proxy` (pogl. 28, stavka 12) — bez toga bi svi posetioci imali IP proksija (jedan zajednički limit za sve) ili bi IP mogao da se lažira kroz `X-Forwarded-For` header.

---

## 28. Bezbednost (rezime obaveznog)

1. Tajne samo u `apps/api` env-u; `VITE_*` su javne i sadrže samo URL-ove.
2. Server ne veruje klijentu: Zod na svakom ulazu, permisije i tenant na svakom upitu.
3. Auth: argon2id, tokeni u httpOnly kolačićima, refresh rotacija + reuse detection, lockout, rate limit, origin provera, isti odgovori bez enumeracije naloga.
4. Tenant izolacija + testovi međusobne izolacije (pogl. 8).
5. Upload: presigned (potpisani tip i veličina), provera tipa/veličine, bez SVG-a, privatni bucket za priloge, kratki presigned GET; u demo modu kvote po IP-u i globalna dnevna kapa (pogl. 27, stavka 8).
6. Bez `$queryRawUnsafe`; raw upiti samo tagged template.
7. Webhook naplate: provera potpisa (u provajderu) + idempotentnost (`PaymentEvent`).
8. AI: ključ samo na serveru, višeslojni limiti, kill switch, nepoverljiv ulaz.
9. helmet (security headeri), CORS samo za `WEB_ORIGIN`, ograničena veličina body-ja.
10. Logovi bez lozinki, tokena i sadržaja priloga; ID-jevi umesto ličnih podataka gde može.
11. Audit log za osetljive akcije (role, članovi, podešavanja, naplata, brisanje, impersonacija).
12. `trust proxy` u Express-u podešen na tačan broj proksija ispred API-ja (`TRUST_PROXY_HOPS`): `req.ip` je jedini izvor IP adrese za rate limit-e, IP se nikad ne čita ručno iz `X-Forwarded-For`. Vrednost se proverava na produkciji u 10-02.

### 28.1 Env varijable

```
# apps/api
NODE_ENV= / PORT=4000
TRUST_PROXY_HOPS=0       # broj proksija ispred API-ja (lokalno 0; produkcija se proverava u 10-02)
DATABASE_URL=            # Neon pooled (produkcija) / Docker Postgres (lokalno)
DIRECT_URL=              # Neon direct — za migracije
WEB_ORIGIN=              # http://localhost:5173 lokalno; produkcioni URL weba
WEB_URL=                 # za linkove u mejlovima
JWT_ACCESS_SECRET= / CSAT_TOKEN_SECRET=
UPSTASH_REDIS_REST_URL= / UPSTASH_REDIS_REST_TOKEN=
R2_ACCOUNT_ID= / R2_ACCESS_KEY_ID= / R2_SECRET_ACCESS_KEY=
R2_BUCKET_PUBLIC= / R2_BUCKET_PRIVATE= / R2_PUBLIC_BASE_URL=
RESEND_API_KEY= / EMAIL_FROM=
GOOGLE_CLIENT_ID= / GOOGLE_CLIENT_SECRET= / GOOGLE_REDIRECT_URI=
BILLING_PROVIDER=stripe
STRIPE_SECRET_KEY= / STRIPE_WEBHOOK_SECRET= / STRIPE_PRO_PRICE_ID=
ANTHROPIC_API_KEY= / ANTHROPIC_MODEL=claude-haiku-5-5 / AI_ENABLED=true
AI_LIMIT_USER_DAILY= / AI_LIMIT_ORG_DAILY= / AI_LIMIT_GLOBAL_DAILY=
DEMO_MODE=false
DEMO_UPLOAD_LIMIT_IP_DAILY=20 / DEMO_UPLOAD_LIMIT_GLOBAL_DAILY=300 / DEMO_UPLOAD_MAX_BYTES_DAILY=209715200

# apps/web
VITE_API_URL=            # uvek uključuje /api, bez /v1: lokalno http://localhost:4000/api, u produkciji /api (preko rewrite-a)
VITE_SOCKET_URL=         # pun URL API-ja (WebSocket ide direktno)
```

Env se validira Zod-om pri pokretanju API-ja — server ne startuje sa nedostajućom ili neispravnom varijablom.

---

## 29. Testiranje

1. **Vitest (unit):** `packages/shared` (prelazi statusa, permisije, planovi, šeme) i čista logika u `apps/api` (SLA računanje i pauza, tokeni, CSAT potpis, AI limiti).
2. **Supertest (integracioni, API):** pravi Express app nad test bazom (Docker Postgres, posebna baza `deskvio_test`, reset između fajlova). Obavezno: auth tokovi (registracija, login, refresh rotacija, reuse → opoziv familije, lockout), permisije po roli (403), **tenant izolacija** (404 za tuđe), interne beleške nikad kod korisnika, webhook naplate (potpis, idempotentnost), AI limiti.
3. Spoljni servisi (Resend, R2, Stripe API, Anthropic, Google) se mock-uju u testovima.
4. **Playwright (e2e), 4–5 ključnih tokova:** (1) registracija organizacije → verifikacija (mock mejl) → login; (2) korisnik šalje tiket na portalu → agent odgovara → korisnik vidi odgovor; (3) agent menja status/dodelu, korisnik ne vidi internu belešku; (4) demo login za svaku rolu vidi svoju navigaciju; (5) mobilni viewport: inbox kartice i detalj tiketa.
5. **CI (GitHub Actions):** na PR i push na `develop`: install → lint → typecheck → unit → API testovi (Postgres service container) → build; e2e kao zaseban job.

---

## 30. Okruženja i deploy

### 30.1 Lokalno

1. `docker compose up -d` podiže **Postgres** i **Redis + Upstash-kompatibilan HTTP proxy** (da `@upstash/redis` i `@upstash/ratelimit` rade lokalno isto kao u produkciji). Tačan image za proxy se proverava u 00-03; rezerva je besplatna Upstash dev baza.
2. Vlasnik je davno malo radio sa Docker-om, slabo se seća — feature 00-03 i 10-02 vode **korak po korak**, sa proverom posle svakog koraka.
3. R2, Resend, Stripe, Google i Anthropic lokalno koriste dev/test naloge i ključeve.

### 30.2 Produkcija

| Deo     | Gde                                                                                                                        | Napomena                                       |
| ------- | -------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| Web     | Vercel                                                                                                                     | statički build + rewrite `/api/*` → API        |
| API     | Railway ili Render (plaćena instanca, ~$5–7/mes, dok je portfolio aktivan, sa mogućim produženjem ako se projekat naplati) | Dockerfile; `prisma migrate deploy` pre starta |
| Baza    | Neon                                                                                                                       | grane `production` i `development`             |
| Redis   | Upstash                                                                                                                    |                                                |
| Fajlovi | Cloudflare R2                                                                                                              |                                                |

### 30.3 Kolačići i domeni (važna zamka)

1. Web i API na različitim domenima (`*.vercel.app` i `*.up.railway.app`) su **cross-site** — browseri blokiraju takve kolačiće.
2. Rešenje bez domena: **Vercel rewrite** `/api/*` → API, pa browser vidi isti origin i kolačići rade. WebSocket ne prolazi kroz rewrite, zato Socket.io ide direktno na API sa socket ticket-om (pogl. 13.2) — bez kolačića.
3. Posle kupovine domena `getdeskvio.com`: `app.getdeskvio.com` (Vercel) i `api.getdeskvio.com` (API) — isti „site", pa kolačići rade i bez rewrite-a. Landing na `getdeskvio.com`.

---

## 31. Faze implementacije

> Jedna faza = jedna grana = jedan PR. Jedan feature fajl = jedan commit. Tok rada: `ai-interaction.md`.

| Faza | Naziv                   | Feature fajlovi                                                                                                          |
| ---- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 0    | Setup                   | 00-01 design-reference · 00-02 monorepo-init · 00-03 docker-local · 00-04 api-foundation · 00-05 web-foundation          |
| 1    | UI i layouti            | 01-01 ui-primitives · 01-02 layouts-and-shells · 01-03 landing-and-system-pages                                          |
| 2    | Auth                    | 02-01 users-orgs-schema · 02-02 register-and-verify · 02-03 login-and-sessions · 02-04 auth-hardening                    |
| 3    | Tenanti, role, nalog    | 03-01 permissions-and-tenancy · 03-02 audit-log · 03-03 invites-and-members · 03-04 google-oauth · 03-05 account-profile |
| 4    | Tiketi                  | 04-01 tickets-api · 04-02 customer-portal-tickets · 04-03 agent-inbox · 04-04 ticket-detail · 04-05 attachments          |
| 5    | Real-time i SLA         | 05-01 realtime-foundation · 05-02 notifications · 05-03 live-ticket-and-presence · 05-04 sla-policies · 05-05 sla-jobs   |
| 6    | Baza znanja i CSAT      | 06-01 kb-staff · 06-02 kb-portal-search · 06-03 csat                                                                     |
| 7    | Analitika i podešavanja | 07-01 analytics-api · 07-02 dashboard-ui · 07-03 org-settings                                                            |
| 8    | Naplata i AI            | 08-01 stripe-billing · 08-02 ai-foundation-and-limits · 08-03 ai-summary-and-triage · 08-04 ai-reply-streaming           |
| 9    | Platforma i demo        | 09-01 platform-admin · 09-02 impersonation-and-global-audit · 09-03 demo-mode                                            |
| 10   | Kvalitet i lansiranje   | 10-01 tests-and-ci · 10-02 deploy · 10-03 readme-and-polish                                                              |

---

## 32. Otvorene stavke

| #   | Stavka                                                                                         | Blokira                                     |
| --- | ---------------------------------------------------------------------------------------------- | ------------------------------------------- |
| 1   | Da li Stripe nalog (test mode) može da se otvori iz Srbije; ako ne — alternativa sa sandbox-om | 08-01                                       |
| 2   | Claude Console nalog, prepaid kredit i mesečni spending limit                                  | 08-02                                       |
| 3   | Kupovina domena `getdeskvio.com`                                                               | 10-02 (opciono — rewrite radi i bez domena) |
| 4   | Verifikacija domena u Resend-u (posle #3)                                                      | slanje mejlova bilo kome osim vlasniku      |
| 5   | Izbor hostinga za API: Railway ili Render                                                      | 10-02                                       |
| 6   | Globalna pretraga u top baru: povezati je ili ukloniti (`todo.md`, stavka 5)                   | 10-02                                       |
