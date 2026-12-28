# 00-03 — `tsx watch` se zaglavi na Prisma client-u (Node 26 + concurrently)

## Simptom

1. `npm run dev` podigne web, a API ne ispiše grešku, ali nikad ne počne da sluša na portu 4000 (browser na `/api/v1/health` „ne radi ništa").
2. Isti kod pokrenut kao `node --env-file=.env --import tsx src/server.ts` startuje za ~2 s.

## Dijagnoza

1. Proces API-ja je živ (`tsx watch` → dete `node.exe`), ali port ne sluša.
2. Proba sa markerima (upis u fajl posle svakog dinamičkog import-a): sve prolazi do `src/generated/prisma/client.ts` — tu stane i nikad se ne nastavi.
3. Zastoj se javlja samo u kombinaciji **Node 26 + `tsx watch` + `concurrently`**:
   1. isti probe pod `node --watch --import tsx` (Node 26, concurrently) učita sve za ~0,4 s;
   2. `tsx watch` na Node 24 (`npx` iz `apps/api`, gde nvm shim ne vidi `.nvmrc`) radi normalno;
   3. mali HTTP server bez Prisme pod `tsx watch` + concurrently radi.
4. Zamka pri dijagnozi: `npx` pokrenut iz `apps/api` koristi **Node 24** (nvm shim traži `.nvmrc` samo u tekućem folderu), pa probe moraju da idu iz korena (`npm exec -w @deskvio/api -- ...`) da bi bile na Node 26.

## Rešenje

1. API dev skripta: `node --watch --env-file=.env --import tsx src/server.ts` umesto `tsx watch --env-file=.env src/server.ts`.
2. tsx ostaje samo kao loader za TypeScript; watch radi Node (stabilan od Node 22). Restart pri izmeni i u `packages/shared` je proveren.
3. Dalje kopanje po internim stvarima `tsx watch`-a (IPC ka roditeljskom procesu) nije vredelo — ugrađeni watch daje isti rezultat.

## Kad ponovo proveriti

Pri sledećem podizanju verzije tsx-a — ako `tsx watch` proradi na Node 26 pod concurrently, može se vratiti (nije obavezno).
