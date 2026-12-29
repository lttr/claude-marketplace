---
references:
  - plugins/aiwork/skills/implement/SKILL.md
  - https://code.claude.com/docs/en/skills.md
  - https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices
  - "Related intent: ../2026-10-05_implement-spec-workflow/intent.md"
---

# Rewrite of the `implement` skill

The skill body went from a sectioned procedure with rationale to a short brief. Reviewed on
2026-12-29 against the skills docs, the best-practices page and the Claude Code changelog for
30 Nov to 24 Dec 2026 (versions 2.1.334 to 2.1.358). Earlier autumn entries were not read.

The reasons below are the reviewer's reading of the diff, not statements recorded from the
author.

## What changed and why

- **Rationale removed.** The hook explanation, the test for what goes into
  `implementation-notes.md` and the reason for each step are gone. The skills docs now say
  "State what to do rather than narrating how or why", and a loaded body stays in context
  across turns. Nothing is lost: `aiwork-protocol` defines the notes and the `verified` values,
  and the `verified-gate` hook explains itself when it holds a turn.
- **Status upkeep stated as an outcome.** Separate steps for ticking criteria and setting
  `verified:` became one rule: keep `status`, criteria and `verified:` true to what ran.
- **`simplify` is now called.** The old text told the agent to tidy by hand, because
  `/simplify` reviewers would rediscover known context. The new text calls the skill and
  forbids doing its work by hand. `implement-spec` still tidies by hand per ticket and
  simplifies once in wrap-up, so the two loops differ on purpose.
- **Review raised from `low` to `medium`, and moved before verification.** The order is now
  `simplify`, `code-review medium --fix`, `verify`, so verification sees the final code. The
  old order reviewed after verifying and only re-ran the checks.
- **"Wait for its result" added.** Forked skills run in the background by default since
  2.1.337 (4 Dec 2026), so the agent could otherwise move on before the review returns.
- **Fallback for a missing `verify` skill.** Run the app and suggest creating one.
- **"Don't enter plan mode" dropped.** Not replaced.

## Fixes added after the review

The first draft of the rewrite lost three things, restored in one clause each:

- **Routing.** Work too big for one pass now points to `/aiwork:implement-spec` (has tickets)
  or `/aiwork:to-spec` (no spec yet), so a stop comes with a next step.
- **`in-progress` at the start.** `next-steps` reads that status to resume an interrupted
  ticket, and the draft only said to "leave it `in-progress`".
- **Spec status scope.** Finishing one ticket leaves its spec's status alone. Without this an
  agent finishing the last ticket could set the spec to `agent-done`, which is
  `implement-spec`'s job.

## Left open

- "Meet the acceptance criteria" assumes a ticket. An inline description has none.
- `argument-hint` still says `[ticket-path-or-description]`, while the body accepts a small
  spec too.
- The related intent records that `/verify` was not model-invocable in Claude Code 2.1.289.
  The rewrite depends on calling it with the Skill tool, and this was not retested.
