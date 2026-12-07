# Demo mod

## Pregled

Faza 9, fajl 3/3 — grana `phase/09-platform-and-demo`. Sve što regruteru omogućava da za minut isproba aplikaciju kao bilo koja rola. Poslednji fajl faze.

## Zahtevi

1. **Seed** (overview pogl. 27.2): tri org (Taskmint Pro, Nordhaus Living Pro, Pixelforge Games Free) sa logotipima, članovima svih rola (demo korisnici sa `isDemo`), realističnim tiketima na engleskom (različiti tipovi po delatnosti), porukama, beleškama, prilozima (nekoliko slika u R2), SLA stanjima (on track / at risk / breached), CSAT ocenama, KB člancima (EN i SR), test pretplatama i 90 dana istorije za grafikone. Deterministički (isti rezultat svaki put), brz.
2. `POST /auth/demo { role }` samo uz `DEMO_MODE=true` (inače 404): prijava odgovarajućeg demo korisnika Taskmint-a (Super Admin demo nalog posebno); rate limit.
3. Ograničenja demo naloga (27.7) → `DEMO_RESTRICTED`.
4. Cron (samo u demo modu): noćni reset u 03:00 UTC (briše i ponovo seed-uje samo demo org i demo korisnike; ne-demo podaci netaknuti; briše i R2 objekte demo org i demo korisnika po prefiksima iz overview 27.5, uključujući nepotvrđene upload-e) i simulirani korisnik (~20 min: nov tiket ili odgovor u Taskmint-u, nasumično iz pripremljenih šablona).
5. UI: „Demo access" blok na login stranici sa 5 dugmadi i kratkim uputstvom po roli (04a/b); oznaka „Demo mode — data resets every night" i prekidač role u app shell-u (39a/b).
6. AI za demo: deljeni dnevni limit demo org (19.3) — kad se potroši, jasna poruka.
7. **Upload kvote** (overview 27.8) na `POST /uploads/presign`, samo uz `DEMO_MODE=true`: limit po IP-u (`DEMO_UPLOAD_LIMIT_IP_DAILY`) i globalna dnevna kapa broja upload-a i bajtova (`DEMO_UPLOAD_LIMIT_GLOBAL_DAILY`, `DEMO_UPLOAD_MAX_BYTES_DAILY`); prekoračenje → 429 `UPLOAD_LIMIT_REACHED` + poruka u UI-ju (EN/SR). Važi za priloge, avatare i logotipe.

## Testiranje

1. `db:seed` na praznoj bazi i ponovljen — isti rezultat; reset ne dira ne-demo org (test sa jednom pravom org).
2. Supertest: `/auth/demo` bez `DEMO_MODE` → 404; demo korisnik ne može da promeni lozinku.
3. Supertest (R2 i Redis mock ili lokalni Redis): N+1. upload sa istog IP-a → 429 `UPLOAD_LIMIT_REACHED`, sa drugog IP-a prolazi; globalna kapa (broj i bajtovi) → 429 za sve; bez `DEMO_MODE` kvote se ne primenjuju; reset briše R2 objekte demo org, a objekte ne-demo org ne dira.
4. Ručno: svaka od 5 rola za manje od 10 s od klika do svog ekrana; simulirani korisnik pravi tiket koji se uživo pojavi u inbox-u.

## Šta naučiti

1. Deterministički seed i zašto je bitan (testovi, demo, reprodukcija bagova).
2. Feature flag kroz env (`DEMO_MODE`) — kod koji u produkciji ne postoji za ne-demo deploy.
3. Zašto limit po IP-u ima rupe (VPN, deljeni NAT) i zašto je globalna kapa prava zaštita troškova.

## Reference

1. Dizajn: 04a/b, 39a/b
2. @context/project-overview.md (pogl. 2, 27)
