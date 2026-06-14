# master-a-book

`master-a-book` is a local-first learning harness for turning a serious book into a durable mastery environment.

It is not a summarizer. It helps a learner build capability through retrieval, generation, spaced recall, varied practice, calibration, and mastery checks.

## Status

V0 is a VS Code/Copilot workspace harness: reusable skills, schemas, templates, validation, and a safe installer. The standalone CLI, local model support, voice tutor, and hosted product are roadmap items.

## V0 Install Shape

```text
master-a-book repo
  templates/vscode-copilot-workspace/
    .github/skills/
    .github/copilot-instructions.md
    book-study/
    CONTEXT.md
    README.md
```

A book workspace owns its content and progress. The harness owns reusable workflow files.

## Try The Template

```bash
npm run validate
node scripts/install-v0-harness.mjs --target /path/to/book-workspace --dry-run
node scripts/install-v0-harness.mjs --target /path/to/book-workspace --apply
```

By default, the installer is conservative. It does not silently overwrite existing book data.

## Customer Zero

The first real customer is a private DDIA study workspace. It proves the harness on a difficult technical book without redistributing copyrighted book content.

## Repository Boundary

This repo should contain:

- reusable skills
- JSON schemas
- workspace templates
- validation/install scripts
- public docs and roadmap
- public-domain or permissively licensed examples

This repo should not contain:

- copyrighted book text
- private learner notes
- private progress logs
- private session transcripts
- API keys or provider credentials

## License

MIT License. See `LICENSE`.
