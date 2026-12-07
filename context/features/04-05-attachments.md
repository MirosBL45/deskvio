# Prilozi tiketa

## Pregled

Faza 4, fajl 5/5 — grana `phase/04-tickets`. Slike u porukama kroz privatni R2 bucket i presigned URL-ove. Poslednji fajl faze.

## Zahtevi

1. Model `Attachment` (overview pogl. 10) + migracija.
2. `POST /uploads/presign { purpose: "attachment", ticketNumber?, mime, size }`: dozvoljeni tipovi jpeg/png/webp, ≤ 5 MB (overview pogl. 20), presigned PUT sa potpisanim `Content-Type` i `Content-Length`, kroz zajednički upload servis iz 03-05 (pending ključ `pending/{userId}/{cuid}.{ext}`); korisnik samo za svoj tiket, staff za tikete org. Mesto za proveru upload kvota iz demo moda (09-03) ostaje u ovom handler-u, pre potpisivanja.
3. Slanje poruke prima listu pending ključeva (max 5): API proverava da je svaki `pending/{ctx.userId}/…` i `HeadObject` (postoji, tip, veličina), kopira ih na `attachments/{orgId}/{ticketId}/{cuid}.{ext}` (org i tiket iz konteksta zahteva), u jednoj transakciji upisuje poruku i `Attachment` redove, pa briše pending objekte (overview pogl. 20, stavke 1, 8–9). Kreiranje tiketa sa prilozima radi isto — tiket tad već ima ID, pa nema ključeva bez tiketa.
4. `GET /attachments/:id/url` → presigned GET (5 min) posle provere prava na tiket; prilog interne beleške korisnik nikad ne dobija.
5. UI: drag & drop + izbor fajla (na mobilnom i „take photo" — `capture`), thumbnail-ovi sa uklanjanjem, progres upload-a, greške za tip/veličinu (dizajn 18a/b), thumbnail-ovi u threadu sa otvaranjem pune slike (dialog).
6. Lifecycle pravilo za `pending/` je postavljeno u 03-05; ovde samo provera da prilozi poslati bez poruke nestaju posle ~1–2 dana.

## Testiranje

1. Supertest (R2 mock): pogrešan tip/veličina odbijeni; presigned URL nosi potpisan `content-length`; pending ključ drugog korisnika ili ključ van `pending/` odbijen; posle slanja pending objekti obrisani, konačni postoje; korisnik ne dobija URL priloga iz interne beleške.
2. Ručno: upload slike sa telefona (kamera) i sa desktopa; presigned URL istekne posle 5 min; upload fajla druge veličine na isti presigned URL R2 odbija.
3. Desktop i mobilni.

## Šta naučiti

1. Privatan bucket + kratki presigned GET: fajl je dostupan samo onome kome API izda link.

## Reference

1. Dizajn: 09a, 18a/b, 19a/b
2. @context/project-overview.md (pogl. 20)
