# Web osnova

## Pregled

Faza 0, fajl 5/5 — grana `phase/00-setup`. Infrastruktura frontend-a: tokeni dizajna, font, routing, server state, i18n i API klijent. Poslednji fajl faze → posle commit-a i push-a javiti vlasniku da otvori PR.

## Zahtevi

1. Tailwind CSS v4 (Vite plugin) + `styles/globals.css` sa `@theme` tokenima iz overview pogl. 26 i dodatnim tokenima iz `NOTES.md` (boje, radijusi, font, breakpoint-i). Bez `tailwind.config`.
2. Geist font (sve težine korišćene u dizajnu), `font-variant-numeric: tabular-nums` kao utility.
3. shadcn/ui init (bez dark mode bloka); semantičke shadcn varijable (`primary`, `muted`, `ring`, `destructive`…) mapirane na naše tokene, da tokeni ostanu jedini izvor istine. Komponente se dodaju tek u 01-01.
4. TanStack Router (proveriti kroz Context7: file-based sa Vite plugin-om ili code-based — izabrati i obrazložiti), tipizirane rute; za sada `/` i 404 placeholder.
5. TanStack Query: `QueryClient` sa razumnim podrazumevanim vrednostima (retry ne za 4xx), Devtools samo u dev-u.
6. react-i18next: `en` (default) i `sr`, namespace `common`, tipizirani ključevi (en kao izvor tipa), detekcija jezika (localStorage → pregledač), `Intl` helperi za datum, relativno vreme i brojeve.
7. API klijent (`lib/api-client.ts`): `fetch` wrapper sa `credentials: "include"`, JSON, `ApiError` sa `code` i `details`, mesto za automatski refresh (implementacija u 02-03).
8. `lib/utils.ts` sa `cn()`.
9. Početna stranica prikazuje health status API-ja kroz TanStack Query (dokaz da front ↔ back radi), na oba jezika.

## Testiranje

1. `npm run dev`: početna prikazuje „API: ok" (i grešku kad API ne radi).
2. Prebacivanje EN/SR menja tekst; izbor preživi refresh.
3. Tokeni potvrđeni u kompajliranom CSS-u (npr. `bg-surface`, `text-muted`, `rounded-md`).
4. Build, lint, typecheck prolaze.

## Šta naučiti

1. Server state (TanStack Query) vs client state (Zustand) — zašto ih ne mešamo.
2. Zašto `credentials: "include"` i šta to traži od CORS-a na API-ju.

## Reference

1. @context/project-overview.md (pogl. 22, 24, 26)
2. @context/design-reference/NOTES.md (tokeni)
