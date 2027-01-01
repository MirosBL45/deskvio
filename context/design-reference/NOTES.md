# Dizajn referenca — beleške

Izvor istine za **izgled** (overview pogl. 26). Funkcionalnost, arhitektura i bezbednost dolaze iz `context/project-overview.md` i feature fajla. Ako se dizajn i overview razlikuju po funkcionalnosti, važi overview (vidi odeljak 12).

## 1. Sadržaj foldera

1. `originals/` — 10 originalnih fajlova izvezenih iz Claude Design-a. Otvaraju se dvoklikom u pregledaču. Ovde se vidi tačan izgled, sa fontom i interakcijama.
2. `screens/` — 123 raspakovana ekrana: čitljiv markup za implementaciju, po jedan fajl po artboard-u.
3. `tools/unpack-design.mjs` — skripta koja pravi `screens/` od `originals/`.
4. `PROMPTS.md` — promptovi kojima je dizajn napravljen.

## 2. Uvoz i ponovno raspakivanje

```
node context/design-reference/tools/unpack-design.mjs           # pravi screens/ ponovo (stari .html u screens/ se brišu)
node context/design-reference/tools/unpack-design.mjs --index   # isto + ispisuje indeks (tabela u odeljku 4)
```

Format „bundle" je spakovan u dva nivoa:

1. Spoljni HTML ima tri `<script type="__bundler/...">` bloka sa JSON-om:
   1. `manifest` je mapa `uuid → { mime, compressed, data }`, gde je `data` base64, a uz `compressed: true` i gzip.
   2. `page_order` je niz uuid-ova stranica, po redosledu artboard-a.
   3. `template` je HTML „platna" sa `<iframe title="09a Ticket detail — desktop — /app/tickets/TM-1042" width height>` po artboard-u.
2. Svaka stranica iz `page_order` je opet bundle istog formata:
   1. Njen `manifest` sadrži samo dc-runtime JS i Geist fontove (`woff2`).
   2. Njen `ext_resources` sadrži React 18 sa CDN-a.
   3. Njen `template` je stvarni ekran.
3. Skripta dekodira `Buffer.from(data, 'base64')` → `zlib.gunzipSync` (oba nivoa) i snima unutrašnji `template` kao `screens/{id}-{slug}.html`. Pri tome:
   1. uklanja `<script src="{uuid}">` (dc-runtime) i sve `@font-face` blokove (Geist se u aplikaciji učitava posebno);
   2. sve ostalo ostavlja netaknuto: `<helmet>` + `<style>`, markup i `<script type="text/x-dc">` sa logikom stanja ekrana.
4. Naziv fajla: id + slug svega iz naslova osim rute (npr. `09b-ticket-detail-desktop-assist-streaming.html`). Uređaj se određuje po širini: ≥ 1000px je desktop (1440), ostalo je mobilni (390).

## 3. Kako čitati `screens/` (dc sintaksa)

Ekrani su dc šabloni, a ne čist HTML. Otvoreni direktno u pregledaču izgledaju samo približno (bez fonta, ikonice bez `viewBox`-a, tabele razbijene). Za tačan izgled otvori odgovarajući fajl iz `originals/`.

| U markup-u                                   | Značenje                                                                                                 |
| -------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `<x-dc>`                                     | koren ekrana                                                                                             |
| `<helmet><style>…</style></helmet>`          | CSS ekrana (zajedničke klase + specifične za ekran)                                                      |
| `{{ ime }}`                                  | vrednost ili handler iz `renderVals()` u `<script type="text/x-dc">` na dnu fajla                        |
| `<sc-if value="{{ x }}">`                    | uslovni prikaz (otvoren meni, sheet, stanje)                                                             |
| `<sc-raw-table/thead/tbody/tr/th/td/select>` | obični `table`/`tr`/`td`/`select` (prefiks samo zaobilazi HTML parser)                                   |
| `sc-camel-view-box`                          | `viewBox` na SVG-u                                                                                       |
| `sc-camel-preserve-aspect-ratio`             | `preserveAspectRatio`                                                                                    |
| `sc-camel-on-click/-on-submit/-on-change`    | `onClick` / `onSubmit` / `onChange`                                                                      |
| `class Component extends DCLogic`            | stanje ekrana (npr. `menuOpen`, `sheetOpen`, `isStreaming`) — opisuje interakciju, ne prenosi se kao kod |

## 4. Indeks ekrana (123)

Ruta je preuzeta iz naslova artboard-a. Mobilni ekran bez rute nasleđuje rutu desktop parnjaka istog naziva. Ekrani 01–02 (dizajn sistem i logo), 15 (stanja), 20c/20d (CSAT stanja, ruta `/rate/:token`) i 37e–37h (500, maintenance) nemaju rutu u dizajnu.

<!-- INDEX:START -->

| ID  | Naziv                                                    | Uređaj  | Š × V       | Ruta                                                                  | Fajl                                                                  |
| --- | -------------------------------------------------------- | ------- | ----------- | --------------------------------------------------------------------- | --------------------------------------------------------------------- |
| 01a | Design system — Foundations                              | desktop | 1440 × 3240 | —                                                                     | `01a-design-system-foundations.html`                                  |
| 01b | Design system — Buttons & inputs                         | desktop | 1440 × 2160 | —                                                                     | `01b-design-system-buttons-and-inputs.html`                           |
| 01c | Design system — Badges, people & overlays                | desktop | 1440 × 2000 | —                                                                     | `01c-design-system-badges-people-and-overlays.html`                   |
| 01d | Design system — Data, feedback & ticket content          | desktop | 1440 × 2520 | —                                                                     | `01d-design-system-data-feedback-and-ticket-content.html`             |
| 02  | Logo                                                     | desktop | 1440 × 1640 | —                                                                     | `02-logo.html`                                                        |
| 03a | Landing                                                  | desktop | 1440 × 4600 | `/`                                                                   | `03a-landing-desktop.html`                                            |
| 03b | Landing                                                  | mobilni | 390 × 7600  | `/`                                                                   | `03b-landing-mobile.html`                                             |
| 04a | Login                                                    | desktop | 1440 × 940  | `/login`                                                              | `04a-login-desktop.html`                                              |
| 04b | Login                                                    | mobilni | 390 × 1720  | `/login`                                                              | `04b-login-mobile.html`                                               |
| 05a | Register                                                 | desktop | 1440 × 1160 | `/register`                                                           | `05a-register-desktop.html`                                           |
| 05b | Register                                                 | mobilni | 390 × 1480  | `/register`                                                           | `05b-register-mobile.html`                                            |
| 06a | Auth states                                              | desktop | 1440 × 1280 | `/verify-email · /forgot-password · /reset-password · /invite/:token` | `06a-auth-states-desktop.html`                                        |
| 06b | Auth states                                              | mobilni | 390 × 3260  | `/verify-email · /forgot-password · /reset-password · /invite/:token` | `06b-auth-states-mobile.html`                                         |
| 07a | Portal entry                                             | desktop | 1440 × 1100 | `/portal/taskmint`                                                    | `07a-portal-entry-desktop.html`                                       |
| 07b | Portal entry                                             | mobilni | 390 × 1760  | `/portal/taskmint`                                                    | `07b-portal-entry-mobile.html`                                        |
| 08a | Inbox                                                    | desktop | 1440 × 980  | `/app/inbox`                                                          | `08a-inbox-desktop.html`                                              |
| 08b | Inbox                                                    | mobilni | 390 × 844   | `/app/inbox`                                                          | `08b-inbox-mobile.html`                                               |
| 08c | Inbox — filters sheet                                    | mobilni | 390 × 844   | `/app/inbox`                                                          | `08c-inbox-mobile-filters-sheet.html`                                 |
| 09a | Ticket detail                                            | desktop | 1440 × 1320 | `/app/tickets/TM-1042`                                                | `09a-ticket-detail-desktop.html`                                      |
| 09b | Ticket detail — Assist streaming                         | desktop | 1440 × 1320 | `/app/tickets/TM-1042`                                                | `09b-ticket-detail-desktop-assist-streaming.html`                     |
| 09c | Ticket detail                                            | mobilni | 390 × 844   | `/app/tickets/TM-1042`                                                | `09c-ticket-detail-mobile.html`                                       |
| 09d | Ticket detail — properties sheet                         | mobilni | 390 × 844   | `/app/tickets/TM-1042`                                                | `09d-ticket-detail-mobile-properties-sheet.html`                      |
| 10a | Ticket detail · Free plan                                | desktop | 1440 × 1120 | `/app/tickets/PF-87`                                                  | `10a-ticket-detail-free-plan-desktop.html`                            |
| 10b | Ticket detail · Free plan                                | mobilni | 390 × 844   | `/app/tickets/PF-87`                                                  | `10b-ticket-detail-free-plan-mobile.html`                             |
| 11a | Notifications — dropdown                                 | desktop | 1440 × 980  | `/app/inbox`                                                          | `11a-notifications-desktop-dropdown.html`                             |
| 11b | Notifications                                            | mobilni | 390 × 844   | `/app/notifications`                                                  | `11b-notifications-mobile.html`                                       |
| 12a | Dashboard                                                | desktop | 1440 × 1420 | `/app/dashboard`                                                      | `12a-dashboard-desktop.html`                                          |
| 12b | Dashboard                                                | mobilni | 390 × 3000  | `/app/dashboard`                                                      | `12b-dashboard-mobile.html`                                           |
| 13a | Dashboard · Free plan                                    | desktop | 1440 × 900  | `/app/dashboard`                                                      | `13a-dashboard-free-plan-desktop.html`                                |
| 13b | Dashboard · Free plan                                    | mobilni | 390 × 1160  | `/app/dashboard`                                                      | `13b-dashboard-free-plan-mobile.html`                                 |
| 14a | New ticket — modal                                       | desktop | 1440 × 980  | `/app/tickets/new`                                                    | `14a-new-ticket-desktop-modal.html`                                   |
| 14b | New ticket — full screen                                 | mobilni | 390 × 844   | `/app/tickets/new`                                                    | `14b-new-ticket-mobile-full-screen.html`                              |
| 15a | States — empty, no results, loading, reconnecting, error | desktop | 1440 × 1560 | —                                                                     | `15a-states-desktop-empty-no-results-loading-reconnecting-error.html` |
| 15b | States                                                   | mobilni | 390 × 3100  | —                                                                     | `15b-states-mobile.html`                                              |
| 16a | Portal home · signed in                                  | desktop | 1440 × 1240 | `/portal/taskmint`                                                    | `16a-portal-home-signed-in-desktop.html`                              |
| 16b | Portal home · signed in                                  | mobilni | 390 × 2520  | `/portal/taskmint`                                                    | `16b-portal-home-signed-in-mobile.html`                               |
| 17a | My requests                                              | desktop | 1440 × 1040 | `/portal/taskmint/requests`                                           | `17a-my-requests-desktop.html`                                        |
| 17b | My requests                                              | mobilni | 390 × 1560  | `/portal/taskmint/requests`                                           | `17b-my-requests-mobile.html`                                         |
| 18a | Submit a request                                         | desktop | 1440 × 1420 | `/portal/taskmint/requests/new`                                       | `18a-submit-a-request-desktop.html`                                   |
| 18b | Submit a request                                         | mobilni | 390 × 1580  | `/portal/taskmint/requests/new`                                       | `18b-submit-a-request-mobile.html`                                    |
| 18c | Request sent                                             | desktop | 1440 × 920  | `/portal/taskmint/requests/new · success`                             | `18c-request-sent-desktop.html`                                       |
| 18d | Request sent                                             | mobilni | 390 × 1060  | `/portal/taskmint/requests/new · success`                             | `18d-request-sent-mobile.html`                                        |
| 19a | Request detail                                           | desktop | 1440 × 1160 | `/portal/taskmint/requests/TM-1042`                                   | `19a-request-detail-desktop.html`                                     |
| 19b | Request detail                                           | mobilni | 390 × 1960  | `/portal/taskmint/requests/TM-1042`                                   | `19b-request-detail-mobile.html`                                      |
| 20a | CSAT rating                                              | desktop | 1440 × 800  | `/rate/:token`                                                        | `20a-csat-rating-desktop.html`                                        |
| 20b | CSAT rating                                              | mobilni | 390 × 900   | `/rate/:token`                                                        | `20b-csat-rating-mobile.html`                                         |
| 20c | CSAT states — thank you · already rated · link expired   | desktop | 1440 × 620  | —                                                                     | `20c-csat-states-desktop-thank-you-already-rated-link-expired.html`   |
| 20d | CSAT states                                              | mobilni | 390 × 1760  | —                                                                     | `20d-csat-states-mobile.html`                                         |
| 21a | Help articles                                            | desktop | 1440 × 1320 | `/portal/taskmint/kb`                                                 | `21a-help-articles-desktop.html`                                      |
| 21b | Help articles                                            | mobilni | 390 × 1580  | `/portal/taskmint/kb`                                                 | `21b-help-articles-mobile.html`                                       |
| 21c | Search results                                           | desktop | 1440 × 1000 | `/portal/taskmint/kb?q=sso`                                           | `21c-search-results-desktop.html`                                     |
| 21d | Search results                                           | mobilni | 390 × 1380  | `/portal/taskmint/kb?q=sso`                                           | `21d-search-results-mobile.html`                                      |
| 21e | No results                                               | desktop | 1440 × 800  | `/portal/taskmint/kb?q=refund+in+crypto`                              | `21e-no-results-desktop.html`                                         |
| 21f | No results                                               | mobilni | 390 × 1000  | `/portal/taskmint/kb?q=refund+in+crypto`                              | `21f-no-results-mobile.html`                                          |
| 22a | Help article                                             | desktop | 1440 × 1780 | `/portal/taskmint/kb/link-existing-accounts-sso`                      | `22a-help-article-desktop.html`                                       |
| 22b | Help article                                             | mobilni | 390 × 2600  | `/portal/taskmint/kb/link-existing-accounts-sso`                      | `22b-help-article-mobile.html`                                        |
| 23a | Knowledge base · staff                                   | desktop | 1440 × 820  | `/app/kb`                                                             | `23a-knowledge-base-staff-desktop.html`                               |
| 23b | Knowledge base · staff                                   | mobilni | 390 × 844   | `/app/kb`                                                             | `23b-knowledge-base-staff-mobile.html`                                |
| 23c | Article editor                                           | desktop | 1440 × 1000 | `/app/kb/fix-account-not-linked-sso/edit`                             | `23c-article-editor-desktop.html`                                     |
| 23d | Article editor                                           | mobilni | 390 × 1780  | `/app/kb/fix-account-not-linked-sso/edit`                             | `23d-article-editor-mobile.html`                                      |
| 24a | Account settings · staff                                 | desktop | 1440 × 1960 | `/app/settings/account`                                               | `24a-account-settings-staff-desktop.html`                             |
| 24b | Account settings · staff                                 | mobilni | 390 × 2840  | `/app/settings/account`                                               | `24b-account-settings-staff-mobile.html`                              |
| 24c | Account settings · customer                              | desktop | 1440 × 1780 | `/portal/taskmint/account`                                            | `24c-account-settings-customer-desktop.html`                          |
| 24d | Account settings · customer                              | mobilni | 390 × 2340  | `/portal/taskmint/account`                                            | `24d-account-settings-customer-mobile.html`                           |
| 25a | Settings · General                                       | desktop | 1440 × 960  | `/app/settings/general`                                               | `25a-settings-general-desktop.html`                                   |
| 25b | Settings list                                            | mobilni | 390 × 844   | `/app/settings`                                                       | `25b-settings-list-mobile.html`                                       |
| 25c | Settings · General                                       | mobilni | 390 × 1200  | `/app/settings/general`                                               | `25c-settings-general-mobile.html`                                    |
| 26a | Members · team                                           | desktop | 1440 × 1040 | `/app/settings/members`                                               | `26a-members-team-desktop.html`                                       |
| 26b | Members · team                                           | mobilni | 390 × 1400  | `/app/settings/members`                                               | `26b-members-team-mobile.html`                                        |
| 26c | Invite people — modal                                    | desktop | 1440 × 1040 | `/app/settings/members/invite`                                        | `26c-invite-people-desktop-modal.html`                                |
| 26d | Invite people — full screen                              | mobilni | 390 × 844   | `/app/settings/members/invite`                                        | `26d-invite-people-mobile-full-screen.html`                           |
| 26e | Members · customers                                      | desktop | 1440 × 860  | `/app/settings/customers`                                             | `26e-members-customers-desktop.html`                                  |
| 26f | Members · customers                                      | mobilni | 390 × 1280  | `/app/settings/customers`                                             | `26f-members-customers-mobile.html`                                   |
| 26g | Remove member — confirm                                  | desktop | 1440 × 1040 | `/app/settings/members`                                               | `26g-remove-member-desktop-confirm.html`                              |
| 26h | Remove member — confirm                                  | mobilni | 390 × 844   | `/app/settings/members`                                               | `26h-remove-member-mobile-confirm.html`                               |
| 27a | Roles & permissions                                      | desktop | 1440 × 1240 | `/app/settings/roles`                                                 | `27a-roles-and-permissions-desktop.html`                              |
| 27b | Roles & permissions                                      | mobilni | 390 × 1260  | `/app/settings/roles`                                                 | `27b-roles-and-permissions-mobile.html`                               |
| 28a | SLA policies · Pro                                       | desktop | 1440 × 1220 | `/app/settings/sla`                                                   | `28a-sla-policies-pro-desktop.html`                                   |
| 28b | SLA policies · Pro                                       | mobilni | 390 × 1660  | `/app/settings/sla`                                                   | `28b-sla-policies-pro-mobile.html`                                    |
| 28c | SLA policies · Free                                      | desktop | 1440 × 860  | `/app/settings/sla`                                                   | `28c-sla-policies-free-desktop.html`                                  |
| 28d | SLA policies · Free                                      | mobilni | 390 × 900   | `/app/settings/sla`                                                   | `28d-sla-policies-free-mobile.html`                                   |
| 29a | Categories & tags                                        | desktop | 1440 × 1120 | `/app/settings/categories`                                            | `29a-categories-and-tags-desktop.html`                                |
| 29b | Categories & tags                                        | mobilni | 390 × 1360  | `/app/settings/categories`                                            | `29b-categories-and-tags-mobile.html`                                 |
| 30a | Billing · Pro                                            | desktop | 1440 × 1440 | `/app/settings/billing`                                               | `30a-billing-pro-desktop.html`                                        |
| 30b | Billing · Pro                                            | mobilni | 390 × 1740  | `/app/settings/billing`                                               | `30b-billing-pro-mobile.html`                                         |
| 30c | Billing · Free + upgrade                                 | desktop | 1440 × 1290 | `/app/settings/billing`                                               | `30c-billing-free-upgrade-desktop.html`                               |
| 30d | Billing · Free + upgrade                                 | mobilni | 390 × 1500  | `/app/settings/billing`                                               | `30d-billing-free-upgrade-mobile.html`                                |
| 30e | Billing · back from Stripe                               | desktop | 1440 × 980  | `/app/settings/billing?checkout=success`                              | `30e-billing-back-from-stripe-desktop.html`                           |
| 30f | Billing · back from Stripe                               | mobilni | 390 × 1090  | `/app/settings/billing?checkout=success`                              | `30f-billing-back-from-stripe-mobile.html`                            |
| 30g | Cancel subscription — confirm                            | desktop | 1440 × 1440 | `/app/settings/billing`                                               | `30g-cancel-subscription-desktop-confirm.html`                        |
| 30h | Cancel subscription — confirm                            | mobilni | 390 × 844   | `/app/settings/billing`                                               | `30h-cancel-subscription-mobile-confirm.html`                         |
| 31a | AI usage                                                 | desktop | 1440 × 1110 | `/app/settings/ai`                                                    | `31a-ai-usage-desktop.html`                                           |
| 31b | AI usage                                                 | mobilni | 390 × 1800  | `/app/settings/ai`                                                    | `31b-ai-usage-mobile.html`                                            |
| 31c | Daily AI limit reached · agent view                      | desktop | 1440 × 1320 | `/app/tickets/TM-1042`                                                | `31c-daily-ai-limit-reached-agent-view-desktop.html`                  |
| 31d | Daily AI limit reached · agent view                      | mobilni | 390 × 844   | `/app/tickets/TM-1042`                                                | `31d-daily-ai-limit-reached-agent-view-mobile.html`                   |
| 32a | Audit log · org                                          | desktop | 1440 × 860  | `/app/settings/audit`                                                 | `32a-audit-log-org-desktop.html`                                      |
| 32b | Audit log · org                                          | mobilni | 390 × 1560  | `/app/settings/audit`                                                 | `32b-audit-log-org-mobile.html`                                       |
| 33a | Platform overview                                        | desktop | 1440 × 1040 | `/admin`                                                              | `33a-platform-overview-desktop.html`                                  |
| 33b | Platform overview                                        | mobilni | 390 × 1580  | `/admin`                                                              | `33b-platform-overview-mobile.html`                                   |
| 34a | Organizations                                            | desktop | 1440 × 980  | `/admin/orgs`                                                         | `34a-organizations-desktop.html`                                      |
| 34b | Organizations                                            | mobilni | 390 × 1250  | `/admin/orgs`                                                         | `34b-organizations-mobile.html`                                       |
| 34c | Organization detail                                      | desktop | 1440 × 910  | `/admin/orgs/taskmint`                                                | `34c-organization-detail-desktop.html`                                |
| 34d | Organization detail                                      | mobilni | 390 × 1790  | `/admin/orgs/taskmint`                                                | `34d-organization-detail-mobile.html`                                 |
| 35a | Impersonation banner                                     | desktop | 1440 × 1100 | `/app/settings/members (as Jelena)`                                   | `35a-impersonation-banner-desktop.html`                               |
| 35b | Impersonation banner                                     | mobilni | 390 × 844   | `/app/settings/members (as Jelena)`                                   | `35b-impersonation-banner-mobile.html`                                |
| 36a | Global audit log                                         | desktop | 1440 × 820  | `/admin/audit`                                                        | `36a-global-audit-log-desktop.html`                                   |
| 36b | Global audit log                                         | mobilni | 390 × 1460  | `/admin/audit`                                                        | `36b-global-audit-log-mobile.html`                                    |
| 37a | 404 Not found                                            | desktop | 1440 × 760  | `any unknown route`                                                   | `37a-404-not-found-desktop.html`                                      |
| 37b | 404 Not found                                            | mobilni | 390 × 844   | `any unknown route`                                                   | `37b-404-not-found-mobile.html`                                       |
| 37c | 403 No permission                                        | desktop | 1440 × 800  | `/app/settings/billing as Agent`                                      | `37c-403-no-permission-desktop.html`                                  |
| 37d | 403 No permission                                        | mobilni | 390 × 844   | `/app/settings/billing as Agent`                                      | `37d-403-no-permission-mobile.html`                                   |
| 37e | 500 Something went wrong                                 | desktop | 1440 × 760  | —                                                                     | `37e-500-something-went-wrong-desktop.html`                           |
| 37f | 500 Something went wrong                                 | mobilni | 390 × 844   | —                                                                     | `37f-500-something-went-wrong-mobile.html`                            |
| 37g | Maintenance                                              | desktop | 1440 × 760  | —                                                                     | `37g-maintenance-desktop.html`                                        |
| 37h | Maintenance                                              | mobilni | 390 × 844   | —                                                                     | `37h-maintenance-mobile.html`                                         |
| 38a | Toasts · ticket assigned + network error                 | desktop | 1440 × 980  | `/app/inbox`                                                          | `38a-toasts-ticket-assigned-network-error-desktop.html`               |
| 38b | Toasts · ticket assigned + network error                 | mobilni | 390 × 844   | `/app/inbox`                                                          | `38b-toasts-ticket-assigned-network-error-mobile.html`                |
| 38c | Toast · settings saved                                   | desktop | 1440 × 960  | `/app/settings/general`                                               | `38c-toast-settings-saved-desktop.html`                               |
| 38d | Toast · settings saved                                   | mobilni | 390 × 1200  | `/app/settings/general`                                               | `38d-toast-settings-saved-mobile.html`                                |
| 38e | Dialog · delete article                                  | desktop | 1440 × 840  | `/app/kb`                                                             | `38e-dialog-delete-article-desktop.html`                              |
| 38f | Dialog · delete article                                  | mobilni | 390 × 844   | `/app/kb`                                                             | `38f-dialog-delete-article-mobile.html`                               |
| 39a | Demo mode pill + role switcher                           | desktop | 1440 × 980  | `/app/inbox`                                                          | `39a-demo-mode-pill-role-switcher-desktop.html`                       |
| 39b | Demo mode pill + role switcher                           | mobilni | 390 × 844   | `/app/inbox`                                                          | `39b-demo-mode-pill-role-switcher-mobile.html`                        |

<!-- INDEX:END -->

## 5. Paleta

### 5.1 Potvrda tokena iz overview pogl. 26

Sve vrednosti iz pogl. 26 postoje u dizajnu (01a „Foundations") i poklapaju se 1:1:

1. 60/30/10: `bg #ECEBE6` · `text/dark #2A2D34` · `primary #2F5CFF` (beli tekst).
2. Pomoćni tokeni: `surface #FAFAF8`, `surface-sunken #E3E2DC`, `border #D6D4CD`, `text-muted #5F636B`, `primary-hover #2449D8`, `primary-text #2448D8`, focus ring 2px `#2F5CFF` + 2px offset.
3. Semantičke (solid / text / soft): success `#1E7F4F / #17663F / #DCF0E5`, warning `#D99A0B / #8A5A00 / #FCEFD2`, danger `#D93636 / #B42318 / #FBE3E1`, info `#2F5CFF / #1F4FB8 / #E1E9FB`.
4. Grafikoni, ovim redom: `#2F5CFF` blue, `#12A594` teal, `#E5A00D` amber, `#E5604D` coral, `#7C5CFF` violet, `#5F636B` slate.
5. Pravilo iz dizajna: plavi tekst na pozadini uvek je `primary-text`, a sam akcenat `#2F5CFF` kao tekst ide samo za ≥ 24px i ikonice (kontrast 4.30:1). Bedževi koriste soft pozadinu + text nijansu, a solid nijansa je samo za tačke, ikonice i progress.

### 5.2 Dodatne boje (nisu u pogl. 26) — postaju tokeni

| Boja                              | Uloga u dizajnu                                                                                                      | Predlog tokena                                        |
| --------------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `#FFFFFF`                         | tekst na primary/danger, ručica switch-a, poruka u znaku logotipa                                                    | `white`                                               |
| `#4A4E56`                         | jači sekundarni tekst: On hold bedž, SLA on track, `.count`, neaktivno dugme u seg kontroli, `.part`                 | `text-subtle`                                         |
| `#6B6F77`                         | placeholder, tekst disabled dugmeta, dani van meseca u kalendaru                                                     | `text-placeholder`                                    |
| `#8B8F96`                         | ivica checkbox/radio, ugašen switch, hover ivica kartica (`.tcard`, `.thumb`, `.rate`), tačka On hold, Low prioritet | `border-strong`                                       |
| `#B9BCC4`                         | tekst sidebar stavki (idle), isprekidana ivica (`.aisug`, `.dropz`), disabled+checked switch                         | `sidebar-text` (+ `border-dashed`)                    |
| `#9EA2AA`                         | brojači i labele grupa u sidebar-u (`.nav .n`, `.nav-lbl`)                                                           | `sidebar-muted`                                       |
| `#33363E`                         | hover stavke u sidebar-u, org switcher-a i korisnika                                                                 | `sidebar-hover`                                       |
| `#3B3F48`                         | aktivna stavka sidebar-a, ivica org switcher-a i razdelnik u sidebar-u                                               | `sidebar-active` (+ `sidebar-border`)                 |
| `#E8EDFC`                         | izabran red tabele, bulk traka, nepročitana notifikacija, izabrana rola                                              | `selected`                                            |
| `#F1F4FD`                         | nepročitana notifikacija (varijanta u 08–11)                                                                         | `unread` (ili spojiti sa `selected`, vidi napomenu 1) |
| `#C9D6F4`                         | ivica uključenog filter čipa (`.fchip.on`, `.optchip[aria-pressed]`)                                                 | `info-border`                                         |
| `#FBF3DF` / `#EBD9A8` / `#7A5200` | interna beleška i kompozer u režimu beleške: pozadina / ivica / naslov                                               | `note-bg` / `note-border` / `note-text`               |
| `#F3E6C4`                         | seg kontrola (Public reply / Internal note) unutar kompozera beleške                                                 | `note-sunken`                                         |
| `#912018`                         | hover destruktivnog dugmeta                                                                                          | `danger-hover`                                        |
| `#C9C7C0`                         | ivica disabled checkbox-a i radio-a                                                                                  | `border-disabled`                                     |
| `#F2CBC7`                         | ivica greške na prilogu i u danger kartici                                                                           | `danger-border`                                       |
| `#F1DDB0` / `#C3E3D1`             | ivica warning / success soft površine (banner, uzorak u 01a)                                                         | `warning-border` / `success-border`                   |
| `#6D4AFF` / `#ECE8FF` / `#4F2FD6` | status **New**: tačka / pozadina / tekst; `#6D4AFF` je i traka „Platform admin" (`.pstrip`)                          | `violet` / `violet-soft` / `violet-text`              |
| `#0E6B5F`                         | „viewing" indikator, tekst teal avatara, pločica org                                                                 | `teal-text`                                           |
| `#7FD1A6`                         | ikonice kvačica na tamnoj sekciji landing-a                                                                          | `success-on-dark`                                     |
| `#0E7C6F`                         | **pločica organizacije Taskmint** (jedina nova boja među pločicama)                                                  | `tile-teal`                                           |

Avatari (inicijali), `.c-*` klase (pozadina / tekst):

| Klasa      | Pozadina  | Tekst     | Predlog tokena                        |
| ---------- | --------- | --------- | ------------------------------------- |
| `c-blue`   | `#DCE4FF` | `#1F3FA8` | `avatar-blue-bg` / `avatar-blue-text` |
| `c-teal`   | `#D3EFEA` | `#0E6B5F` | `avatar-teal-*`                       |
| `c-amber`  | `#F6E4C6` | `#7A4E00` | `avatar-amber-*`                      |
| `c-coral`  | `#F8DCD7` | `#9A2E1F` | `avatar-coral-*`                      |
| `c-violet` | `#ECE8FF` | `#4F2FD6` | `avatar-violet-*` (= New bedž)        |
| `c-gray`   | `#E3E2DC` | `#2A2D34` | `surface-sunken` + `text`             |

Pločice organizacija (`.tile`, bela slova na punoj boji) koriste ove boje: `#0E7C6F` Taskmint, `#8A5A00` Nordhaus, `#4F2FD6` Pixelforge, a ostale org u admin ekranima `#0E6B5F`, `#1F3FA8`, `#7A4E00`, `#9A2E1F`, `#B42318`, `#2A2D34`, `#5F636B`. Sve osim `#0E7C6F` su već tokeni (tekst nijanse avatara i semantike). Predlog: paleta `tile-*` od tih 10 boja, a boja se bira deterministički iz `orgId`.

Prozirne boje:

1. `rgba(42,45,52,0.45)` — scrim ispod modala i sheet-a (`scrim`).
2. `rgba(42,45,52,0.55)` — maska pri sečenju avatara.
3. `rgba(236,235,230,0.72)` — veo preko zaključanog (Pro) sadržaja (`.upsell`).
4. `rgba(42,45,52,0.06/0.08/0.10/0.12/0.16)` — samo u senkama (odeljak 7).
5. `rgba(30,127,79,.45→0)` — pulsiranje „live" tačke.

Napomene:

1. `#F1F4FD` i `#E8EDFC` su obe „nepročitano / izabrano". Predlog: jedan token `selected` (`#E8EDFC`), a odluka pada u 01-01.
2. Spec 00-01 navodi `#3B3F48` i `#9EA2AA` kao boje pločica organizacija. U dizajnu su to boje **sidebar-a** (aktivna stavka i prigušen tekst), a pločice su gore navedene.
3. Uzorci iz 01a koji nisu UI boje: `#C9C7C0` i `#912018` su samo stanja; ostale retke vrednosti su obuhvaćene tabelom.

### 5.3 Statusi, prioriteti, SLA (tačne vrednosti iz 01c)

| Status  | Tačka     | Pozadina  | Tekst     |
| ------- | --------- | --------- | --------- |
| New     | `#6D4AFF` | `#ECE8FF` | `#4F2FD6` |
| Open    | `#2F5CFF` | `#E1E9FB` | `#1F4FB8` |
| Pending | `#D99A0B` | `#FCEFD2` | `#8A5A00` |
| On hold | `#8B8F96` | `#E3E2DC` | `#4A4E56` |
| Solved  | `#1E7F4F` | `#DCF0E5` | `#17663F` |
| Closed  | `#2A2D34` | `#D6D4CD` | `#2A2D34` |

1. Prioritet je ikonica sa stubićima (`.prio`): Low `#8B8F96`, Medium `#2F5CFF`, High `#D99A0B`, Urgent `#D93636` (Urgent menja oblik). Labela se uvek prikazuje u tabeli, a u gustim listama ostaje samo ikonica + tooltip.
2. SLA bedž sa satom:
   1. on track — `.sla-ok`: providno, `#4A4E56`, inset ivica `#D6D4CD`;
   2. at risk — `.sla-risk`: warning soft;
   3. breached — `.sla-breach`: danger soft;
   4. met — `.sla-met`: success soft;
   5. paused — `.sla-pause`: providno, muted.
3. Role su outline bedževi, planovi „Free/Pro" su čip, a tagovi sunken čipovi.

## 6. Tipografija

Font **Geist**, fallback `ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif`. Kod (KB, editor) koristi `ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace`. App koristi body od 14px, a landing i portal 16px. `tabular-nums` (`.tnum`) se koristi za ID-jeve, tajmere, brojače i brojeve u tabelama. Minimalna veličina je 12px.

| Token         | Desktop (size / line · weight · tracking) | Mobilni 390         | Upotreba                         |
| ------------- | ----------------------------------------- | ------------------- | -------------------------------- |
| display       | 56 / 60 · 600 · −3%                       | 36 / 40 · 600 · −3% | landing hero                     |
| heading-xl    | 36 / 44 · 600 · −2%                       | 28 / 34 · 600 · −2% | naslovi sekcija landing-a        |
| page-title    | 24 / 32 · 600 · −1%                       | 22 / 28 · 600       | naslov stranice u app-u          |
| section-title | 18 / 26 · 600                             | 18 / 26 · 600       | paneli, modali, kartice          |
| subsection    | 15 / 22 · 600                             | 15 / 22 · 600       | labele grupa, naslovi kartica    |
| body-lg       | 16 / 24 · 400                             | 16 / 24 · 400       | landing, auth uvod               |
| body          | 14 / 20 · 400·500                         | 15 / 22 · 400       | podrazumevano u app-u            |
| small         | 13 / 18 · 400                             | 13 / 18 · 400       | meta, ćelije tabele, hint        |
| label         | 12 / 16 · 500                             | 12 / 16 · 500       | bedževi, opisi, zaglavlja tabela |

Dodatne veličine iz ekrana:

1. KPI vrednost: 30/36 · 600 · −2% (mobilni 24/30).
2. Naslov u mobilnom top baru, sheet-u i nalogu: 17/24 · 600.
3. Portal: `ph1` 30/38 · 600 · −2% (mobilni 26/32), `ph2` 20/28 · 600 · −1%.
4. Portal tekst članka (`.prose`): 17/28, h2 22/30 (mobilni 16/26, h2 20/28).
5. KB editor (`.edoc`): 16/26, h2 21/28. Naslov članka (`.stitle`) 28/36 · −2% (mobilni 22/30).
6. Wordmark (`.wm`): 600, −3.5%, line-height 1.

Težine su 400, 500 i 600 (700 se javlja samo izuzetno i ne uvodi se kao token). Tracking: −0.01em, −0.02em, −0.03em i −0.035em (wordmark).

## 7. Radijusi, senke, spacing, z-index

Radijusi (pravilo: nikad oštro, nikad pill osim avatara i tačaka):

| Vrednost        | Gde                                                                                                             | Predlog tokena                                                |
| --------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------- |
| 4px             | bedževi, čipovi, `kbd`, checkbox, unutrašnje dugme seg kontrole, skeleton                                       | `radius-sm`                                                   |
| 6px             | dugmad, inputi, seg kontrola, nav stavke                                                                        | `radius-md`                                                   |
| 10px            | kartice, modali, popoveri, toast, kompozer, beleška; sheet `10px 10px 0 0`                                      | `radius-lg`                                                   |
| 50%             | avatari, tačke, presence                                                                                        | `radius-full`                                                 |
| 8px             | ikonice-pločice 36px (`.ico`, `.ico2`), thumbnail priloga, `.rcard`, `.callout`, `.att`, toolbar editora, `pre` | `radius-md2` (predlog — odlučiti u 01-01)                     |
| 12px            | velika ikonica sistemskih ekrana 48px (`.etile`)                                                                | `radius-xl`                                                   |
| 2px / 3px / 5px | ručica sheet-a, progress, legenda; ručica switch-a i `mark`; telo switch-a                                      | dekorativno, predlog `radius-xs` (2px) + izuzeci u komponenti |
| 11px / 14px     | app ikonica logotipa (48px), logo org u General podešavanjima (56px)                                            | razmerno veličini, izuzetak                                   |

Senke (samo popoveri i modali, inače bordure):

1. Elevation 1, popover/meni/toast: `0 1px 2px rgba(42,45,52,0.06), 0 6px 16px rgba(42,45,52,0.08)`.
2. Elevation 2, modal: `0 2px 6px rgba(42,45,52,0.08), 0 20px 48px rgba(42,45,52,0.16)`.
3. Sheet (mobilni): `0 -2px 6px rgba(42,45,52,0.08)`.
4. Prilog u threadu, sitno izdizanje: `0 1px 2px rgba(42,45,52,0.12)`.
5. Mockup na landing-u: `0 1px 2px …0.06, 0 24px 56px …0.10` (samo landing).
6. „Prsten" senke (nisu elevation):
   1. `inset 0 0 0 1px #D6D4CD` — outline čip/bedž;
   2. `inset 0 0 0 1px #2F5CFF` — izabrana kartica;
   3. `0 0 0 2px #FAFAF8` — razmak oko avatara u steku i brojača.

Spacing: baza je 4px, skala 4 · 8 · 12 · 16 · 24 · 32 · 48 · 64 · 96. Red tabele u app-u je 40px (spec 01a), a u inbox tabeli 52px. Touch meta na mobilnom je min 44px.

Z-index slojevi:

1. 2 — sticky toolbar editora.
2. 5 — donja traka portala.
3. 20 — padajući meni perioda.
4. 30 — popoveri (notifikacije, demo role).
5. 40 — overlay/modal/sheet.
6. 44/45 — mobilni pun ekran (notifikacije, role).
7. 50 — toast-ovi.
8. 60 — okvir impersonacije.

Animacije:

1. `dvblink` 1.2s — tri tačke kucanja.
2. `dvpulse` 1.6s — skeleton.
3. `dvspin` .8s — spinner.
4. `dvcaret` 1s — kursor pri AI streaming-u.
5. `dvlive` 2s — živa tačka.
6. Prelazi: `opacity .1s` (tooltip grafikona), `left .15s` (switch).

## 8. Breakpoint-i i visine kontrola

Media query-ji:

1. `max-width: 720px` — **glavni prelaz na mobilni** (118 ekrana). Ispod njega:
   1. tabele postaju kartice;
   2. modal ide na pun ekran (`.ovl` bez paddinga), osim confirm dijaloga (`.ovl.cf`);
   3. notifikacije prelaze na pun ekran;
   4. dugmad dobijaju min 44px, a inputi 44px.
2. `max-width: 860px` / `min-width: 861px` — portal: dve kolone (`.cols2`, 1fr + 320px) prelaze u jednu, a bočni blok menja redosled (`.side-first`).
3. `min-width: 721px and max-width: 1180px` — KB editor i nalog na tablet širini.
4. `max-width: 960px` i `max-width: 1180px` — samo landing (mockup i grid).
5. Tailwind (mobile-first), odluka vlasnika od 27.12.2026. (uvedeno u 00-05): osnovno = mobilni, a `md` = 721px (sve što je u dizajnu „> 720"), `lg` = 861px (portal), `xl` = 961px i `2xl` = 1181px (landing). `sm` ne postoji.

Visine kontrola (desktop → mobilni ≤ 720):

| Kontrola                                                   | App                        | Portal (`.pt`) |
| ---------------------------------------------------------- | -------------------------- | -------------- |
| Dugme `btn` (md)                                           | 36 → min 44                | 40 → 44        |
| `btn-sm`                                                   | 30 → min 40                | 34 → 40        |
| `btn-lg`                                                   | 44                         | 48             |
| `btn-icon`                                                 | 36 × 36 (sm 30)            | 40 × 40        |
| Input / select                                             | 36 → 44                    | 44             |
| Textarea                                                   | min 96                     | min 140        |
| Tag input (`.tagbox`)                                      | min 36 → 44                | —              |
| Bedž / čip                                                 | 22                         | bedž 26        |
| Čip svojstva (`prochip`)                                   | 20                         | —              |
| Brojač (`.count`)                                          | 18                         | —              |
| `kbd`                                                      | 20                         | —              |
| Seg kontrola (dugme)                                       | 28 (+2px padding)          | —              |
| Tab                                                        | 40                         | —              |
| Filter čip `fchip` / paginacija `pg` / toolbar dugme `tbb` | 30 / 32 / 32               | —              |
| Pogled čip `vchip` / opcija u sheet-u `optchip`            | min 40                     | —              |
| Ikonično dugme top bara (mobilni `.ib`)                    | 44 × 44                    | —              |
| Checkbox / radio                                           | 16                         | —              |
| Switch                                                     | 34 × 20                    | —              |
| Nav stavka sidebar-a / org switcher                        | 34 / 36                    | —              |
| Top bar / mobilni top bar / mobilni tab bar                | 56 / 56 / 64               | —              |
| Zaglavlje tabele / red tabele                              | 36 / 52 (tabela učinka 56) | —              |
| Avatar                                                     | 20 · 24 · 28 · 32 · 40     | —              |

Raspored:

1. Sidebar je širok 232, panel svojstava tiketa 340, a meni podešavanja 220.
2. Sadržaj podešavanja ide do 960.
3. Portal je širok do 1040, a landing do 1264 (padding 32 → 16 na mobilnom).
4. Panel notifikacija je širok 420, a toast-ovi 380 (dole desno; na mobilnom gore).
5. Ikonice su 16px sa stroke 1.5, inline SVG `viewBox 0 0 16 16`.

## 9. Inventar zajedničkih klasa i komponenti (osnova za 01-01)

Jezgro (svi ekrani; app shell u 108 ekrana, podešavanja u ~60, portal u 24) — klase po grupama:

1. **Osnova:**
   1. `.dv` — koren: font, boja, 14/20;
   2. `.tnum` — tabularni brojevi;
   3. `.muted`;
   4. `.sr` — samo za čitače ekrana;
   5. `.wm` — wordmark;
   6. `.card` — surface + border + 10px;
   7. `.use` / `.sec-h` — sitne labele;
   8. `.kbd` — taster prečice.
2. **Dugmad:**
   1. `.btn` + `-primary`, `-secondary`, `-ghost`, `-danger`, `-link`;
   2. veličine `-sm`, `-lg`, `-icon`, `-block`;
   3. disabled → sunken + muted;
   4. loading zadržava širinu, a labela postaje glagol („Sending…");
   5. focus 2px ring + 2px offset.
3. **Forme:**
   1. `.field` — kolona: labela, kontrola, hint;
   2. `.label`, `.opt` (Optional), `.hint` — greška zamenjuje hint;
   3. `.input` (+ `textarea.input`);
   4. `.selw` — native select sa chevron-om;
   5. `.cb` + `.box` — checkbox sa SVG kvačicom i `is-mixed`;
   6. `.rd` — radio;
   7. `.sw` + `.swrow` — switch sa opisom;
   8. `.rcard` — radio kartica;
   9. `.tagbox` — tagovi + input;
   10. `.dropz` — drop zona;
   11. range (accent primary);
   12. kalendar (`.day`, nedelja počinje ponedeljkom).
4. **Bedževi i čipovi:**
   1. `.badge` + `.dot`;
   2. statusi `.s-new/-open/-pending/-hold/-solved/-closed`;
   3. SLA `.sla-ok/-risk/-breach/-met/-pause`;
   4. `.prio` — stubići;
   5. `.chip` (sunken), `.chip-out` (outline), `.chip-dark`;
   6. `.prochip` — „Pro";
   7. `.count`;
   8. `.part` — deo/grupa;
   9. `.mention` — @ime u belešci;
   10. `mark` — pogodak pretrage;
   11. `.demopill` — „Demo mode".
5. **Ljudi i prisustvo:**
   1. `.av` + `.av20/24/28/32/40` + boje `.c-*`;
   2. `.pres` + `.on`/`.away` — presence tačka;
   3. `.stack` — preklopljeni avatari, −6px;
   4. `.viewing` — „Marko i Stefan gledaju";
   5. `.typing` — tri tačke;
   6. `.livedot`;
   7. `.tile` — pločica organizacije, inicijal na boji.
6. **Navigacija:**
   1. `.seg` — segmentirana kontrola: Public reply / Internal note, EN/SR;
   2. `.tabs` + `.tab` — podvučen aktivni tab 2px primary;
   3. app shell:
      1. `.app` — omotač;
      2. `.side` — sidebar na antracitu;
      3. `.side-logo`;
      4. `.orgsw` — org switcher;
      5. `.nav` + `.n` (brojač) + `.nav-lbl`;
      6. `.me` — korisnik na dnu;
      7. `.main` — glavna kolona;
      8. `.top` — top bar;
      9. `.gsearch` — globalna pretraga sa `/`;
      10. `.nbadge` — brojač na zvoncu;
      11. `.avbtn`;
      12. `.content` + `.pad`;
      13. `.ph` — zaglavlje stranice;
   4. mobilni shell: `.mtop`, `.ib`, `.tabbar` + `.tab-i`;
   5. ostalo:
      1. `.crumb` — breadcrumb;
      2. `.setnav` + `.sgrid` + `.sstack` — podešavanja;
      3. portal: `.phead`, `.plink`, `.ptab`;
      4. KB: `.cat`, `.toc`;
      5. `.pg` — paginacija.
7. **Overlay-i:**
   1. `.ovl` + `.modal` + `.mhead` + `.mfoot`;
   2. `.ovl.cf` — confirm dijalog i na mobilnom;
   3. `.pop` — popover/meni, elevation 1;
   4. sheet: `.sheetwrap`, `.sheet`, `.handle`, `.sheet-h`, `.sheet-b`, `.sheet-f`;
   5. `.optchip` — opcija u sheet-u;
   6. notifikacije: `.npanel`, `.nhead`, `.nlist`, `.ngroup`, `.nitem` (`.unread`), `.nic`, `.nbody`, `.udot`, `.nfoot`;
   7. `.toast` + `.toasts`;
   8. `.tip` — tooltip grafikona;
   9. `.rng` — izbor perioda;
   10. `.rolepop` + `.rolebtn` — demo prekidač role.
8. **Tabele i liste:**
   1. `.tbl` + `.tr` + `.th` + `.td` + `.subj` — CSS grid tabela inboxa sa stanjima hover/`.sel`/`.unread`;
   2. `.mx` — prava `<table>` za matricu permisija i audit;
   3. `.ptbl` — tabela učinka agenata;
   4. `.tcard` — kartica tiketa na mobilnom;
   5. `.prow` / `.plist` — redovi u portalu;
   6. `.bulk` — traka za masovne akcije;
   7. `.fchip` — filter čip sa `.k` ključem;
   8. `.vchip` — predefinisani pogled;
   9. prazna stanja;
   10. `.sk` — skeleton.
9. **Tiket:**
   1. `.tk` / `.tk-head` / `.tk-side` — raspored detalja;
   2. `.thread` + `.thread-msg` + `.msg-h` + `.msg-b`;
   3. `.sys` — sistemski događaj u threadu;
   4. `.note` + `.note-h` — interna beleška: topla boja + katanac;
   5. `.composer` (`.internal`) + `.c-top` + `.c-text` + `.c-bot`, u omotaču `.cwrap`;
   6. `.assist` + `.assist-h` + `.assist-b` — AI blok sa labelom „Assist";
   7. `.aisug` — AI predlog kategorije/prioriteta, isprekidan okvir;
   8. `.caret` — streaming;
   9. `.thumbs` + `.thumb` + `.thumb-img` — prilozi;
   10. `.kv` — svojstva dt/dd;
   11. `.pick` — izbor vrednosti u panelu;
   12. `.side-sec`;
   13. `.tl` — timeline aktivnosti;
   14. `.lockrow` — Pro-zaključano;
   15. portal: `.cmsg`.
10. **Dashboard i grafikoni:**
    1. `.kpis` + `.kpi` + `.delta` (`.up-good`/`.down-good`/`.bad`);
    2. `.chart-h`, `.legend` + `.lkey`;
    3. `.hit` / `.xh` — hover grafikona;
    4. `.bar`;
    5. `.hbar` — horizontalni bar;
    6. `.cols` / `.col` / `.collbl` — kolone;
    7. `.abar` / `.ubar` / `.dcols` — AI usage;
    8. `.g3` / `.span2` / `.ccard`;
    9. `.dgrid`;
    10. zaključano: `.locked` + `.ghost` + `.gc` + `.upsell`.
11. **Portal i baza znanja:**
    1. `.pt` — veće kontrole;
    2. `.pwrap`, `.ph1`, `.ph2`;
    3. `.grid3`, `.cols2`, `.kbgrid`;
    4. `.artc` — kartica članka;
    5. `.att` (+ `.err`) + `.atth` + `.prog` — prilog sa uploadom;
    6. `.rate` — CSAT 1–5;
    7. `.prose` — članak;
    8. `.callout`.
12. **KB editor:**
    1. `.ebar`;
    2. `.tb` + `.tbb` + `.tbsep` — toolbar;
    3. `.edoc`, `.eimg` + `.eimg-tools`;
    4. `.stitle`.
13. **Nalog:**
    1. `.acct`, `.acct-h`, `.acct-b`, `.acct-f`;
    2. `.crop` + `.stage` + `.mask` + `.prev` — sečenje avatara;
    3. `.sess` + `.ico2` — aktivne sesije.
14. **Sistemski ekrani i trake:**
    1. `.sysw` + `.syscard` + `.etile` — 404/403/500/maintenance;
    2. `.pstrip` — traka „Platform admin";
    3. `.imp` + `.impframe` — impersonacija: crvena traka + okvir;
    4. `.note-i` — info napomena;
    5. `.mtt`.
15. **Responzivni pomoćnici:** `.d-only` (samo desktop), `.m-flex` / `.m-block` / `.m-only` (samo mobilni), `.hide-m`.
16. **Landing:**
    1. `.wrap`, `.sec`, `.eyebrow`, `.h1`, `.h2`, `.lead`;
    2. `.navlink`;
    3. `.ico`;
    4. `.grid-auto3/-steps/-plans/-roles`;
    5. `.feat`;
    6. `.mk-*` — mockup inboxa u hero sekciji.

Pravila iz dizajna:

1. Bez fiksnih širina na dugmadi, tabovima i zaglavljima, jer je SR 20–30% duži.
2. Jedna primarna akcija po prikazu.
3. Ikonično dugme uvek ima `aria-label` + tooltip.
4. Esc i klik na scrim zatvaraju modal, a fokus se vraća na okidač.
5. Na mobilnom meniji i bočni paneli postaju bottom sheet.
6. Toast-ovi su dole desno na desktopu, a gore na mobilnom.
7. AI ima jednu ikonicu („Assist", olovka koja piše) i nikad ne šalje sam.

## 10. Logo

1. Izabrana je opcija **A · Bubble**: oblačić sa jednom linijom poruke + wordmark `deskvio` (uvek malim slovima, Geist 600, tracking −3.5%). U tekstu se piše „Deskvio".
2. Znak (`viewBox="0 0 24 24"`):

```html
<svg viewBox="0 0 24 24" aria-hidden="true">
  <path d="M7 3h10a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5h-7l-5 4v-4.4A5 5 0 0 1 2 13V8a5 5 0 0 1 5-5z" fill="#2F5CFF"/>
  <rect x="7" y="9.25" width="10" height="2.5" rx="1.25" fill="#FFFFFF"/>
</svg>
```

3. Na svetloj i tamnoj podlozi znak ostaje plav, a linija bela. Wordmark je `#2A2D34` na svetlom i `#FAFAF8` na tamnom (sidebar).
4. Veličine (izmerene na ekranima; gde se tabla 02 razlikuje, važe ekrani):
   1. landing header (03a) — znak 24 + wordmark 20;
   2. sidebar (08a, 25a) i admin (33b) — znak 20 + wordmark 16;
   3. auth stranice (04a) i landing footer — znak 22 + wordmark 18;
   4. portal footer „Powered by" (07a, 16a) — znak 16 + wordmark 14;
   5. favicon — 16 (samo znak);
   6. app ikonica — znak 30 na `#2A2D34` pločici 48 × 48, radius 11.
5. Pravila:
   1. slobodan prostor je pola visine znaka sa svake strane;
   2. minimalno 16px (lockup i sam znak);
   3. zabranjeni su plavi wordmark, outline znak, druge težine, gradijenti i efekti.
6. Opcije B (Ticket) i C (d-bubble) postoje u 02 samo kao odbačene alternative.

## 11. Šta dizajn ne pokriva i placeholder linkovi

Nije dizajnirano (rešava se u feature-u po postojećim obrascima, uz pitanje vlasniku ako nije očigledno):

1. Email šabloni (verifikacija, reset, pozivnica, dodela, novi odgovor, SLA breached, CSAT, potvrda tiketa — overview pogl. 21).
2. Login greška „email nije verifikovan" (`AUTH_EMAIL_NOT_VERIFIED` + ponovno slanje). Postoji samo 06.1 „Check your email" posle registracije.
3. Poruka „Demo upload limit reached" (pogl. 27, stavka 8) i rate-limit (429) poruke van lockout-a.
4. Potvrda brisanja tiketa. Postoji samo opšti confirm obrazac (01c) i brisanje članka (38e).
5. Stranica registracije korisnika portala kao zaseban ekran. 05 pokriva oba puta registracije, a 07 je ulaz u portal.
6. Otvoreno stanje org switcher-a, menija naloga i mobilnog „More". Odlučeno u 01-02 (overview pogl. 25.1).

Interni linkovi su placeholder-i i u implementaciji postaju TanStack `Link` ka ruti iz indeksa:

1. `*.dc.html` su nazivi dizajn fajlova:
   1. `Landing` → `/`;
   2. `Login` → `/login`;
   3. `Register` → `/register`;
   4. `AuthStates` → `/verify-email`…;
   5. `Portal` / `PortalHome` → `/portal/$slug`;
   6. `PortalTickets` → `/requests`;
   7. `SubmitTicket` → `/requests/new`;
   8. `PortalTicket` → `/requests/$number`;
   9. `PortalProfile` → `/account`;
   10. `KbBrowse` / `KbResults` / `KbArticle` → `/portal/$slug/kb…`;
   11. `Inbox` → `/app/inbox`;
   12. `Ticket` → `/app/tickets/$number`;
   13. `Dashboard` / `DashboardFree` → `/app/dashboard`;
   14. `KbAdmin` / `KbEditor` → `/app/kb…`;
   15. `SettingsStaff` → `/app/settings/account`;
   16. `SettingsIndexMobile` → `/app/settings`;
   17. `Settings*` → `/app/settings/*`;
   18. `PlatformOverview` / `PlatformOrgs` / `PlatformOrgDetail` / `PlatformAudit` → `/admin…`;
   19. `Impersonation` → pokretanje impersonacije.
2. `#…` sidrišta su mrtvi linkovi:
   1. `#mine` (→ `/app/inbox?view=mine`), `#more` (→ bottom sheet), `#kb`, `#inbox`, `#settings`, `#analytics`, `#notifications`;
   2. `#customer`, `#TM-0988`…, `#PF-61`…;
   3. `#att1`, `#pdf`, `#*.png`;
   4. `#browse`, `#new-customer`, `#notification-settings`;
   5. `#privacy`, `#terms`, `#status`;
   6. `#stripe`, `#stripe-portal`;
   7. `#history`, `#platform-settings`, `#request-upgrade`;
   8. `#forgot`, `#decline`, `#workspace`, `#invite`;
   9. `#admin`, `#agent`, `#supervisor`, `#superadmin` (demo dugmad).
      Na landing-u su `#features`, `#pricing`, `#demo` i `#top` prava sidrišta.
3. Spoljni linkovi:
   1. `https://miroslavjovic.com/` (footer landing-a);
   2. `mailto:` adrese iz demo podataka;
   3. `mailto:support@deskvio.app`.

## 12. Odstupanja dizajna od overview-a (važi overview)

Dizajn je mestimično dodao funkcionalnost ili brojeve kojih nema u overview-u (ni u `PROMPTS.md`). Po AGENTS.md (pravila 2–4) **izgled se uzima iz dizajna, a sadržaj i ponašanje iz overview-a**.

**Odluka vlasnika (ponedeljak, 07.12.2026.): sve stavke ispod ostaju po overview-u.** Tekstovi u UI-ju (cena, limiti, domen, dozvoljeni fajlovi) se pišu prema overview-u. Elementi koji postoje samo u dizajnu se ne implementiraju.

1. **Cena:** dizajn (03, 13a, 30a–d) — „$15 per agent / month" (npr. „6 agents × $15"), Pro „10,000 AI requests / month". Overview pogl. 7.3 — Pro je **$29 / mesec po organizaciji**, a AI limiti su po danu (pogl. 19.3).
2. **Domen:** dizajn — `deskvio.app` (`support@`, `no-reply@`, `status.`, `deskvio.app/portal/…`). Overview — `getdeskvio.com`.
3. **Prilozi:** dizajn:
   1. agent: „up to 25 MB each" (14a);
   2. portal: „PNG, JPG, PDF or TXT · up to 10 MB · max 5" (18);
   3. avatar: „JPG or PNG up to 5 MB" (24);
   4. logo: „PNG or SVG … up to 2 MB" (25).
      Overview pogl. 20: samo JPEG/PNG/WebP, prilog max 5 MB, avatar/logo max 2 MB, **SVG zabranjen**.
4. **Kanal:** novi tiket u ime korisnika (14a) ima „How did they reach you? Phone / Email / Chat". Overview pogl. 3.2: jedini kanal je web portal.
5. **SLA (28a/b):** dizajn ima:
   1. treći cilj „Next reply";
   2. prekidače za pauzu;
   3. izbor praga at-risk (25% / 10% / 1h);
   4. dodatne politike („VIP customers", „New policy");
   5. obaveštenje „next reply due".
      Overview pogl. 12: prvi odgovor + rešenje po prioritetu, pauza uvek u Pending/On hold, prag 25%.
6. **AI usage (31a):** dizajn ima mesečnu kvotu od 10,000 i podesiv dnevni limit po osobi (25/50/100). Overview pogl. 19.3: limiti iz env-a (korisnik, org i globalno po danu).
7. **Kategorije i tagovi (29):** dizajn ima posebnu labelu za portal, skrivanje iz portala, prevlačenje za redosled i rename/merge tagova. Overview: `Category { name }`, `Tag { name }`.
8. **KB editor (23c):** dizajn ima vidljivost „Staff only", tagove članka, povezane članke i istoriju verzija. Overview pogl. 15: DRAFT/PUBLISHED, sekcije, bez verzija.
9. **Lozinka (06.4, 24a):** dizajn traži „Includes a number" i „Not used for this account before". Overview pogl. 9.1: 10–128 karaktera, bez drugih pravila. Login ima „Keep me logged in for 30 days" (04), a overview: refresh je uvek 30 dana klizno.
10. **Naplata (30a):**
    1. „Manage in Stripe" (Stripe customer portal);
    2. prikaz i izmena kartice;
    3. „Billing email";
    4. cena po agentu.
       Overview pogl. 18: Checkout, otkazivanje/nastavak i lista faktura kroz `BillingProvider`.
11. **Maintenance (37g/h):** ekran postoji, a tekst kaže da „SLA timers pause". Overview nema maintenance mod; SLA je 24/7.
12. **Sitnice samo u dizajnu:**
    1. „Seen by Laura" (potvrda čitanja, 09);
    2. desktop notifikacije (01b, 11);
    3. tastaturne prečice (`kbd`, 01c);
    4. „Merge into…" i „Mark as spam" (meni u 01c);
    5. tab „Linked tickets" (01c);
    6. kompanija korisnika („Laura Bennett · Brightline Studio"; `User` nema polje kompanije);
    7. „Email … a copy" (14a);
    8. „Ask … to upgrade" (13a).
       Spajanje tiketa je eksplicitno van obima (pogl. 3.2).
