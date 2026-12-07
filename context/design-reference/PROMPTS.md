# Promptovi za Claude Design

Promptovi kojima je napravljen dizajn Deskvio-a (decembar 2026), poslati redom u isti Claude Design projekat. Čuvaju se kao zapis namere dizajna: ako se ekran i overview razilaze, ovo pokazuje šta je traženo.

---

## Deo 1: brief, dizajn sistem, logo, landing, auth

```text
I'm designing the UI for "Deskvio" — a multi-tenant helpdesk / customer-support ticketing SaaS. It's a portfolio project built like a production app, so it must look like a real, credible B2B product (think Linear, Plane, Height, Front) — calm, dense-but-readable, built for people who live in it 8 hours a day.

This is part 1 of 4. In this part: the design system, logo, landing page and auth screens. Later parts will add the agent workspace, customer portal and admin screens in this same project, so make the system reusable.

## Product in one paragraph
Companies (organizations) sign up, customers submit tickets through the org's web portal, agents answer them, supervisors watch SLA and team performance, org admins configure the workspace and billing, and a platform super admin oversees all orgs. Live features: real-time notifications, live ticket chat with typing indicator, "who's viewing this ticket" presence, live dashboard counters. AI features (subtle, never the centerpiece): ticket summary, suggested reply (streams in, agent edits before sending), auto category/priority suggestion.

Roles: Customer, Agent, Supervisor, Admin (org admin), Super Admin (platform owner).
Plans: Free and Pro (Pro unlocks AI features, analytics, custom SLA policies).

## Brand & visual rules (strict)
Colors — 60/30/10:
- 60% background: #ECEBE6 (warm light gray) — page background
- 30% dark: #2A2D34 (anthracite) — primary text, sidebar, dark surfaces
- 10% accent: #2F5CFF (blue) — primary buttons, active states, key highlights ONLY. White text on it.
Supporting tokens:
- surface (cards, tables, inputs, modals): #FAFAF8
- surface-sunken (hover rows, secondary fills): #E3E2DC
- border: #D6D4CD
- text-muted: #5F636B (passes AA on the background)
- primary-hover: #2449D8
- primary-text: #2448D8 — use this for links/blue text on the #ECEBE6 background (#2F5CFF itself is too light for small text there)
- focus ring: 2px #2F5CFF with 2px offset
Semantic (soft background + dark text for badges; solid for dots/icons):
- success: solid #1E7F4F, text #17663F, soft #DCF0E5
- warning: solid #D99A0B, text #8A5A00, soft #FCEFD2
- danger: solid #D93636, text #B42318, soft #FBE3E1 (destructive button: #B42318 with white text)
- info: solid #2F5CFF, text #1F4FB8, soft #E1E9FB
Ticket status colors: New (violet #6D4AFF), Open (blue), Pending — waiting on customer (amber), On hold (neutral gray), Solved (green), Closed (dark gray).
Priority: Low (gray), Medium (blue), High (amber), Urgent (red).
SLA badges: on track (neutral), at risk (amber, with remaining time), breached (red).
Chart palette (6, distinguishable, colorblind-friendly order): #2F5CFF, #12A594, #E5A00D, #E5604D, #7C5CFF, #5F636B.
All text/background combos must pass WCAG AA.

Typography: Geist for everything (no separate display font). Tabular numbers for counters, timers, ticket IDs, tables. Clear scale: page title, section title, body 14px for dense app UI, 16px on landing.
Radius: subtle — 4px badges/chips, 6px buttons/inputs, 10px cards/modals/popovers. Never sharp, never pill-shaped (except avatars/status dots).
Elevation: mostly borders, very soft shadows only on popovers/modals.
Light theme only — no dark mode.

Avoid anything that looks AI-generated or template-y: no gradients, no glow, no glassmorphism, no sparkles everywhere, no purple-to-blue hero blobs, no 3D illustrations, no emoji. AI features get one small consistent icon and a quiet label, styled like any other tool.

## Logo
A simple wordmark "deskvio" (or "Deskvio") set in Geist, optionally with one small geometric mark (e.g. a minimal speech-bubble or desk/ticket shape). Must work at 24px in the sidebar and as a favicon. Show 3 restrained options side by side, plus the chosen one on dark (#2A2D34) and light backgrounds. Nothing flashy.

## Responsiveness (non-negotiable)
Every screen in every part gets a desktop artboard (1440px) AND a mobile artboard (390px). Recruiters will open this on a phone. Tables become stacked cards on mobile, side panels become drawers/sheets, touch targets ≥ 44px. The UI exists in English and Serbian — Serbian strings are ~20–30% longer, so leave room in buttons, nav and table headers. Language switcher: EN / SR.

## Demo data (use consistently across all parts)
Three fictional organizations:
- Taskmint — SaaS project-management tool, Pro plan (main demo org): tickets about bugs, login issues, integrations, billing.
- Nordhaus Living — furniture web shop, Pro plan: orders, delivery, returns, refunds.
- Pixelforge Games — small game studio, Free plan: in-game bugs, banned accounts, in-game purchases.
Ticket IDs like TM-1042, NH-311, PF-87. Realistic names, timestamps, message text — no lorem ipsum.

## Artboards for THIS part (name each artboard with an id and route, e.g. "01a Landing — desktop — /")
1. Design system sheet: color tokens with hex, type scale, buttons (primary, secondary, ghost, destructive, link; sizes; disabled/loading), inputs (text, textarea, select, checkbox, radio, switch, date; with label, hint, error), status/priority/SLA badges, avatar + presence dot, tabs, dropdown menu, tooltip, modal, toast (success/error), table row states, pagination, empty state, skeleton loading, AI-suggestion block style, internal-note style (distinct from public reply).
2. Logo sheet (as described above).
3. Landing page — desktop + mobile: header (logo, Features, Pricing, Log in, "Try the live demo"), hero with a real product screenshot-style mockup of the ticket view (not an illustration), how it works (3 steps), feature grid (tickets & SLA, live collaboration, knowledge base, analytics, AI assist, roles & permissions), plan comparison Free vs Pro with prices, "Try the demo — log in as any role" section, footer. Short, honest copy; mention it's a portfolio project in the footer in one small line.
4. Login — desktop + mobile: email + password, "Continue with Google", forgot password link, and a clearly separated "Demo access" block with five buttons (Customer, Agent, Supervisor, Admin, Super Admin) plus a 2–3 line guide on what each role can see.
5. Register (create organization OR join as customer — two tabs or two clear paths) — desktop + mobile.
6. Small auth states (can share one desktop artboard + one mobile): check your email (verification sent), email verified, forgot password, reset password, account locked (too many attempts, try again in X min), accept invite (you've been invited to Taskmint as Agent).
7. Org customer portal entry — /portal/taskmint: org logo + name, sign in / create customer account, link to knowledge base.
```

---

## Deo 2: radni prostor agenta

```text
Part 2 of 4 for Deskvio. Use the exact design system, tokens, components and demo data from part 1 — do not introduce new colors or styles. Every screen: desktop 1440px + mobile 390px artboards, named with id and route.

## App shell (agent / supervisor / admin)
Left sidebar on desktop (dark #2A2D34 or light — pick what reads best and keep it consistent): logo, org name, nav (Inbox, My tickets, Dashboard, Knowledge base, Settings — items shown depend on role), user menu at the bottom. Top bar: global search (tickets, customers, articles), notifications bell with unread count, language EN/SR, avatar. Mobile: top bar + bottom tab bar or drawer nav — choose one and use it everywhere.

## Artboards
1. Ticket queue / Inbox — desktop + mobile: saved views (All open, Unassigned, Mine, SLA at risk, Urgent), filters (status, priority, assignee, category, tag, date), sort, bulk select + bulk actions (assign, change status), table columns: ID, subject + customer, status, priority, assignee avatar, SLA timer badge, last update. Show a row being viewed by another agent (small presence avatar). Mobile: stacked ticket cards with the same info, filters in a bottom sheet.
2. Ticket detail — desktop + mobile (the most important screen):
   - Header: ID, subject, status/priority badges, SLA countdown, "also viewing" avatars.
   - Conversation thread: customer messages, agent replies, internal notes (visually distinct, amber-tinted, "Internal" label, only staff see them), system events (status changed, assigned to X), image attachments as thumbnails, typing indicator ("Ana is typing…").
   - AI summary block at the top of the thread (collapsible, quiet styling, "Regenerate" action, small "AI" label).
   - Reply composer: tabs Reply / Internal note, attachments, canned "Suggest reply" button; show the streaming state (text appearing, Stop button) and the finished draft that the agent edits before sending. Never auto-send.
   - Right sidebar: properties (status, priority, assignee, category with an "AI suggested: Billing · High — Apply" chip, tags), SLA (first response due, resolution due), customer card (name, email, org, past tickets), activity log.
   - Mobile: thread full-width, properties in a sheet opened from a header button, composer sticky at the bottom.
3. Ticket detail — Free plan variant (Pixelforge): AI features shown as locked with a small, tasteful "Available on Pro" upsell — not a giant banner.
4. Notifications — desktop dropdown panel + mobile full screen: grouped (Today, Earlier), types (assigned to you, new reply, mention, SLA at risk, SLA breached), unread state, "Mark all as read".
5. Dashboard (supervisor) — desktop + mobile: live KPI tiles (open tickets, unassigned, SLA at risk, avg first response time, CSAT score) with a subtle "live" indicator, charts (tickets created vs solved over 30 days — line; tickets by status — bar; SLA compliance % — single stat with trend; tickets by category — horizontal bar; CSAT distribution 1–5), agent performance table (agent, solved, avg response, CSAT). Date range picker. Mobile: one column, charts simplified, table → cards.
6. Dashboard — Free plan variant: analytics locked with a calm upsell.
7. New ticket created by an agent on behalf of a customer (modal on desktop, full screen on mobile).
8. States sheet: empty inbox ("No tickets here — nice work"), no search results, loading skeleton for queue and ticket detail, connection lost / reconnecting banner for real-time features, error state with retry.
```

---

## Deo 3: portal za korisnike i baza znanja

```text
Part 3 of 4 for Deskvio. Same design system, tokens, components and demo data as parts 1–2. Every screen: desktop 1440px + mobile 390px artboards, named with id and route.

The customer portal is branded per organization (org logo + name in the header, Deskvio shown only as a small "Powered by Deskvio" in the footer). Customers are not technical — simpler and friendlier than the agent workspace, larger text (16px body), fewer controls.

## Artboards
1. Portal home — /portal/taskmint: greeting, search the knowledge base (big search field), popular articles, "Submit a request" button, my recent tickets.
2. My tickets — list with status badges and last update; filter Open / Solved; mobile cards.
3. Submit a ticket — subject, category select, description, attachments (drag & drop + "take photo" on mobile, image thumbnails with remove, upload progress, error for wrong file type / too large), priority NOT exposed to customers. Success state after submit with the ticket ID.
4. Ticket detail (customer view) — conversation with the agent (no internal notes visible), reply box with attachments, agent typing indicator, status shown in plain language ("We're working on it", "Waiting for your reply", "Solved"), "This solved my issue" button.
5. CSAT rating page (opened from an email link, no login): "How did we do on TM-1042?", 1–5 rating, optional comment, submitted/thank-you state, and "already rated" / "link expired" states.
6. Knowledge base — article list by category with search results (highlighted matches) and an empty-results state that suggests submitting a ticket.
7. Knowledge base article — title, updated date, readable body (headings, lists, images, code/inline steps), "Was this helpful? Yes / No", related articles.
8. Knowledge base editor (staff side, in the app shell from part 2) — article list with draft/published status, and the editor (title, category, body editor toolbar, preview, publish).
9. Profile & account settings (shared by all roles, app shell for staff / portal shell for customers): avatar upload with crop preview, name, language (English / Srpski) — also used for emails, change password, active sessions list with device/location/last active and "Log out of all devices", connected Google account.
```

---

## Deo 4: admin, naplata, super admin, sistemski ekrani

```text
Part 4 of 4 for Deskvio. Same design system, tokens, components and demo data as parts 1–3. Every screen: desktop 1440px + mobile 390px artboards, named with id and route.

## Org admin — Settings (app shell, settings sub-navigation: left column on desktop, list → detail on mobile)
1. General: org name, portal URL slug (/portal/taskmint), logo upload, default language, timezone.
2. Members & invites: members table (name, email, role select: Agent / Supervisor / Admin, status, last active), "Invite people" modal (emails + role), pending invites with resend/revoke, customers tab (list, search, block). Confirm dialog for removing a member.
3. Roles & permissions overview: read-only matrix of which role can do what (clear, scannable).
4. SLA policies: per-priority targets (first response, resolution) — 24/7 clock; Free plan shows one default policy and locks editing.
5. Categories & tags management.
6. Billing: current plan card (Free / Pro), plan comparison, "Upgrade to Pro" (goes to Stripe Checkout — show a "test mode" note), invoices list, payment method, cancel subscription confirm. Success state after returning from Stripe.
7. AI usage: monthly AI requests used by the org, per-user daily limit shown, "daily AI limit reached — resets at 00:00" state as it appears to an agent.
8. Audit log (org-scoped): who did what, when (role changed, ticket deleted, settings updated), filters by user/action/date.

## Super Admin (platform owner) — separate, visually distinct area (e.g. a thin colored top strip "Platform admin")
9. Platform overview: KPIs (orgs, active users, MRR, Pro vs Free split, tickets today), revenue chart over time.
10. Organizations table: name, plan, members, tickets, created, status; org detail with "Impersonate admin" action.
11. Impersonation banner as it appears on top of the normal app ("You are viewing Taskmint as Marko (Admin) — Exit"), clearly visible and impossible to miss.
12. Global audit log across all orgs.

## System screens
13. 404, 403 (no permission — "Your role can't access this page"), 500 / something went wrong, maintenance.
14. Toast and dialog examples in context: ticket assigned, settings saved, network error, "Are you sure you want to delete this article?".
15. Demo mode touches: a small persistent "Demo mode — data resets every night" pill in the app shell, and how the role switcher looks if a demo user wants to switch role.
```
