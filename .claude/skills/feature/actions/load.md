# Load Action

1. Check $ARGUMENTS (after "load"):
   - If it looks like a filename or a prefix (e.g. `02-03` or `02-03-login-and-sessions`): find the matching file in `context/features/` (ignore a `-done` suffix only if the user explicitly asks to reload a finished feature)
   - If it's multiple words: use it as an inline feature description (e.g. a `fix/` task), generate goals
   - If empty: Error - "load" requires a spec filename or feature description

2. If current-feature.md has a feature with Status "In Progress", stop and ask the owner what to do with it.

3. Update current-feature.md:
   - H1 heading with the feature name (e.g. `# Current Feature: Login, sesije i refresh rotacija`)
   - `## Faza i grana` from the spec's „Pregled" line (e.g. `Faza 2, 3/4 — grana phase/02-auth`)
   - Goals as a numbered list under `## Goals`
   - Notes/context under `## Notes` (design screen ids, overview chapters, preconditions from todo.md)
   - Status "Not Started"

4. Check `context/todo.md`: if a deferred task's trigger is this feature, remind the owner before anything else.

5. Confirm the spec is loaded and show a short summary in Serbian (numbered list).
