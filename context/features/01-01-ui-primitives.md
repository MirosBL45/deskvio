# UI primitivi i logo

## Pregled

Faza 1, fajl 1/3 — grana `phase/01-ui-and-layouts` (pravi se u ovom feature-u). Sopstveni primitivi i shadcn komponente prema dizajn sistemu. Bez poslovne logike.

## Zahtevi

1. Logo: `Logo` komponenta (znak + wordmark „deskvio") iz SVG-a u `NOTES.md`; varijante za svetlu i tamnu podlogu i samo znak; favicon iz znaka.
2. Primitivi prema ekranima 01a–01d: Button (primary, secondary, ghost, destructive, link; sm/md/lg; icon; disabled i loading), Input, Textarea, Select, Checkbox, Radio, Switch, Field (labela + hint + greška), Badge (status tiketa, prioritet, SLA on track/at risk/breached, plan), Avatar (inicijali, slika, presence tačka, grupa avatara), Tabs, Segmented control (EN/SR), Chip, Kbd.
3. shadcn komponente (samo potrebne): Dialog, Sheet, DropdownMenu, Popover, Tooltip, Select, Tabs, Toast/Sonner, AlertDialog — stilizovane našim tokenima, touch mete ≥ 44px na mobilnom.
4. Data prikaz: Table (zaglavlje, red, hover, selektovan red), Pagination/„Load more", EmptyState, Skeleton, ErrorState sa „Retry".
5. Ticket-specifični stilovi iz 01d: AI blok (tiha ikonica + labela), interna beleška (amber tint + „Internal"), sistemski događaj u threadu.
6. Mapa statusa/prioriteta → boja i i18n labela na jednom mestu (statusi i prioriteti iz `packages/shared`).
7. Privremena dev stranica `/dev/ui` (samo u dev buildu, briše se u 10-03) sa svim varijantama i stanjima — za vizuelnu proveru.

## Testiranje

1. `/dev/ui` uporediti sa 01a–01d i 02 (logo) — 1:1 boje, radijusi, visine, razmaci.
2. Tastatura: fokus vidljiv (2px ring + offset) na svim interaktivnim elementima.
3. Kontrast AA za sve varijante (proveriti alatom u browseru).
4. Mobilni (390px): komponente ne pucaju, touch mete ≥ 44px.

## Šta naučiti

1. Kako shadcn „vendoruje" komponente u projekat (kod je naš) i zašto se mapiraju na tokene umesto da imaju svoje boje.

## Reference

1. Dizajn: 01a, 01b, 01c, 01d, 02
2. @context/project-overview.md (pogl. 26)
