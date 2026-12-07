# Dashboard

## Pregled

Faza 7, fajl 2/3 — grana `phase/07-analytics-and-settings`. Supervisor dashboard sa KPI pločicama, grafikonima i tabelom agenata.

## Zahtevi

1. `/app/dashboard` (12a): KPI pločice sa trendom i diskretnom oznakom „live", grafikoni (Recharts): kreirani vs rešeni (linija), po statusu (bar), SLA usklađenost (jedan broj + trend), po kategoriji (horizontalni bar), CSAT raspodela 1–5; tabela učinka agenata; izbor perioda (u URL-u).
2. Boje grafikona iz tokena (overview pogl. 26.6); legende i tooltip-ovi kroz i18n; brojevi i datumi kroz `Intl`.
3. Živi brojači: `dashboard:counters` ažurira pločice bez osvežavanja.
4. Mobilni (12b): jedna kolona, pojednostavljeni grafikoni, tabela → kartice.
5. Free plan (13a/b): zaključano stanje sa mirnim upsell-om ka billing-u.
6. Skeleton dok se učitava, prazno stanje za org bez podataka.

## Testiranje

1. Brojevi u UI-ju se poklapaju sa API odgovorima (seed podaci).
2. Dva pregledača: nov tiket kod jednog → pločica „open" se menja kod drugog.
3. Desktop i mobilni 1:1; Free org vidi upsell.

## Šta naučiti

1. Nije backend feature — u svesku samo kratko: kako se `dashboard:counters` uklapa sa keširanim API-jem (živi deo vs keširani deo).

## Reference

1. Dizajn: 12a, 12b, 13a, 13b
2. @context/project-overview.md (pogl. 17, 26)
