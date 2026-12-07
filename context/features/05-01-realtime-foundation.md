# Real-time osnova (Socket.io)

## Pregled

Faza 5, fajl 1/5 — grana `phase/05-realtime-and-sla` (pravi se u ovom feature-u). Socket.io server i klijent sa autentifikovanim handshake-om i sobama.

## Zahtevi

1. Socket.io server zakačen na isti http server kao Express (`server.ts`); CORS samo `WEB_ORIGIN`.
2. Socket ticket (overview pogl. 13.2): `POST /realtime/ticket` → jednokratan token u Redis-u (30 s, sadrži `userId`, `orgId`, `sessionId`); handshake middleware ga troši i odbija bez njega; opozvana sesija → odbijeno.
3. Automatski ulazak u `user:{userId}` i (za staff) `org:{orgId}:staff`; `ticket:join` / `ticket:leave` sa proverom prava (ista logika kao REST); korisnik ne ulazi u `ticket:{id}:staff`.
4. Tipizirani događaji u `packages/shared` (nazivi iz 13.3) — server i klijent koriste iste tipove.
5. `realtime/emit.ts` helper koji servisi zovu posle uspešnog upisa (npr. `emitToTicket`, `emitToUser`, `emitToOrgStaff`) — servisi ne zavise direktno od Socket.io.
6. Klijent: `SocketProvider` (povezivanje posle prijave, novi ticket pri svakom reconnect-u, prekid pri odjavi), hook `useSocketEvent(name, handler)`, traka „Reconnecting…" (dizajn 15).
7. Prvi stvaran događaj: `inbox:changed` posle kreiranja/izmene tiketa → inbox invalidira upit.
8. Promena org (switch-org) → reconnect sa novim ticket-om.

## Testiranje

1. Integracioni test (socket.io-client u Vitest-u): bez ticket-a odbijeno; iskorišćen ticket odbijen; korisnik ne može `ticket:join` tuđeg tiketa.
2. Ručno: dva pregledača (dva agenta) — nov tiket se pojavljuje u inbox-u drugog bez osvežavanja; gašenje API-ja → traka „Reconnecting…", pa oporavak.

## Šta naučiti

1. Zašto WebSocket ne može da koristi naše kolačiće u produkciji (cross-site, rewrite) i kako jednokratan ticket rešava autentikaciju.
2. Sobe kao mehanizam autorizacije emitovanja.

## Reference

1. Dizajn: 15a/b (reconnecting)
2. @context/project-overview.md (pogl. 13, 30.3)
