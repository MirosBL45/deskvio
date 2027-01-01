# Deploy

## Pregled

Faza 10, fajl 2/3 — grana `phase/10-quality-and-launch`. Produkcija: API u Docker-u na Railway/Render, web na Vercel-u, Neon, Upstash, R2. **Korak po korak** za vlasnika. Pre početka proveriti `todo.md` (domen, Resend, hosting, globalna pretraga).

## Zahtevi

1. `apps/api/Dockerfile`: multi-stage build (deps → build → runtime), Node verzija iz `.nvmrc`, ne-root korisnik, samo produkcione zavisnosti, `prisma generate` u build-u; start komanda pokreće `prisma migrate deploy` pa server. `.dockerignore`. Lokalna provera: `docker build` + `docker run` sa `.env`.
2. Neon: produkciona grana, `DATABASE_URL` (pooled) i `DIRECT_URL` (direct); Upstash produkciona baza; R2 produkcioni bucket-i/ključevi; Resend; Stripe test ključevi + produkcioni webhook endpoint i secret; Google OAuth produkcioni redirect URI; Anthropic ključ.
3. Railway ili Render (odluka vlasnika — `todo.md`): servis iz Dockerfile-a, env varijable, health check na `/api/v1/health`, jedna instanca (cron, pogl. 12.4).
4. Vercel: build `apps/web`, SPA fallback na `index.html`, rewrite `/api/*` → API (pogl. 30.3), `VITE_SOCKET_URL` direktno na API.
5. Kolačići u produkciji: `Secure`, provera da login, refresh i WebSocket rade preko rewrite-a; ako je domen kupljen — `app.`/`api.` poddomeni (30.3).
6. `DEMO_MODE=true` u produkciji portfolija; prvi seed i provera noćnog reset-a (i brisanja R2 objekata demo org); demo upload kvote podešene u env-u.
7. `TRUST_PROXY_HOPS`: utvrditi broj proksija za izabrani hosting i Vercel rewrite (privremeni log `req.ip` ili poređenje sa adresom koju vidi browser), pa podesiti tako da `req.ip` bude prava adresa posetioca i da se lažnim `X-Forwarded-For` ne može promeniti.
8. Stripe webhook: proveriti da rewrite ne menja sirov body (ili webhook usmeriti direktno na API URL).
9. README: sekcija **Deployment** (arhitektura, env varijable po servisu, kako se radi migracija).

## Testiranje

1. Produkcija: registracija sa mejlom (ako je Resend domen verifikovan), demo login svih rola, tiket uživo između dva uređaja, upload priloga (i 429 posle demo IP kvote), Stripe upgrade test karticom, AI poziv, `/docs` dostupan.
2. Restart API servisa → migracije prolaze, cron se ponovo registruje, nema duplih poslova.
3. Mobilni telefon na pravom URL-u.

## Šta naučiti

1. Multi-stage Docker build i zašto je runtime image mali.
2. `migrate deploy` vs `migrate dev` — zašto produkcija nikad ne pravi nove migracije.
3. Same-site vs cross-site kolačići i uloga rewrite-a.

## Reference

1. @context/project-overview.md (pogl. 28.1, 30)
2. @context/todo.md (stavke 3, 4, 5)
