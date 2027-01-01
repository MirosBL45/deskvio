# Permisije i tenant izolacija

## Pregled

Faza 3, fajl 1/5 — grana `phase/03-tenancy-and-roles` (pravi se u ovom feature-u). RBAC kao podaci, middleware za permisije i plan, tenant `ctx` i UI koji poštuje permisije.

## Zahtevi

1. `packages/shared/src/permissions.ts` (lista naziva postoji od 01-02): mapa rola → permisije tačno po overview pogl. 7.2; `platform:*` za Super Admina; helper `can(role, permission)`.
2. `packages/shared/src/plans.ts`: Free/Pro funkcije i limiti (7.3) + helper `planAllows(plan, feature)`.
3. API:
   1. `ctx` posle `authenticate`: `userId`, `orgId`, `role`, `permissions`, `plan`, `isSuperAdmin`, `impersonatorId?` — članstvo se proverava u bazi (blokiran član ili uklonjen iz org → 403 bez obzira na token);
   2. `requirePermission(...perms)` → 403 `FORBIDDEN`;
   3. `requirePlan(feature)` → 403 `PLAN_REQUIRED` (sa nazivom funkcije u `details`);
   4. `requireSuperAdmin()`;
   5. portal kontekst: `resolvePortalOrg(slug)` + provera CUSTOMER članstva za zaštićene portal rute.
4. Pravila tenant upita (overview pogl. 8) zapisati kao kratak README u `apps/api/src/modules/` i primeniti u svakom budućem servisu.
5. `GET /auth/me` sada vraća permisije i plan aktivne organizacije.
6. Frontend: `<Can permission>` i `useCan()`; `beforeLoad` zaštita ruta po permisiji i planu → 403 stranica (dizajn 37c). Navigacija iz 01-02 se filtrira po permisiji na svim mestima:
   1. sidebar, mobilni „More" sheet i meni podešavanja (25a/25b);
   2. donja traka: treća stavka je Dashboard uz `analytics:read`, a inače baza znanja („Articles" u dizajnu);
   3. „Settings" u sidebar-u vodi na `/app/settings/general` uz `settings:manage`, a inače na `/app/settings/account`.
7. Org switcher u sidebar-u i u mobilnom „More" sheet-u radi (02-03 `switch-org`), osvežava keš (`queryClient` reset po org); demo organizacije iz 01-02 zamenjuju članstva iz `/auth/me`.

## Testiranje

1. Unit: matrica permisija (svaka rola × ključne permisije), `planAllows`.
2. Supertest: test ruta zaštićena permisijom → AGENT 403, ADMIN 200; blokirano članstvo → 403 i sa važećim tokenom.
3. UI: login kao svaka rola (ručno napravljeni nalozi ili seed) → navigacija prikazuje samo dozvoljeno; direktan URL zabranjene stranice → 403.

## Šta naučiti

1. RBAC sa permisijama (ne poređenje rola u kodu) — zašto je lakše za promenu.
2. Zašto se članstvo proverava u bazi pri svakom zahtevu iako token postoji (opoziv prava bez čekanja isteka tokena).

## Reference

1. Dizajn: 27a/b (matrica — samo kao vizuelna referenca), 37c/d
2. @context/project-overview.md (pogl. 7, 8)
