# Complete Action

**IMPORTANT:** Do not add Claude or Codex or any AI to any commit messages

Running `/feature complete` is the owner's permission to commit and push this feature.

1. Verify the current branch is the phase branch from current-feature.md (or the `fix/` branch). Never commit on `develop` or `main`.
2. Run `npm run lint`, `npm run typecheck`, `npm run test` and `npm run build`. If anything fails — stop, report, do not commit. If the schema changed, also `npm run db:status`.
3. **Backend rezime** (see `context/ai-interaction.md`):
   - write it in chat (3–6 numbered items + „Za ponavljanje")
   - append the same text to the END of `context/backend-sveska.md` with the heading `### {Dan}, {dd.mm.yyyy.} | {hh:mm} — Faza N, X/Y: {naziv}`
   - if there were no backend changes: one line „Bez backend promena."
4. current-feature.md:
   - if Status is not Completed: set it to Completed and append a feature summary to the END of History (heading format from ai-interaction.md, no file names in the text)
   - if Status is already Completed: only add what was done in the last session to the existing History entry
5. Rename the spec file to mark it done: `context/features/{PP}-{NN}-{name}.md` → `{PP}-{NN}-{name}-done.md` (skip for inline `fix/` tasks).
6. Stage ALL changes and create ONE commit with a conventional message in English that includes the phase and file number, e.g. `feat: login, sessions and refresh rotation (phase 2, 3/4)`.
7. Push the branch to GitHub (`git push -u origin {branch}` the first time, then `git push`).
8. If this was the **last file of the phase** (`X = Y`): tell the owner the phase is finished and the branch is ready for a Pull Request into `develop` (the owner opens and merges it on GitHub, then runs `/feature delete`). Otherwise: say which feature file is next.

**INFO:** If there is changed name of some files, I done it, and that also goes to GitHub

**IMPORTANT:** Do not add Claude or Codex or any AI to any commit messages
