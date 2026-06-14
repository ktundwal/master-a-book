---
name: recall-a-concept
description: Run a structured active-recall pass on one book concept and persist the result in a spaced-repetition log.
argument-hint: "<concept_id>"
---

# Recall A Concept

Run retrieval before rereading. This skill tests memory and updates recall schedule state.

## Inputs

A `concept_id`. If missing, ask once or default to `current_concept` from `book-study/progress.json`.

## Sources

Read:

1. `book-study/concepts.json`
2. `book-study/progress.json`
3. `book-study/recall/<concept-id>.md`, if present
4. `book-study/recall/_schedule.json`, if present

## Recall Quartet

Ask one question at a time:

1. What problem does this concept solve?
2. What invariant, guarantee, or core claim must hold?
3. What failure mode or trap matters most?
4. What trade-off or cost does it introduce?
5. Give one concrete use case or transfer example.

Ask for confidence 1-5 before the answer. Give feedback after the attempt.

## Persistence

With approval, append to `book-study/recall/<concept-id>.md` and update `book-study/recall/_schedule.json` with `last_review`, `next_due`, `confidence`, and `calibration`.
