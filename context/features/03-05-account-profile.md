# Nalog i profil

## Pregled

Faza 3, fajl 5/5 — grana `phase/03-tenancy-and-roles`. Podešavanja naloga za staff i korisnike: profil, avatar (prvi R2 upload), jezik, lozinka, sesije. Poslednji fajl faze.

## Zahtevi

1. R2 osnova: `lib/r2.ts` (S3 klijent, presigned PUT/GET, `HeadObject`), env iz pogl. 28.1; uputstvo za vlasnika za R2 bucket-e (javni sa javnim URL-om, privatni) i API token korak po korak.
2. Upload tok (overview pogl. 20, stavke 1, 6, 8–10) kao zajednički servis u `lib/` koji koriste i prilozi (04-05) i logo (07-03): `POST /uploads/presign { purpose: "avatar", mime, size }` → pending ključ `pending/{userId}/{cuid}.{ext}` + URL (potpisani `Content-Type` i `Content-Length`); browser šalje na R2; `PATCH /me { avatarKey }` → API proverava da je ključ `pending/{ctx.userId}/…` i `HeadObject` (postoji, tip, ≤ 2 MB), kopira na `avatars/{userId}/{cuid}.webp` u javnom bucket-u, upisuje, briše pending i stari avatar.
3. Proveriti (Context7 / R2 dokumentacija + ručni test) da `CopyObject` radi iz privatnog u javni bucket istog naloga. Ako ne radi: pending za avatare i logotipe živi u javnom bucket-u, pod istim `pending/` prefiksom i sa istim lifecycle pravilom — zabeležiti odluku u overview pogl. 20.
4. Uputstvo za vlasnika korak po korak: lifecycle pravilo „briši `pending/` posle 1 dana" na privatnom bucket-u (i na javnom, ako važi rezerva iz stavke 3).
5. `PATCH /me`: ime, jezik (`locale` — menja i jezik UI-ja i mejlova).
6. `POST /me/password`: stara + nova lozinka; opoziva ostale sesije (tekuća ostaje). Nalog samo sa Google-om → postavljanje lozinke bez stare.
7. `GET /me/sessions` (uređaj iz user-agent-a, IP grubo, poslednja aktivnost, oznaka „this device") i `DELETE /me/sessions/:id`; „Log out of all devices" (02-03).
8. Povezan Google nalog: prikaz i odvezivanje (samo ako nalog ima lozinku).
9. UI: `/app/settings/account` (dizajn 24a/b) i `/portal/$slug/account` (24c/d); klijentski crop avatara na kvadrat i smanjenje pre upload-a.

## Testiranje

1. Supertest: presign odbija SVG i prevelik fajl i vraća ključ pod `pending/{userId}/`; `PATCH /me` sa tuđim pending ključem, nepostojećim ključem ili ključem van `pending/` → odbijeno; posle potvrde konačni objekat postoji, a pending i stari avatar su obrisani (R2 mock); neuspeh upisa u bazu posle kopiranja → kopirani objekat obrisan.
2. Supertest: promena lozinke opoziva ostale sesije; pogrešna stara lozinka → greška.
3. UI: avatar se menja i vidi u sidebar-u; promena jezika menja UI; desktop i mobilni.

## Šta naučiti

1. Presigned URL: zašto fajl ide direktno na R2, a ne kroz naš server, i zašto se posle upload-a proverava `HeadObject`.
2. Pending prefiks + lifecycle: čišćenje prepušteno infrastrukturi, uz garanciju da pravilo ne može da dohvati potvrđen fajl.

## Reference

1. Dizajn: 24a–24d
2. @context/project-overview.md (pogl. 9.3, 20, 22)
