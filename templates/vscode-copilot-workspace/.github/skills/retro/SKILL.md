---
name: retro
description: End-of-session retrospective: log what was learned, what was confusing, and update book progress with approval.
argument-hint: "<optional concept_id>"
---

# Retro

Close a study session with reflection as retrieval. Keep progress honest and preserve confusions for later practice.

## Steps

Ask briefly:

1. What concepts did we touch?
2. What can you now explain that you could not before?
3. What is still fuzzy?
4. What changed in your mental model?
5. What should future-you recall first next time?
6. Was your confidence calibrated, overconfident, or underconfident?

## Writes

Only with approval:

- Append a session note under `sessions/`.
- Append recurring pitfalls to `memory/study-pitfalls.md`.
- Propose a `book-study/progress.json` diff for status changes.

Never mark a concept completed unless `check-mastery` passed or the learner explicitly overrides.
