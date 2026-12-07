# Naplata: BillingProvider + Stripe (test mode)

## Pregled

Faza 8, fajl 1/4 — grana `phase/08-billing-and-ai` (pravi se u ovom feature-u). Pretplata Free/Pro iza interfejsa `BillingProvider`, sa Stripe-om (Checkout + webhook-ovi) kao prvim provajderom — da se provajder kasnije zameni bez promene šeme i ostatka koda. **Pre početka:** stavka 1 u `todo.md` (Stripe iz Srbije) mora biti rešena.

## Zahtevi

1. Uputstvo za vlasnika korak po korak: Stripe nalog u test modu, proizvod „Deskvio Pro" sa mesečnom cenom, test API ključevi, Stripe CLI za lokalno prosleđivanje webhook-ova (`stripe listen`).
2. Šema (overview pogl. 10): `Organization.billingProvider` + `billingCustomerId`, `Subscription` sa neutralnim kolonama (`provider`, `providerSubscriptionId`, `providerPriceId`, `priceAmount`, `currency`, `status` kao enum `SubscriptionStatus`), `PaymentEvent` (`@@id([provider, eventId])`) + migracija. Nijedna kolona ni tabela ne nosi ime provajdera.
3. **Interfejs `BillingProvider`** (overview pogl. 18.2) u `modules/billing/providers/billing-provider.ts`: `createCheckout`, `cancelAtPeriodEnd`, `resume`, `listInvoices`, `parseWebhook`; normalizovani tipovi (`IBillingEvent`, `IInvoice`) i mapiranje statusa na `SubscriptionStatus`. Registar provajdera bira implementaciju po `BILLING_PROVIDER` (Zod enum u `config/env.ts`).
4. `StripeProvider` (`providers/stripe.provider.ts`) — jedino mesto koje importuje Stripe SDK: Stripe customer za org (jednom, upis u `billingCustomerId`), Checkout Session (subscription, `STRIPE_PRO_PRICE_ID`), success/cancel URL-ovi; provera potpisa nad sirovim body-jem; mapiranje `checkout.session.completed`, `customer.subscription.updated/deleted`, `invoice.payment_failed` i Stripe statusa (`active`, `past_due`, `canceled`, `incomplete`…) na naše.
5. `POST /billing/checkout` (`billing:manage`) → `provider.createCheckout`; vraća URL za redirect.
6. `POST /webhooks/:provider` (overview pogl. 18.4): sirov body samo za tu rutu, nepoznat provajder → 404, `provider.parseWebhook`, idempotentnost kroz `PaymentEvent`, servis primenjuje normalizovan događaj → `Subscription` + `Organization.plan` + audit + notifikacija adminima. Servis ne zna koji je provajder. Izuzeta od origin provere i auth-a.
7. `GET /billing` (plan, status, kraj perioda, otkazivanje na kraju perioda), `GET /billing/invoices` (uživo kroz `listInvoices`), `POST /billing/cancel` i `POST /billing/resume`.
8. Prelazak Pro → Free (posle isteka): AI i analitika se zaključavaju; SLA politike ostaju sačuvane ali se ne primenjuju prilagođene (koriste se podrazumevane) — dokumentovati odluku.
9. UI `/app/settings/billing`: Pro (30a/b), Free + upgrade sa napomenom „test mode — use card 4242…" (30c/d), povratak sa Stripe-a (30e/f — čeka webhook, prikazuje „Processing…" dok plan ne postane Pro), potvrda otkazivanja (30g/h).

## Testiranje

1. Supertest: webhook sa pogrešnim potpisom → 400; isti event dvaput → obrađen jednom; `subscription.deleted` → org postaje Free; `/webhooks/nepostojeci` → 404.
2. Unit: mapiranje Stripe događaja i statusa na normalizovane (`StripeProvider`); billing servis testiran sa lažnim (fake) provajderom koji implementira interfejs — dokaz da servis ne zavisi od Stripe-a.
3. Ručno sa Stripe CLI: ceo tok upgrade-a test karticom, otkazivanje, nastavak.
4. Free org ne može da otvori AI/analitiku ni kroz API.

## Šta naučiti

1. Zašto je webhook (a ne success redirect) izvor istine o plaćanju.
2. Provera potpisa nad sirovim body-jem i idempotentnost događaja.
3. Adapter obrazac (port/adapter): interfejs koji pripada našem domenu, a spoljni servis se prilagođava njemu — i zašto se zato kolone ne zovu po provajderu.

## Reference

1. Dizajn: 30a–30h
2. @context/project-overview.md (pogl. 7.3, 18)
3. @context/todo.md (stavka 1)
