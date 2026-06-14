---
name: check-mastery
description: Use when a book concept may be complete, when updating progress to completed, or when the learner asks whether they really know a topic under pressure.
argument-hint: "<concept_id>"
---

# Check Mastery

Verify that a concept is genuinely mastered before marking it completed. Completion is a demonstrated capability claim, not an artifact count.

## Inputs

A `concept_id`. If missing, ask once or default to `current_concept` from `book-study/progress.json`.

## Sources

Read:

1. `book-study/progress.json`
2. `book-study/concepts.json`
3. `book-study/quiz_system.json`
4. Relevant artifacts and recall logs
5. `CONTEXT.md` if terminology matters

## Gate

Ask one question at a time. Require strong answers for:

- problem
- mechanism
- invariant or guarantee
- trade-off or cost
- failure mode
- concrete use case
- transfer scenario
- nearby-concept distinction

Ask confidence 1-5 and record calibration.

## Result

Return one of:

- `pass`: propose a `progress.json` diff marking the concept completed.
- `practice`: recommend `practice-concepts` with the weak distinction.
- `review`: recommend `learn-a-concept` or `recall-a-concept`.

Never write `book-study/progress.json` without showing the exact diff and getting approval.
