---
name: list-concepts
description: Show recent and upcoming book concepts. Use when the user asks "what's next?", "where am I?", "show nearby concepts", or "what should I study?".
argument-hint: "<optional N> e.g. 4"
---

# List Concepts

Render a compact view of recent and upcoming concepts. Read-only; write no files.

## Inputs

Optional integer `N`. Default: 4 recent and 4 next concepts.

## Steps

1. Read `book-study/progress.json`.
2. Read `book-study/concepts.json`.
3. Read `book-study/manifest.json` for the preferred order.
4. Read `book-study/recall/_schedule.json` if present.
5. Show current concept, recent concepts, next concepts, due recall, and one suggested move.

## Output

```markdown
## Where you are
**Current**: <concept_id> - <focus>
**Status**: <X completed / Y in_progress / Z not_started>

## Recent concepts
| Concept | Status | Focus |
|---|---|---|

## Next <N> concepts
| Concept | Why | Focus |
|---|---|---|

## Due for recall
| Concept | Last review | Due |
|---|---|---|

## Suggested move
<one concept + one skill>
```

Prefer `recall-a-concept` for overdue concepts, `learn-a-concept` for not-started concepts, and `practice-concepts` or `grill-a-concept` for in-progress concepts with artifacts.
