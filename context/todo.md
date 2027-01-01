# Odloženi zadaci (traže odobrenje vlasnika)

Zadaci koji su svesno odloženi i čekaju svoj trenutak. Pravila za AI asistenta:

1. Na početku sesije proveri da li je okidač nekog zadatka ispunjen. Ako jeste, **podseti vlasnika** (kratko: šta, zašto sada, procena posla).
2. **Ne počinji rad bez izričitog odobrenja vlasnika** — ni delimično, ni „usput" uz drugi feature.
3. Kad je zadatak urađen, označi u naslovi da je urađen i zapiši u History u `current-feature.md`.

---

## 1. Provera Stripe naloga iz Srbije

**Zapisano:** subota, 05.12.2026. (planiranje projekta)

**Okidač:** pre početka feature-a 08-01 (Stripe naplata) — najkasnije kad se učita taj feature.

**Zašto:** nije potvrđeno da Stripe dozvoljava otvaranje naloga (makar za test mode) iz Srbije. Ako ne dozvoljava, treba izabrati alternativu sa sandbox/test režimom pre pisanja koda za naplatu.

**Kako:** proveriti aktuelnu listu podržanih zemalja i da li test mode radi bez aktivacije naloga; ako ne — predložiti vlasniku 2 alternative sa obrazloženjem. Model planova (Free/Pro), webhook arhitektura i `Subscription` tabela ostaju isti bez obzira na provajdera.

## 2. Claude Console nalog i limit potrošnje

**Zapisano:** subota, 05.12.2026.

**Okidač:** pre početka feature-a 08-02 (AI osnova).

**Zašto:** AI funkcije traže API ključ sa prepaid kreditom (Claude Pro pretplata ne pokriva API). Mesečni spending limit u Console-u je poslednja linija zaštite kredita (overview pogl. 19.3).

**Kako:** voditi vlasnika korak po korak: nalog, minimalna uplata kredita, mesečni limit, API ključ samo u `apps/api/.env` (lokalno) i u env-u hostinga (produkcija). Proveriti aktuelne cene Haiku modela.

## 3. Kupovina domena `getdeskvio.com`

**Zapisano:** subota, 05.12.2026.

**Okidač:** pre feature-a 10-02 (deploy), ili ranije ako vlasnik odluči.

**Zašto:** domen omogućava `app.` / `api.` poddomene (kolačići bez rewrite-a), slanje mejlova sa sopstvene adrese preko Resend-a i profesionalniji link za regrutere. Nije bloker — deploy radi i bez domena (Vercel rewrite).

## 4. Verifikacija domena u Resend-u

**Zapisano:** subota, 05.12.2026.

**Okidač:** odmah posle kupovine domena (stavka 3).

**Zašto:** bez verifikovanog domena Resend šalje mejlove samo na adresu vlasnika naloga — regruter ne bi dobio verifikacioni mejl. Demo nalozi to zaobilaze (verifikovani su), ali prava registracija ne.

**Kako:** DNS zapisi (SPF, DKIM) kod registrara domena, korak po korak; `EMAIL_FROM=noreply@getdeskvio.com`.

## 5. Globalna pretraga u top baru

**Zapisano:** petak, 01.01.2027. (učitavanje feature-a 01-02)

**Okidač:** pre početka feature-a 10-02 (deploy). Može i ranije, čim je faza 6 gotova, jer tada postoje i tiketi, i korisnici, i članci.

**Zašto:** polje je u dizajnu (app: „Search tickets, customers, articles"; admin: „Search organizations, people, tickets"), pa ga 01-02 pravi kao UI bez funkcije. Nijedan kasniji feature ga ne povezuje. U demou bi regruter kucao u polje koje ne radi ništa.

**Kako:** vlasnik bira jednu od tri opcije:

1. **Pretraga samo tiketa (predlog):** Enter otvara inbox sa pretragom po naslovu, koju `GET /tickets` ima od 04-01. Tekst u polju se menja u „Search tickets", a na mobilnom se vraća ikonica iz 08b. Najmanje posla, ali ne nalazi korisnike ni članke.
2. **Puna pretraga po dizajnu:** nov endpoint za tikete, korisnike i članke (ograničen na `orgId` i na permisije korisnika), padajući rezultati, indeksi i testovi. Obim zasebnog feature-a.
3. **Uklanjanje:** brišu se polje i prečica `/`. Odstupa od dizajna, ali ništa ne obećava.

Za admin polje se odlučuje posebno: `/admin/orgs` već ima svoju pretragu (09-01), a Super Admin ne sme da vidi sadržaj tiketa, pa tekst iz dizajna ne može da ostane.
