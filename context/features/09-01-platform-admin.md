# Super Admin: pregled platforme

## Pregled

Faza 9, fajl 1/3 — grana `phase/09-platform-and-demo` (pravi se u ovom feature-u). Platformski deo za vlasnika Deskvio-a.

## Zahtevi

1. Svi endpointi pod `/admin` iza `requireSuperAdmin()`; Super Admin nije član org i ne vidi tenant podatke kroz obične rute.
2. `GET /admin/overview`: broj org, aktivnih korisnika (prijava u 30 dana), MRR iz aktivnih `Subscription` (`priceAmount`, bez poziva provajdera), Pro/Free odnos, tiketi danas; `GET /admin/revenue` (MRR po mesecu).
3. `GET /admin/orgs` (pretraga, plan, članovi, tiketi, kreirana, status), `GET /admin/orgs/:slug` (detalji, admini, potrošnja AI-ja, poslednja aktivnost) — samo agregati i metapodaci, **ne** sadržaj tiketa.
4. Redis keš za overview (TTL 5 min).
5. UI (AdminShell iz 01-02): `/admin` (33a/b), `/admin/orgs` (34a/b), `/admin/orgs/$slug` (34c/d); dugme „Impersonate admin" je tu, a funkcija stiže u 09-02.

## Testiranje

1. Supertest: običan ADMIN → 403 na svim `/admin` rutama; brojevi se poklapaju sa seed podacima.
2. Desktop i mobilni; EN/SR.

## Šta naučiti

1. Platformski vs tenant nivo pristupa i zašto super admin ne „vidi sve" automatski.

## Reference

1. Dizajn: 33a/b, 34a–34d
2. @context/project-overview.md (pogl. 7.1, 18.6)
