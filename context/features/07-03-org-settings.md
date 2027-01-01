# Podešavanja organizacije

## Pregled

Faza 7, fajl 3/3 — grana `phase/07-analytics-and-settings`. Opšta podešavanja, kategorije i tagovi, i prikaz matrice permisija. Poslednji fajl faze.

## Zahtevi

1. `GET/PATCH /orgs/current` (`settings:manage`): naziv, slug portala (provera jedinstvenosti, upozorenje da stari linkovi prestaju da rade), logo (upload kao avatar, ključ `logos/{orgId}/…`), podrazumevani jezik, vremenska zona (samo prikaz) + audit.
2. Kategorije i tagovi: CRUD (`settings:manage`), jedinstven naziv po org, brisanje kategorije koja je u upotrebi → tiketi ostaju bez kategorije (potvrda u UI-ju) + audit.
3. UI podešavanja (dizajn 25; meni podešavanja i `/app/settings` postoje od 01-02): podaci ispod naziva stavki u mobilnoj listi (25b), `/app/settings/general` (25a/c), `/app/settings/categories` (29a/b), `/app/settings/roles` (27a/b — matrica iz `shared/permissions.ts`, samo čitanje).
4. Toast „Settings saved" (38c/d).
5. Meni podešavanja prikazuje samo stavke za koje korisnik ima permisiju (filtriranje postoji od 03-01 — ovde samo proveriti).

## Testiranje

1. Supertest: AGENT → 403; slug zauzet → 409; tenant izolacija kategorija.
2. Promena loga se vidi u sidebar-u i na portalu; promena slug-a menja portal URL.
3. Desktop i mobilni; EN/SR.

## Šta naučiti

1. Zašto je matrica rola prikazana iz istog fajla koji koristi backend (jedan izvor istine — UI ne može da laže o pravima).

## Reference

1. Dizajn: 25a–25c, 27a/b, 29a/b, 38c/d
2. @context/project-overview.md (pogl. 7, 20)
