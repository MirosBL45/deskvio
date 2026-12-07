# Audit log organizacije

## Pregled

Faza 3, fajl 2/5 — grana `phase/03-tenancy-and-roles`. Servis za beleženje osetljivih akcija i stranica audit loga za admina. Servis se uvodi rano da ga svi kasniji moduli koriste.

## Zahtevi

1. Model `AuditLog` (overview pogl. 10) + migracija.
2. `audit.log(ctx, { action, targetType, targetId, metadata })` — upisuje `orgId`, `actorId`, `impersonatorId`, IP; akcije kao konstante u `shared` (npr. `MEMBER_ROLE_CHANGED`, `MEMBER_REMOVED`, `INVITE_SENT`, `SETTINGS_UPDATED`, `TICKET_DELETED`, `BILLING_PLAN_CHANGED`, `SLA_POLICY_UPDATED`, `ARTICLE_DELETED`, `IMPERSONATION_STARTED`).
3. `metadata` bez tajni i bez ličnih podataka koji nisu nužni (npr. stara/nova rola — da; lozinke/tokeni — nikad).
4. `GET /audit` (`audit:read`): kursorska paginacija, filteri po korisniku, akciji i periodu.
5. UI `/app/settings/audit` (dizajn 32a/b): tabela na desktopu, kartice na mobilnom, filteri u URL-u, čitljiv opis akcije kroz i18n.
6. Upisi su samo za dodavanje — nema endpointa za izmenu ni brisanje.

## Testiranje

1. Unit: audit servis upisuje `impersonatorId` kad postoji u `ctx`.
2. Supertest: AGENT → 403; admin org A ne vidi zapise org B; filteri i paginacija rade.
3. UI: desktop i mobilni, EN/SR.

## Šta naučiti

1. Append-only zapis i zašto audit log nema update/delete.

## Reference

1. Dizajn: 32a, 32b
2. @context/project-overview.md (pogl. 10, 28)
