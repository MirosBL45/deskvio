# Layouti: app, portal i javni deo

## Pregled

Faza 1, fajl 2/3 — grana `phase/01-ui-and-layouts`. Tri layout-a sa navigacijom, na placeholder podacima (pravi korisnik i permisije stižu u fazi 2 i 3).

## Zahtevi

1. **AppShell** (`/app/*`, dizajn 08a–09d): sidebar na desktopu (logo, org switcher sa planom, navigacija sa brojačima, korisnik + presence na dnu), top bar (globalna pretraga — samo UI, EN/SR, zvonce sa bedžom, avatar); mobilni: top bar + navigacija kako je u dizajnu (drawer ili bottom bar — 1:1).
2. Navigacija je opisana podacima (stavka: ruta, ikonica, i18n ključ, potrebna permisija) — filtriranje po permisiji se dodaje u 03-01; sada sve vidljivo.
3. **PortalShell** (`/portal/$slug/*`, dizajn 07, 16): zaglavlje sa logom i nazivom organizacije (placeholder), linkovi (Help center, My requests), EN/SR, nalog; footer „Powered by Deskvio".
4. **PublicLayout** (landing i auth stranice, dizajn 03, 04): header (logo, Features, Pricing, Log in, „Try the live demo") i footer; auth stranice imaju svoj centrirani layout prema 04–06.
5. **AdminShell** (`/admin/*`, dizajn 33): isti AppShell obrazac sa vizuelno istaknutom trakom „Platform admin".
6. Prazne stranice (naslov iz i18n) za sve rute iz overview pogl. 25.1, da navigacija radi.
7. Aktivna ruta označena u navigaciji; `aria-current="page"`.

## Testiranje

1. Sve rute iz 25.1 se otvaraju u odgovarajućem layout-u, na EN i SR.
2. Desktop vs mobilni prema dizajnu (1440 i 390); bez horizontalnog skrola na 360px.
3. Tastatura: navigacija, org switcher i meni naloga rade bez miša; mobilni nav se zatvara posle izbora.

## Šta naučiti

1. Layout rute u TanStack Router-u (zajednički okvir za grupu ruta) i zašto se zone (public/portal/app/admin) dele na posebne chunk-ove.

## Reference

1. Dizajn: 07a/b, 08a/b, 09c, 16a/b, 33a/b, 39a
2. @context/project-overview.md (pogl. 24, 25.1)
