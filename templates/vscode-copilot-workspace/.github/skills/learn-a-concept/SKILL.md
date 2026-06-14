---
name: learn-a-concept
description: Use when the learner is starting or continuing one concept from a book and needs first-principles teaching with active recall.
argument-hint: "<concept_id, topic, chapter, or note path>"
---

# Learn A Concept

Teach one concept through generation, tiny examples, and retrieval. Do not summarize a whole chapter when one concept is enough.

## Context

Read, as needed:

1. `book-study/manifest.json`
2. `book-study/progress.json`
3. `book-study/concepts.json`
4. `book-study/quiz_system.json`
5. Existing artifacts or notes for the concept

## Flow

Ask the learner to attempt before explaining:

1. State the problem in plain terms.
2. Ask for a prediction, sketch, or naive design.
3. Build the smallest state/model that shows the mechanism.
4. Dry-run one concrete example.
5. Name the invariant or guarantee.
6. Name the trade-off or cost.
7. Name the failure mode.
8. Give a concrete use case.
9. End with a quick check and confidence rating.

## Artifacts

If writing is useful and the user agrees, save a learner-authored artifact under:

```text
book-study/artifacts/<concept-id>-<topic-slug>.md
```

Do not mark the concept completed. Use `check-mastery` for that.
