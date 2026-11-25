# Specs

One folder per feature: `NNN-short-name/`, numbered in the order work started.

| File | Purpose | Written |
|---|---|---|
| `01-domain-study.md` | What the problem really is: users, real-world facts (with sources), constraints, risks | First |
| `02-spec.md` | What will be built: goals, non-goals, screens, data, server, edge cases, acceptance criteria, test plan, open questions. Starts with a **Status** line | After the study |
| `03-log.md` | Running log: decisions with reasons, owner feedback, approval, deviations during the build | Throughout |
| `04-review.md` | Result of the self-review before the pull request: findings, fixes, what was tested and what was not | After the build |

## Status values (first line of `02-spec.md`)

`Draft` → `Awaiting approval` → `Approved (date)` → `Built (pull request)` → `Released (version)`

A spec can also end as `Shelved (date)`: studied and written, but deliberately not built. The log says why, so the work can be picked up later.

No feature code is written while the status is `Draft` or `Awaiting approval`.

A spec reaches the owner as a pull request from a `spec/NNN-short-name` branch into `staging`. Merging that pull request is the approval.

## Index

| # | Feature | Status |
|---|---|---|
| 001 | [Foundation: a running app shell, the trip-plan logic, tests and builds](001-foundation/02-spec.md) | Built (pull request #4) |
| 002 | [Accounts and groups: guest first, sign-up and sign-in, group admins and invites](002-accounts-groups/02-spec.md) | Approved 11 Oct 2026 |
| 003 | [Commercial product: who pays, competitors, costs and what to build first](003-commercial-product/01-domain-study.md) | Draft (study only) |
| 004 | [A new look, clearer navigation, a first-run tutorial, and rules for every age](004-design-and-tutorial/02-spec.md) | Approved 13 Nov 2026 |
| 005 | [Motion, touch feedback and a journey view of the plan](005-motion-and-feedback/02-spec.md) | Approved 17 Nov 2026 |
