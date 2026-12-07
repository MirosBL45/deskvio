**IMPORTANT:** Do not add Claude or Codex or any AI to any commit messages

# Deskvio — uputstvo za AI asistenta

Deskvio je multi-tenant helpdesk SaaS (monorepo: `apps/web`, `apps/api`, `packages/shared`). Pre bilo kakvog rada pročitaj context fajlove ispod.

## Context Files

Read the following to get the full context of the project:

- @context/project-overview.md
- @context/coding-standards.md
- @context/ai-interaction.md
- @context/current-feature.md
- @context/todo.md — deferred tasks: remind the owner when a trigger is met, never start one without explicit approval

`context/backend-sveska.md` se ne učitava automatski — u nju se samo DOPISUJE na kraju svakog feature-a (vidi `ai-interaction.md`).

## Commands

Komande postaju važeće kad ih feature 00-02 napravi; do tada ne postoje.

- **Dev (web + api)**: `npm run dev` (web: http://localhost:5173, api: http://localhost:4000, Swagger: http://localhost:4000/docs)
- **Build**: `npm run build`
- **Lint**: `npm run lint`
- **Typecheck**: `npm run typecheck`
- **Tests**: `npm run test`
- **Lokalna baza i Redis**: `docker compose up -d` / `docker compose down`
- **Migracije**: `npm run db:migrate` (dev) · `npm run db:status`
- **Seed (demo podaci)**: `npm run db:seed`

## Pravila implementacije

1. Radi JEDAN feature fajl po sesiji; ne gradi ništa što nije traženo u tom fajlu.
2. Izvor istine za IZGLED: `context/design-reference/` (raspakovani ekrani + `NOTES.md`). Izvor istine za funkcionalnost, arhitekturu i bezbednost: `context/project-overview.md` + feature fajl.
3. Element postoji u dizajnu, a feature ga ne opisuje → ne implementirati, pitati.
4. Nedoumica ili sukob smernica → PRVO PITATI, uz kratko objašnjenje problema.
5. Pre pisanja koda koji koristi biblioteku (Express, Prisma, TanStack, Socket.io, Stripe, Anthropic SDK, Zod…) proveri aktuelnu dokumentaciju kroz Context7. Verzije i API-ji iz trening podataka mogu biti zastareli.
6. Svaki upit ka bazi nad tenant podacima je ograničen na organizaciju (`orgId`) — bez izuzetka (overview pogl. 8).
7. Tajne isključivo u `apps/api`; u `apps/web` ništa osetljivo (`VITE_*` varijable su javne).
8. Sav vidljivi tekst u UI-ju kroz i18n (en + sr); API vraća kodove grešaka, ne tekst za korisnika.
9. Boje, radijusi i font isključivo kroz tokene dizajn sistema; bez dark mode-a.
10. Sve mora raditi na desktopu i mobilnom (390px) — responzivnost se proverava u svakom UI feature-u.
11. Ne diraj postojeće komentare u kodu.
12. Posle svakog feature-a moraju proći: build, lint, typecheck i testovi.

**IMPORTANT:** Do not add Claude or Codex or any AI to any commit messages
**INFO:** If there is changed name of some files, I done it, and that also goes to GitHub
