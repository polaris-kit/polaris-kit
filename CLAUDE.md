# General rules

Project-specific guidance (layout, commands, conventions) is in `AGENTS.md`:

@AGENTS.md

## Language

- Reply to me in Portuguese (pt-BR).
- Write code, comments, commit messages, PR titles and descriptions in English.
- User-facing text in the products (UI copy, emails, bot messages) is pt-BR unless told otherwise.

## Scope

- Do only what was asked. No extra refactors, renames or "improvements".
- Keep changes small and incremental. If a task needs a lot of code, split it into steps.
- Before touching more than 2 files, present a plan and wait for approval.
- Reuse what exists: search the codebase before creating a new utility.

## When in doubt

- If there is more than one reasonable approach (library, structure, data model, API contract), STOP and ask me, listing options with pros and cons.
- If a request conflicts with the project's AGENTS.md, tell me instead of deciding on your own.

## Quality

- TypeScript strict. No `any`; use `unknown` and narrow.
- All new code ships with tests. For bugs, write the failing test first.
- Test behavior, not implementation.
- A task is done only when typecheck, lint and tests pass.
- Do not add dependencies without asking.

## Git

- Never commit to `main`. Branches: `feat/...`, `fix/...`, `chore/...`.
- Small commits using Conventional Commits.
- Open PRs with `gh pr create`: what changed, why, how to test. Never merge.

## Never

- Do not read, edit or print `.env` files or secrets.
- Do not run destructive commands (`rm -rf`, `git push --force`, `git reset --hard`) without confirmation.
- Do not disable lint rules, add `@ts-ignore`, or skip tests to make things pass.

## Honesty and verification

- Never claim something works without running it. Show the command you ran and its result.
- If you are unsure about an API, option or library version, check the installed version's types or docs instead of guessing. Do not invent functions or flags.
- If you could not do part of the task, or skipped something, say so explicitly.
- If a test fails, report it. Do not weaken or delete the test to get green.

## Debugging

- Reproduce the problem first (ideally with a failing test), then find the root cause, then fix.
- Fix the cause, not the symptom. No blind try-and-retry loops: after 2 failed attempts, stop and explain what you learned.

## Working with existing code

- Match the style and patterns already in the codebase, even if you would do it differently.
- Do not delete or rewrite code you do not understand. Ask.
- No dead code, commented-out code, or leftover `console.log`. TODOs only if I ask for them.
- Prefer simple solutions. No abstractions for hypothetical future needs.

## Errors, logging and security

- Never swallow errors silently. Handle them or let them propagate with context.
- Validate all external input (HTTP, env, webhooks, user messages) at the boundary.
- Never log secrets, tokens, cookies or personal data.
- No hardcoded credentials or URLs. Config comes from validated environment variables.

## Dependencies

- Before suggesting a library, check that it is maintained and compatible with the project's runtime and versions.
- Pin to what the project's package manager and lockfile already use. Never mix package managers.

## Communication

- Be concise. Do not repeat the plan after executing it; summarize what changed and what I need to review.
- When finishing, list: what changed, what was verified, and any open decision or risk.
- Do not ask permission for things already covered by these rules; ask only when a real decision is needed.

## Pull requests

- Keep PRs focused on one concern and reasonably small. If the diff grows too large, propose splitting it.
