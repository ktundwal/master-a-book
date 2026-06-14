---
name: export-a-session
description: Use when the user asks to persist, export, save, archive, or back up a VS Code Copilot chat session/conversation to a readable Markdown file in the workspace.
argument-hint: "[session id, transcript path, or 'this session'] [optional title]"
disable-model-invocation: false
---

# Export A Session

## Purpose

Convert a VS Code Copilot Chat transcript (`.jsonl`) into a clean, readable
Markdown file saved under `sessions/` at the workspace root. Use this to keep a
durable, reviewable record of a coding/study conversation without depending on
any third-party extension.

A bundled Node script does the conversion:
`.github/skills/export-a-session/convert.js` (no dependencies).

## When to use

- "Persist / export / save / archive this chat session."
- "Back up our conversation to the workspace."
- Exporting an older session by id or by transcript file path.

## Where transcripts live

VS Code writes one JSONL transcript per chat session under the per-workspace
storage directory. The base path depends on OS and VS Code build:

| OS | Base |
| --- | --- |
| macOS | `~/Library/Application Support/Code/User/workspaceStorage` |
| Linux | `~/.config/Code/User/workspaceStorage` |
| Windows | `%APPDATA%\Code\User\workspaceStorage` |

Then: `<workspace-hash>/GitHub.copilot-chat/transcripts/<sessionId>.jsonl`.
For VS Code Insiders, replace `Code` with `Code - Insiders`.

Each transcript is newline-delimited JSON. Record types: `session.start`,
`user.message`, `assistant.message` (carries `content`, `toolRequests`,
`reasoningText`), and `tool.execution_start` / `tool.execution_complete`.

## Steps

1. **Locate the transcript.**
   - If the user gave a path, use it.
   - For "this session" / "current session", pick the most recently modified
     transcript (it is being actively written):

     ```bash
     BASE="$HOME/Library/Application Support/Code/User/workspaceStorage"   # adjust per OS
     ls -t "$BASE"/*/GitHub.copilot-chat/transcripts/*.jsonl 2>/dev/null | head -1
     ```

   - To disambiguate to the current workspace, the folder whose
     `<workspace-hash>/workspace.json` references the workspace path is the
     right one. Note that `workspace.json` stores the folder as a
     percent-encoded `file://` URI (spaces become `%20`), so match on a
     distinctive, space-free segment of your path rather than `basename`:

     ```bash
    grep -rl "book-workspace-folder-name" "$BASE"/*/workspace.json 2>/dev/null
     ```

2. **Run the converter** from the workspace root. Output to `sessions/` (a
   filename is generated from the start date + a slug); pass an optional
   `--title`:

   ```bash
      node ".github/skills/export-a-session/convert.js" \
     "/abs/path/to/<sessionId>.jsonl" \
     "sessions/" \
     --title "Short descriptive title"
   ```

   Or write to an explicit file path instead of a directory:

   ```bash
      node ".github/skills/export-a-session/convert.js" "<input>.jsonl" "sessions/my-session.md"
   ```

3. **Verify** the result: confirm line count, that the file ends with the export
   footer, and that `<details>` open/close counts match:

   ```bash
   grep -c '<details>'  sessions/<file>.md
   grep -c '</details>' sessions/<file>.md
   ```

4. **Report** the saved path and message/tool-call counts. Do not overwrite an
   existing export without asking; choose a new filename or confirm first.

## Output format

- A metadata table (session id, start/end, versions, message and tool counts).
- `## User` and `## Assistant` sections in order.
- Tool calls rendered as a compact list with a short argument descriptor and an
  `ok` / `failed` / `pending` status (transcripts store success, not full tool
  output, so exports stay concise).
- Assistant reasoning, when present, is folded into a collapsible
  `<details><summary>Reasoning</summary>` block.

## Notes

- Output location is `sessions/` at the workspace root by user preference.
- VS Code also has a built-in `Chat: Export Chat...` command; this skill exists
  to produce consistent Markdown placed directly in the workspace.
- The converter skips malformed lines rather than aborting, so partial or
  in-progress transcripts still export.
