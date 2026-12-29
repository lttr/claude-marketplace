---
name: implement
description: Implement a single ticket or a small inline change in one pass, in this session.
disable-model-invocation: true
argument-hint: [ticket-path-or-description]
---

# Implement

Implement one work item in this session, following the `aiwork-protocol` skill.

`$ARGUMENTS` is a ticket, a small spec or an inline description. Stop and say so if a ticket is not `ready` or one of its `blocked_by` tickets is not `done`. If the work is too big for one pass, stop and suggest `/aiwork:implement-spec` when it has tickets, or `/aiwork:to-spec` when it has no spec yet. Otherwise set the ticket to `in-progress` and start.

Meet the acceptance criteria, with tests for the behaviour at the seams the spec names. Once the project's checks pass, call these with the Skill tool, in this order. Don't do their work by hand instead:

1. `simplify`, unless the diff is trivial.
2. `code-review` with `medium --fix`. Wait for its result, then fix or report what it left open.
3. The project's `verify` skill with the ticket path, to confirm the criteria in the running app. If the project has none, run the app yourself and suggest creating one.

If code changes after a step, re-run the checks, and verify again if behaviour could be affected.

Keep the ticket's `status`, criteria and `verified:` true to what actually ran. If something can't be verified, leave it `in-progress` and say why in `implementation-notes.md`. A spec you implemented whole ends at `agent-done`, never `done`: that is the human's sign-off. Finishing one ticket leaves its spec's status alone.

Commit without asking, then report what is done and what is still open.
