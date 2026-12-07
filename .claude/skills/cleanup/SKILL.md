---
name: cleanup
description: Clean up project housekeeping tasks (add "run" to execute fixes)
argument-hint: run|check
---

Review the codebase for cleanup tasks:

1. Make sure that the History in @context/current-feature.md is in order from oldest to newest
2. Make sure every completed feature (`-done` files in `context/features/`) has an entry in `context/backend-sveska.md`, in the same order
3. Find unnecessary `console.log` statements in `apps/*/src` and `packages/shared/src` (scripts and seed are allowed)
4. Find unused imports, variables and exports
5. Check for stale TODO comments
6. Find orphaned/unused files and components
7. Check that context files match the actual project state (routes, models, env variables, commands in AGENTS.md and README)
8. Check that `.env.example` files contain every variable required by `apps/api/src/config/env.ts` and every `VITE_*` used in `apps/web` (names only, never values). If something is missing, tell me
9. Find `@ts-ignore` / `@ts-expect-error` comments that might be stale, and any `any`
10. Find tenant queries without `orgId` in `where` and `$queryRawUnsafe` usage

**Mode: $ARGUMENTS**

If no argument or argument is "check":

- Only report findings, don't modify anything
- List what WOULD be cleaned up

If the argument is "run" or "fix":

- First, report all findings with numbered items
- Then ask: "Which items would you like me to fix? (enter numbers like 1,3,5 or 'all' or 'none')"
- Wait for user response before making any changes
- Only fix the items the user specifies
- Report what you changed
