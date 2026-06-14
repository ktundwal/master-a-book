# Roadmap

## V0: VS Code/Copilot Harness

- Reusable workspace-local skills.
- File-based `book-study/` state.
- Safe install and validation scripts.
- DDIA as customer zero.
- No standalone runtime, provider API, voice stack, or hosted backend.

## V1: Standalone CLI

Commands likely include:

```text
master-a-book init
master-a-book ingest <source>
master-a-book list
master-a-book learn
master-a-book recall
master-a-book practice
master-a-book check
master-a-book retro
```

V1 introduces provider interfaces such as `TutorModel`, `WorkspaceStore`, `SourceReader`, `ConceptPlanner`, `ProgressTracker`, and `RecallScheduler`.

## V1.5: Local Model Support

Add local/offline model options such as Ollama or another OpenAI-compatible endpoint. The product should clearly show when book context leaves the machine.

## V2: Voice Tutor

Add voice over the same tutor turn protocol:

```text
master-a-book voice recall
master-a-book voice practice
master-a-book voice check
```

Provider interfaces: `SpeechToTextProvider`, `TextToSpeechProvider`, and `VoiceSessionRecorder`.

## V3: Optional Hosted Product

Managed sync, provider billing, shared public-domain book templates, and team/classroom modes. The hosted product must not be required for the open-source CLI to remain useful.
