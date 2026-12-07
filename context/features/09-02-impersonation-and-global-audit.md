# Impersonacija i globalni audit log

## Pregled

Faza 9, fajl 2/3 — grana `phase/09-platform-and-demo`. Super Admin ulazi u org kao njen admin radi podrške, uz potpun trag u audit logu.

## Zahtevi

1. `POST /admin/orgs/:slug/impersonate { userId }` (`platform:impersonate`): samo admin te org; nova kratka sesija (30 min, bez refresh-a) sa `imp` claim-om (overview pogl. 9.8); audit `IMPERSONATION_STARTED` (platformski i u org).
2. `ctx.impersonatorId` se upisuje u svaki audit zapis tokom impersonacije (03-02 to već podržava).
3. Zabranjene akcije tokom impersonacije (9.8) → 403 `IMPERSONATION_FORBIDDEN`.
4. `POST /admin/impersonation/exit`: kraj impersonacije, povratak na super admin sesiju + audit `IMPERSONATION_ENDED`.
5. `GET /admin/audit`: svi audit zapisi (platformski i iz svih org), filteri (org, akcija, korisnik, period), kursor.
6. UI: traka „You are viewing Taskmint as Jelena (Admin) — Exit" preko cele aplikacije, ne može se sakriti (35a/b); `/admin/audit` (36a/b).

## Testiranje

1. Supertest: impersonacija ne-admina → odbijeno; tokom impersonacije promena lozinke i naplata → 403; audit zapisi nose `impersonatorId`; posle 30 min sesija ističe.
2. Ručno: ceo tok sa trakom na desktopu i mobilnom.

## Šta naučiti

1. Impersonacija kao poseban tip sesije (ne „login kao korisnik" sa njegovom lozinkom) i zašto mora biti ograničena i vidljiva.

## Reference

1. Dizajn: 35a/b, 36a/b
2. @context/project-overview.md (pogl. 9.8)
