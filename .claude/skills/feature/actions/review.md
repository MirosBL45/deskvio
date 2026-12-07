# Review Action

1. Read current-feature.md to understand the goals.
2. Review all code changes made for this feature (`git status` + `git diff` for uncommitted work).
3. Check for:
   - ✅ Goals met
   - ❌ Goals missing or incomplete
   - ⚠️ Code quality issues or bugs
   - 🔒 Security: auth and permission checks, tenant scoping (`orgId` on every tenant query, 404 for foreign resources), Zod validation on every input, no secrets or internal fields in responses/logs, internal notes never reach customers
   - 🐢 Performance: N+1 queries, missing indexes, unnecessary re-renders
   - 📱 Responsiveness (desktop + 390px) and i18n (no hardcoded strings, EN + SR)
   - 🚫 Scope creep (code beyond goals)
4. Final verdict: Ready to complete or needs changes. Report in Serbian as a numbered list.
