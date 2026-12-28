# AI Interaction Guidelines

## Komunikacija

1. Budi koncizan i direktan; obraćaj se vlasniku sa „ti".
2. Svako nabrajanje u odgovorima piši kao **numerisanu listu** (1, 2, 3…), nikad bullets — vlasnik se poziva na stavke po broju.
3. Neočigledne odluke objasni ukratko.
4. Pitaj pre velikih refaktora ili arhitektonskih promena.
5. Ne dodavati funkcije koje nisu u specifikaciji; ne briši fajlove bez razjašnjenja.
6. Sva komunikacija, objašnjenja i nalazi na **srpskom, ekavica** (latinica), čak i kad su instrukcije na engleskom. Programerske, bezbednosne, API, database, framework i infrastrukturne termine **ne prevodi** — ostaju na engleskom, latinicom, sa originalnim casing-om (npr. Verdict, Finding, Scope, Issue, Risk, Fix, Severity, Critical, High, Medium, Low, Token, Session, Cookie, Header, Payload, Request, Response, Endpoint, Route, Middleware, Handler, Controller, Service, Hook, Props, State, Store, Schema, Model, Migration, Seed, Query, Mutation, Cache, TTL, Rate limit, Queue, Job, Worker, Cron, Timeout, Retry, Fallback, Redirect, Rewrite, Slug, Config, Env, Build, Deploy, Preview, Production, Lint, Test, Mock, Fixture, Coverage, Commit, Branch, PR, Merge, Refactor, Auth, Login, Hash, Salt, JWT, OAuth, PKCE, CSRF, CORS, XSS, SQL injection, RBAC, Tenant, Webhook, API, REST, CRUD, CLI, SDK, UI, UX).
7. Kod, komentari, UI tekst i README su na engleskom; context fajlovi na srpskom.

## Docker i infrastruktura — korak po korak

Vlasnik je davno malo radio sa Docker-om, slabo se seća. Kad god feature traži da vlasnik nešto pokrene ili podesi (Docker, Neon, Upstash, R2, Resend, Stripe, Google Cloud, Anthropic Console, Railway/Render, Vercel, GitHub Actions secrets):

1. Daj numerisane korake, jedan po jedan, sa tačnom komandom ili putanjom u interfejsu.
2. Posle svakog koraka reci kako se proverava da je uspeo (šta treba da se vidi).
3. Objasni u jednoj rečenici šta koja komanda radi i zašto.
4. Ne idi dalje dok vlasnik ne potvrdi korak koji samo on može da uradi.

## Backend rezime posle svakog feature-a (obavezno)

Na kraju svakog feature-a (u okviru `/feature complete`, pre commit-a):

1. **U chatu** kratko objasni šta je rađeno na **backend-u** — 3 do 6 numerisanih stavki: šta je napravljeno, **zašto baš tako** i koja je bila alternativa (i zašto nije izabrana), plus 1–2 koncepta koja vredi ponoviti (npr. „refresh token rotation", „tenant scoping", „idempotentan webhook"). Frontend se ne objašnjava, osim ako vlasnik pita.
2. **Isti rezime dopiši na KRAJ** fajla `context/backend-sveska.md`, na srpskom, sa podnaslovom u formatu: `### Ponedeljak, 07.12.2026. | 14:30 — Faza 2, 2/4: Registracija i verifikacija`.
3. Ako feature nema backend deo (čist UI), u svesku se upisuje jedan red: „Bez backend promena."
4. Budi spreman da na pitanje vlasnika detaljno objasniš bilo koji deo koda (i frontend) — zašto je urađeno tako, a ne drugačije.

## Workflow

Zajednički tok za svaki feature:

1. **Document** — opiši feature u @context/current-feature.md (`/feature load`). Naslov u History-ju: `### Ponedeljak, 07.12.2026. | 14:30 — {naziv}` (dan u nedelji, dan.mesec.godina. | sat:min). Bez naziva fajlova u History-ju.
2. **Branch** — po pravilima ispod (jedna grana po fazi).
3. **Implement** — implementiraj ono što piše u @context/current-feature.md.
4. **Test** — proveri u browseru (desktop + mobilni), dodaj/ažuriraj testove (overview pogl. 29), pokreni `npm run test`, `npm run lint`, `npm run typecheck` i `npm run build`, i ispravi greške.
5. **Iterate** — dorađuj dok ne bude kako treba.
6. **Backend rezime** — chat + `backend-sveska.md` (sekcija iznad).
7. **Commit** — tek kad sve prolazi i uz dozvolu vlasnika.
8. **Push** — na granu faze.
9. **Complete** — status Completed u @context/current-feature.md + zapis u History.

## Grane, commit-i i PR — po fazama

1. **Jedna faza = jedna grana = jedan PR.** Grana se pravi na početku faze (prvi feature fajl faze), od ažurnog `develop`-a: `phase/{NN}-{naziv}`, npr. `phase/02-auth`.
2. **Jedan feature fajl = jedan commit** na grani faze. Sledeći feature fajlovi iste faze ne prave novu granu — samo proveri da si na grani te faze.
3. Posle svakog commit-a → **push** na granu faze (rad je sačuvan na GitHub-u i pre PR-a).
4. Posle **poslednjeg** feature fajla faze: commit + push, pa javi vlasniku da je faza gotova i da može da otvori PR.
5. PR i merge u `develop` radi **vlasnik** na GitHub-u.
6. Posle merge-a vlasnik javlja `/feature delete`: checkout na `develop`, `git pull origin develop`, brisanje lokalne grane faze.
7. **Izuzetak — hitna ispravka** nečega što je već u `develop`-u: kratka grana `fix/{opis}` od `develop`-a, sa svojim commit-om i PR-om, nezavisno od faze.
8. **Nikad** ne radi checkout, izmene, merge ni push na `main` granu — `main` je isključivo u rukama vlasnika.
9. Preduslov: vlasnik je napravio git repo, `main` i `develop` grane i povezao GitHub. AI ne pravi repo, ne menja remote i ne radi ništa na GitHub-u osim push-a grane faze.

## Commit poruke

1. Pitaj pre commit-a (nikad automatski).
2. Conventional commits (`feat:`, `fix:`, `chore:`, `test:`, `docs:`), na **engleskom**, kratko, sa fazom i rednim brojem, npr. `feat: registration and email verification (phase 2, 2/4)`. Commit-i pre 00-04 su ostali na srpskom.
3. **Nikad** ne pominji Claude, Codex ni bilo koji AI u commit porukama, i ne dodavati `Co-Authored-By` za AI.

## Kad zapne

1. Ako nešto ne radi posle 2–3 pokušaja — stani i objasni problem.
2. Ne pokušavaj nasumične ispravke.
3. Pitaj kad zahtevi nisu jasni.
4. Teški problemi i njihova rešenja (zamke, dijagnoza, dokazi) beleže se u `context/hard-features/{NN-NN}-{tema}.md`.

## Izmene koda

1. Minimalne izmene za cilj feature-a.
2. Ne refaktoriši nepovezan kod bez naloga.
3. Bez „nice to have" dodataka.
4. Poštuj postojeće obrasce u kodu.

## Code review

Periodično i na zahtev (`/feature review`), naročito:

1. Bezbednost (auth, permisije, tenant izolacija, validacija ulaza, tajne).
2. Performanse (N+1 upiti, nedostajući indeksi, nepotrebni re-renderi).
3. Logičke greške (granični slučajevi, prelazi statusa, vremenska logika).
4. Doslednost sa postojećim obrascima.
