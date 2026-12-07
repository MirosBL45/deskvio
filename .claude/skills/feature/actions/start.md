# Start Action

**IMPORTANT:** Do not add Claude or Codex or any AI to any commit messages

1. Read current-feature.md — verify Goals are populated. If empty, error: "Run /feature load first".
2. Determine the phase from `## Faza i grana` and the expected branch from the table in SKILL.md.
3. Branch:
   - **First file of the phase** (`X = 1`): run `git status` (working tree must be clean — otherwise stop and ask), checkout `develop`, `git pull origin develop`, then create and checkout the phase branch.
   - **Not the first file**: verify the current branch is that phase branch. If not, stop and ask — never create a second branch for the same phase.
   - **Inline `fix/` task** (not from a feature file): create `fix/{short-name}` from an up-to-date `develop`.
   - Never touch `main`.
4. Set Status to "In Progress".
5. List the goals, then implement them one by one. Before using any library API, check current docs via Context7 (AGENTS.md rule 5).
6. When the feature involves the owner doing setup (Docker, external accounts, keys), guide step by step as described in `context/ai-interaction.md`.
