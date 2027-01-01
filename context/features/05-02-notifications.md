# Notifikacije

## Pregled

Faza 5, fajl 2/5 — grana `phase/05-realtime-and-sla`. Trajne notifikacije u bazi, isporuka uživo i mejlom.

## Zahtevi

1. Model `Notification` + migracija.
2. `notifications.notify(ctx, { userIds, type, ticketId, data })`: upis + `notification:new` u `user:{id}` sobu + mejl za tipove iz overview pogl. 14.3 (jezik primaoca); bez notifikacije samom sebi.
3. Okidači: dodela tiketa (`ASSIGNED`), odgovor korisnika na tiket dodeljen agentu (`NEW_REPLY`), `@pominjanje` člana u internoj belešci (`MENTION` — parsiranje `@ime` prema članovima org, autocomplete u kompozeru). SLA tipovi stižu u 05-05.
4. `GET /notifications` (kursor, filter nepročitane), `POST /notifications/:id/read`, `POST /notifications/read-all`, `GET /notifications/unread-count`.
5. UI: zvonce sa brojem nepročitanih (uživo; od 01-02 je samo link na `/app/notifications`), dropdown na desktopu (11a), stranica `/app/notifications` na mobilnom (11b), grupisanje Today/Earlier, klik vodi na tiket i označava kao pročitano.
6. Toast za novu notifikaciju dok je korisnik u aplikaciji (dizajn 38a).

## Testiranje

1. Supertest: notifikacija samo za primaoca; tuđe notifikacije se ne mogu pročitati ni označiti.
2. Ručno (dva pregledača): dodela → zvonce i toast kod drugog agenta odmah; `@pominjanje` → `MENTION`.
3. Desktop i mobilni; EN/SR.

## Šta naučiti

1. Zašto se notifikacije i čuvaju u bazi i šalju uživo (korisnik offline / više tabova / istorija).

## Reference

1. Dizajn: 11a, 11b, 38a/b
2. @context/project-overview.md (pogl. 14)
