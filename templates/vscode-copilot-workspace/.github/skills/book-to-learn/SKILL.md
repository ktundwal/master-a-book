---
name: book-to-learn
description: Use when starting a new book mastery workspace, adapting master-a-book to a book, or turning source material into a concept map and progress system.
argument-hint: "<book title or source path>"
---

# Book To Learn

Bootstrap a `master-a-book` workspace for one book. This is setup, not tutoring: the output is a concept map, progress system, and study loop that later skills can use.

## Trigger Fit

Use when the user wants to master a new book, turn a source file into concepts, or create a fresh book learning harness.

Do not use inside an already-initialized study session. Use `list-concepts`, `learn-a-concept`, `recall-a-concept`, or `practice-concepts` instead.

## Principle

Do not summarize the book into passive notes. Create a system that makes the learner demonstrate capability over time.

## Intake

Ask one question at a time:

1. What book: title, author, edition, source format?
2. Why learn it: interview, work, exam, research, writing, curiosity?
3. What does mastery mean: explain, apply, teach, solve problems, pass an interview?
4. What source material exists: PDF, EPUB, markdown, notes, table of contents?
5. What order: cover-to-cover, goal-first, interview-first, prerequisite-first?
6. What outputs prove learning: explanations, labs, essays, diagrams, flashcards, oral recall?
7. How long per session? Default: 20-30 minutes.
8. How strict should mastery checks be: casual, exam-style, interview-pressure?

## Source Handling

- Do not assume book content can be redistributed.
- Do not copy large copyrighted passages into artifacts.
- Prefer concept titles, learner-authored summaries, small references, and source pointers.
- If the source is unavailable, scaffold from the table of contents and mark concepts as `needs_source_review`.

## Proposed Workspace

Before writing files, propose this shape and ask for approval:

```text
book-study/
  manifest.json
  concepts.json
  progress.json
  quiz_system.json
  recall/
  artifacts/
  specs/
CONTEXT.md
README.md
memory/
sessions/
resources/
```

## Core Files

- `manifest.json`: book metadata, learning goal, mastery target, order, session size.
- `concepts.json`: stable concept IDs, source refs, prerequisites, focus, mastery claim.
- `progress.json`: current concept, statuses, completed concepts, last session date.
- `quiz_system.json`: quick, standard, and mastery prompts per concept.

## Bootstrap Output

```markdown
## Book Harness Plan
- Book: <title, author, edition>
- Goal: <why this matters>
- Mastery target: <capability claim>
- Source status: <available / partial / missing>
- Concept count: <N estimated>
- Order: <chosen order>
- Session size: <minutes>
- First 4 concepts: <ids + titles>
- Files to create/update: <list>
- Risks: <copyright, source quality, concept granularity, LLM/provider limits>
```

Ask for approval before writing files.

## V0 Boundary

V0 assumes a VS Code/Copilot workspace and human-approved file writes. Do not require a standalone CLI, voice stack, hosted backend, or LLM provider API key.
