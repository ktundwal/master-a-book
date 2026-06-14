---
name: grill-a-concept
description: Interview the learner relentlessly about a concept, plan, design, or section until reaching shared understanding.
argument-hint: "<concept_id or topic>"
---

# Grill A Concept

Use this for interview-style pressure. Ask one question at a time and make the learner reason, not recognize.

## Sources

When a `concept_id` is in scope, read:

1. `book-study/concepts.json`
2. `book-study/quiz_system.json`
3. Existing artifacts and recall logs for that concept
4. `CONTEXT.md` if precise terminology matters

## Probes

Stress-test:

- problem statement
- mechanism
- invariant or guarantee
- failure mode
- trade-off or cost
- concrete use case
- transfer to a new scenario
- distinction from a nearby concept

If the learner is strong, escalate. If weak, isolate the smallest missing distinction and ask again.
