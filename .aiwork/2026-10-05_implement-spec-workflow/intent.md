---
status: proposed
---

# Improve `implement-spec`

Make the ticket loop of `/aiwork:implement-spec` more reliable, so scheduling, landing and
cleanup depend less on the model's turn-by-turn judgment, and the orchestrator's context stays
small on long runs.

Ideas, smallest first:

- **Fix `/verify`.** `implement-spec` and `implement` tell agents to run it, but it was found
  not to be model-invocable (Claude Code 2.1.289). Retest, then consider `/run` against the
  acceptance criteria. The `verified-gate` hook message names `/verify` too.
- **Script the deterministic parts.** A Node helper for picking ready tickets, landing a ticket
  branch and sweeping leftover worktrees, called by the current orchestrator. Worth it if real
  runs show bad merges or leaked worktrees.

A full rewrite on a dynamic workflow was specced and set aside: no recorded failure justified
it, and it needs agents just to run shell commands, worktree workarounds, a hard dependency on
the `Workflow` tool, and an unconfirmed way to load plugins in cloud sessions. Reconsider it if
long runs fill the orchestrator's context or cloud runs become a real need.
