---
name: sync-progress
description: Scan artifacts, sessions, recall logs, and notes to infer concept status, then propose a diff against progress.json.
argument-hint: "<optional concept_id or 'all'>"
---

# Sync Progress

Reconcile `book-study/progress.json` against evidence in the workspace. This is read-and-diff; never write silently.

## Sources

Read:

1. `book-study/progress.json`
2. `book-study/concepts.json`
3. `book-study/recall/`
4. `book-study/artifacts/`
5. `sessions/`
6. `memory/study-pitfalls.md`, if present

## Inference

For each concept:

- no evidence: `not_started`
- artifact or active session evidence: at least `in_progress`
- recall log plus strong artifact: likely `in_progress` or `ready_for_mastery`
- completed only if `check-mastery` passed or explicit override is recorded

## Output

Show the proposed diff and ask before writing:

```markdown
## Proposed Progress Sync
+ <concept_id>: not_started -> in_progress
+ <concept_id>: in_progress -> ready_for_mastery
```

If no diffs are found, say `progress.json matches reality`.
