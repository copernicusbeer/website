---
name: commit
description: Use before creating or splitting Git commits.
---

# Commit a change

Inspect the branch, status and staged and unstaged changes.
Keep each behavior change with its tests and documentation.
Follow the [verification steps](../../../AGENTS.md#verification).
Stage intended paths only. Inspect the staged diff and run `git diff --cached --check`.
Use Conventional Commits. For example, use `feat(web): add the Dutch landing page`.
Check the commit and remaining working tree.
