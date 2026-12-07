# Baza znanja: staff deo i editor

## Pregled

Faza 6, fajl 1/3 — grana `phase/06-kb-and-csat` (pravi se u ovom feature-u). Modeli članaka sa full-text indeksom i staff interfejs za pisanje.

## Zahtevi

1. Modeli `KbSection`, `KbArticle` + migracija; `searchVector` kao **generated kolona** i **GIN indeks** kroz ručno dopisan SQL u migraciji (overview pogl. 15.3): naslov težina A, izvod B, telo C; konfiguracija `english` za EN i `simple` za SR. Proveriti kroz Context7 kako Prisma podnosi `Unsupported("tsvector")` i ručni SQL u migraciji.
2. API (`kb:write` / `kb:publish` / `kb:delete`): lista (status, sekcija, pretraga po naslovu), kreiranje, izmena, objavljivanje/vraćanje u draft, brisanje (+ audit), CRUD sekcija; slug iz naslova, jedinstven po org.
3. Markdown telo; renderovanje bez sirovog HTML-a (biblioteka za markdown → React bez `dangerouslySetInnerHTML`, proveriti kroz Context7).
4. UI `/app/kb` (23a/b): lista sa statusom draft/published, filteri; editor `/app/kb/new` i `/app/kb/$slug/edit` (23c/d): naslov, sekcija, jezik, telo sa jednostavnim toolbar-om (naslov, bold, lista, link, kod), tab Preview, Publish/Unpublish.
5. Potvrda brisanja (dizajn 38e/f).

## Testiranje

1. Supertest: AGENT pravi draft ali ne objavljuje (403); SUPERVISOR objavljuje; tenant izolacija.
2. Provera u bazi: `searchVector` se popunjava pri insert/update (SQL upit u Prisma Studio-u ili psql).
3. Markdown sa `<script>` u telu se ne izvršava u preview-u.
4. Desktop i mobilni; EN/SR.

## Šta naučiti

1. Generated kolona + GIN indeks: zašto pretraga ne skenira celu tabelu.
2. Kada je u redu dopisati ručni SQL u Prisma migraciju.

## Reference

1. Dizajn: 23a–23d, 38e/f
2. @context/project-overview.md (pogl. 10, 15)
