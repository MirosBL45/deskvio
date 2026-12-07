# Živi tiket, kucanje i prisutnost

## Pregled

Faza 5, fajl 3/5 — grana `phase/05-realtime-and-sla`. Thread se ažurira uživo, vidi se ko kuca i ko još gleda tiket.

## Zahtevi

1. Nova poruka → `ticket:message` u `ticket:{id}` (javna) ili `ticket:{id}:staff` (beleška); klijent dodaje poruku u keš (`setQueryData`) bez ponovnog učitavanja.
2. Izmena polja tiketa → `ticket:updated` (staff soba; korisnik dobija samo status u portal obliku).
3. Kucanje: `ticket:typing` sa throttle-om (1 / 2 s), prikaz „Ana is typing…" nestaje posle 4 s bez novog događaja; korisnik vidi kucanje agenta samo za javni odgovor (ne za belešku).
4. Presence (overview pogl. 13.4): Redis skup po tiketu sa heartbeat-om (20 s) i TTL-om (45 s); `ticket:presence` sa listom staff korisnika; avatari „also viewing" u zaglavlju tiketa i mali avatar u redu inbox-a (dizajn 08a, 09a).
5. Portal (19a/b): korisnik vidi nove odgovore i kucanje agenta uživo.
6. Odjava/zatvaranje taba čisti presence (disconnect handler); TTL pokriva pad bez disconnect-a.

## Testiranje

1. Ručno (agent + korisnik + drugi agent): odgovori i beleške stižu uživo pravim primaocima; **korisnik nikad ne dobija belešku ni njeno kucanje** (proveriti i u Network → WS okviru).
2. Presence: otvoren tiket u dva taba → avatar; zatvaranje → nestaje u roku od TTL-a.
3. Unit: throttle kucanja.

## Šta naučiti

1. TTL kao mehanizam „samočišćenja" stanja (presence bez pouzdanog disconnect-a).
2. Ažuriranje TanStack Query keša iz WebSocket događaja.

## Reference

1. Dizajn: 08a, 09a, 19a/b
2. @context/project-overview.md (pogl. 13)
