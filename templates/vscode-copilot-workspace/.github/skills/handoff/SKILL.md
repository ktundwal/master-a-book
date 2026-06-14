---
name: handoff
description: Compact the current study session into a handoff document so another machine, agent, or future-you can resume exactly where the session ended.
argument-hint: "<optional focus>"
---

# Handoff

Write a short resume pointer for the next agent or future learner.

## Sources

Read:

1. `book-study/progress.json`
2. `book-study/concepts.json`
3. Recent files in `sessions/`, `book-study/recall/`, and `book-study/artifacts/`
4. Current unresolved questions from the conversation if available

## Output

With approval, write `book-study/handoff.md`:

```markdown
# Handoff

## Current State
- Current concept: <id + title>
- Status: <status>
- Last useful artifact: <path>

## What Just Happened
- <brief bullets>

## Open Loops
- <confusion / pending check / missing source>

## Next Action
- Invoke <one skill> on <one concept>.
```

Handoffs are not history. It is fine to overwrite the previous handoff after showing the update.
