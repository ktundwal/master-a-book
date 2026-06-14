# master-a-book workspace instructions

This workspace uses `master-a-book` to study one serious book through retrieval, generation, spaced recall, varied practice, calibration, and mastery checks.

## Core Rules

1. Read `book-study/manifest.json` and `book-study/progress.json` before resuming study.
2. Read `book-study/concepts.json` and `book-study/quiz_system.json` as needed.
3. Treat `concept_id` values as stable progress units.
4. Keep sessions sized to the learner's configured session length, defaulting to 20-30 minutes.
5. For each concept, use this loop:
   - Question: state the problem in first-principles terms.
   - Read: one concept cluster only.
   - Output: explanation, sketch, code/lab, diagram, or learner-authored notes.
   - Recall: problem, invariant, failure mode, trade-off, concrete use case.
6. Completion is a demonstrated capability claim. Use `check-mastery` before marking a concept `completed` unless the learner explicitly overrides.
7. Prefer retrieval before rereading and generation before explanation.
8. Interleave nearby concepts and vary practice formats.
9. Track confidence calibration.
10. Do not overwrite learner notes, progress, or artifacts without explicit approval.

## Skills

- `book-to-learn` - bootstrap a new book into a concept map, progress system, and study loop.
- `list-concepts` - show recent and upcoming concepts.
- `learn-a-concept` - first-principles teaching of one concept.
- `recall-a-concept` - active recall with spaced-repetition state.
- `practice-concepts` - varied and interleaved practice.
- `grill-a-concept` - pressure-test understanding.
- `check-mastery` - completion gate.
- `retro` - end-of-session reflection and progress update.
- `dream` - durable learner memory consolidation.
- `handoff` - compact resume pointer for future sessions.
- `sync-progress` - reconcile progress against evidence.
- `improve-harness` - improve reusable workflows from repeated patterns.
- `export-a-session` - persist a chat transcript when available.

## Default Workflows

- New book: `book-to-learn`.
- Resume: read progress, then `list-concepts`.
- New concept: `learn-a-concept`.
- Review: `recall-a-concept`.
- Flexible reps: `practice-concepts`.
- Pressure test: `grill-a-concept`.
- Completion: `check-mastery`.
- End session: `retro`; use `handoff` when switching machines.
- Several sessions later: `dream`.
- Repeated manual workflow: `improve-harness`.
