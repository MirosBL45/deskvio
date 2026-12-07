---
name: feature
description: Manage current feature workflow - load, start, review, test, explain, complete or delete (phase branches)
argument-hint: load|start|review|test|explain|complete|delete
---

# Feature Workflow

Manages the full lifecycle of a feature: spec → implementation → commit on the phase branch → (owner opens PR at the end of the phase) → cleanup.

**IMPORTANT:** Do not add Claude or Codex or any AI to any commit messages

## Working File

@context/current-feature.md

### File Structure

current-feature.md has these sections:

- `# Current Feature` - H1 heading with feature name when active
- `## Status` - Not Started | In Progress | Completed
- `## Faza i grana` - e.g. `Faza 2, 3/4 — grana phase/02-auth`
- `## Goals` - Numbered list of what success looks like
- `## Notes` - Additional context, constraints, or details from spec
- `## History` - Completed features (append only, oldest → newest)

## Phases and branches

One phase = one branch = one PR. One feature file = one commit. Feature files are named `{PP}-{NN}-{name}.md` (PP = phase, NN = file number in phase). Phase branches:

| Phase | Branch |
| --- | --- |
| 0 | `phase/00-setup` |
| 1 | `phase/01-ui-and-layouts` |
| 2 | `phase/02-auth` |
| 3 | `phase/03-tenancy-and-roles` |
| 4 | `phase/04-tickets` |
| 5 | `phase/05-realtime-and-sla` |
| 6 | `phase/06-kb-and-csat` |
| 7 | `phase/07-analytics-and-settings` |
| 8 | `phase/08-billing-and-ai` |
| 9 | `phase/09-platform-and-demo` |
| 10 | `phase/10-quality-and-launch` |

The number of files in a phase is in `context/project-overview.md` (chapter 31) and in each feature file's „Pregled" line (`Faza N, fajl X/Y`).

Never checkout, modify, merge into, or push to `main`.

## Task

Execute the requested action: $ARGUMENTS

| Action     | Description                                                                      |
| ---------- | -------------------------------------------------------------------------------- |
| `load`     | Load a feature spec into current-feature.md                                      |
| `start`    | Create the phase branch (first file of a phase) or continue on it, then implement |
| `review`   | Check goals met, code quality, security                                          |
| `test`     | Write/verify tests for API services, shared logic and utilities                  |
| `explain`  | Explain what changed and why                                                     |
| `complete` | Checks, backend summary, history, one commit + push on the phase branch          |
| `delete`   | After the owner merged the phase PR: checkout develop, pull, delete phase branch |

See [actions/](actions/) for detailed instructions.

If no action provided, explain the available options.
