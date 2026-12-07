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
