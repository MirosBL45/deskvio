# Test Action

1. Read current-feature.md to understand what was implemented.
2. Identify testable logic added/modified in this feature:
   - `packages/shared` (schemas, permissions, plans, status transitions, helpers)
   - `apps/api` services and pure logic (SLA, tokens, limits, signatures)
   - `apps/api` endpoints (Supertest)
3. Check if tests already exist for them.
4. Write missing tests (Vitest + Supertest), following `context/project-overview.md` chapter 29:
   - happy path and error cases
   - for every new endpoint: permission (403), tenant isolation (404 for another org), validation (400)
   - mock external services (Resend, R2, Stripe, Anthropic, Google)
   - fake timers for time-dependent logic
   - do not write tests just to write them — use judgement
5. Run `npm run test` and make sure everything passes.
6. Report what is covered for the new feature code (numbered list, Serbian).
