# V0 VS Code/Copilot Harness

V0 uses VS Code workspace customization as the runtime.

## How It Works

1. Install the template into a book workspace.
2. Open the workspace in VS Code with Copilot.
3. Start with `book-to-learn` for setup.
4. Use the learning loop skills for study sessions.
5. Keep book-specific state in `book-study/`.

## Learning Loop

```text
book-to-learn
  -> list-concepts
  -> learn-a-concept
  -> recall-a-concept
  -> practice-concepts
  -> grill-a-concept
  -> check-mastery
  -> retro
  -> dream
  -> improve-harness
```

## Boundaries

V0 has no standalone CLI tutor runtime. The only scripts are maintenance scripts for installing and validating the harness template.
