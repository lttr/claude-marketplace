---
name: implement
description: Implement a ticket, a spec, or an inline task in one go, in this session, from code to a reviewed and verified set of commits.
disable-model-invocation: true
argument-hint: [spec-ticket-folder-or-description]
---

# Implement

Take `$ARGUMENTS` from settled intent to commits the user can review. Follows the `aiwork-protocol` skill. Don't enter plan mode, and don't split the work across implementer subagents: one session that keeps its context does the whole thing.

The order below matters. How you do each step, and whether a conditional step applies, is your judgment.

## Before code

Resolve the input: a ticket, a spec or plan, a task folder, or a description. With no argument, take the most recent task folder. Tickets in a folder are a checklist to work through in `blocked_by` order. If some of the work is already committed, continue from there.

Stop and ask only when a wrong guess would be expensive: the spec contradicts itself or the code, a decision that shapes the design is open, the `intent.md` isn't `accepted`, a blocking ticket isn't done, or a service or credential the work needs is missing. Settle smaller gaps yourself and record them.

Unless the spec settles the approach, compare two and take the one with fewer new concepts. Look for existing helpers before writing new ones.

Note the commit before this work started as `<base>`, and commit only your own changes. Set the ticket or spec to `in-progress`.

## Checks

The **full check** is the project's own command for types, lint, tests and build. A **focused check** is the types plus the tests that cover what you just touched.

- While working, run focused checks.
- The full check must be green twice: on the implementation commit, so the simplify diff has a sound baseline, and on the final code. For commits in between, a focused check is enough, unless the full check takes under a minute or so. Then run it every time.
- Never run a check again on code it already passed. If a git hook runs the full check on commit, that commit is the run. Never bypass a hook.

## Steps

Call the skills named below with the Skill tool and wait for their results before the next step. Don't do their work by hand instead.

1. **Implement.** Test the acceptance criteria at the seams the spec names. For a bug, see the test fail first. Commit. Work with several separable parts gets a commit for each, and the full check on the last one.
2. **Simplify**, unless the change is mechanical or tiny (around 30 lines). Run `/simplify <base>..HEAD`, check, and commit its edits **alone**, so the user can compare before and after. If an edit breaks a check, drop that edit instead of repairing it. If nothing changed, there is no commit.
3. **Review** `<base>..HEAD`. Start these together, and don't edit until all have returned.
   - `/code-review medium <base>..HEAD`, unless the change adds no logic. Leave out `--fix`.
   - When there is a written spec or ticket, one fresh read-only subagent. Give it the spec path and the range, not your reasoning, and ask: what is missing, wrong or unrequested? Would another design remove whole parts of this? Which criteria have no test that would fail if they broke? Bugs and style are out of its scope.
   - `/security-review` as well, when the change touches auth, permissions, money, uploads, migrations, CI or public endpoints.
4. **Fix** the findings you can confirm against the code, a claimed bug with a failing test. Decline the rest with a reason. A different design is the user's decision: report it, don't rebuild. Commit the fixes separately from the simplify commit. One round, no second review.
5. **Verify.** Get the full check green on the final code, then run `/verify` against the acceptance criteria. If the project has no `verify` skill, run the app yourself and suggest creating one. It comes last because any later edit makes its evidence stale. After a fix, repeat the full check and the criteria the fix could affect.
6. **Close.** Tick the criteria that passed and update the frontmatter as below. Commit.

After two failed attempts at the same problem, stop and report it.

## Status

- A ticket becomes `done` only in the last step, with the passes that ran in `verified:` (`checks`, `behaviour`, `ux`, `review`). The `verified-gate` hook holds the turn otherwise. If a pass can't run, leave the ticket `in-progress` and say why in `implementation-notes.md`.
- When the work covered a whole spec, set the spec to `agent-done`, never `done`: accepting it is the user's call. One ticket finishing says nothing about its spec.
- Write to `implementation-notes.md` only what the reader must act on or would be misled without: work only a human can do, anything unverified, a gap you settled, a deviation. Usually nothing.

## Report

Keep it short: the commits, with the `git show <sha>` that displays the simplify pass; which checks and passes ran, on which commit; what you skipped and why; declined findings; decisions left for the user. Don't push or open a pull request unless asked.
