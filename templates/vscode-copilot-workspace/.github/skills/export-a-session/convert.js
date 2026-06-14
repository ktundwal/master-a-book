#!/usr/bin/env node
/**
 * Convert a VS Code Copilot Chat transcript (.jsonl) into readable Markdown.
 *
 * Usage:
 *   node convert.js <input.jsonl> <output.md | output-dir/> [--title "Custom title"]
 *
 * If the output path is a directory (or ends with "/"), a filename is generated
 * from the session start date and a slug of the first user message.
 *
 * The transcript format is newline-delimited JSON. Each line is an object with
 * { type, data, id, timestamp, parentId }. Known types:
 *   session.start            data: { sessionId, version, producer, copilotVersion, vscodeVersion, startTime }
 *   user.message             data: { content, attachments }
 *   assistant.turn_start     (structural marker)
 *   assistant.message        data: { messageId, content, toolRequests[], reasoningText }
 *   assistant.turn_end       (structural marker)
 *   tool.execution_start     data: { toolCallId, toolName, arguments }
 *   tool.execution_complete  data: { toolCallId, success }
 */

const fs = require("fs");
const path = require("path");

function parseArgs(argv) {
  const args = { _: [], title: null };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--title") {
      args.title = argv[++i] || null;
    } else {
      args._.push(a);
    }
  }
  return args;
}

function readRecords(file) {
  const text = fs.readFileSync(file, "utf8");
  const records = [];
  for (const line of text.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    try {
      records.push(JSON.parse(trimmed));
    } catch {
      // Skip malformed lines rather than aborting the whole export.
    }
  }
  return records;
}

function slugify(text, maxWords = 7) {
  return (
    (text || "session")
      .toLowerCase()
      .replace(/[`*_#>~\[\]()]/g, " ")
      .replace(/[^a-z0-9\s-]/g, " ")
      .trim()
      .split(/\s+/)
      .slice(0, maxWords)
      .join("-")
      .replace(/-+/g, "-")
      .replace(/^-|-$/g, "") || "session"
  );
}

function fmtDate(iso) {
  if (!iso) return "unknown";
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  return d.toISOString().replace("T", " ").replace(/\.\d+Z$/, " UTC");
}

function truncate(str, n) {
  if (str == null) return "";
  const s = String(str).replace(/\s+/g, " ").trim();
  return s.length > n ? s.slice(0, n - 1) + "\u2026" : s;
}

/** Produce a short, human-readable descriptor of a tool call's arguments. */
function summarizeArgs(args) {
  if (args == null) return "";
  let obj = args;
  if (typeof args === "string") {
    try {
      obj = JSON.parse(args);
    } catch {
      return truncate(args, 100);
    }
  }
  if (typeof obj !== "object") return truncate(String(obj), 100);

  if (obj.filePath) return "`" + obj.filePath + "`";
  if (obj.path) return "`" + obj.path + "`";
  if (Array.isArray(obj.filePaths) && obj.filePaths.length)
    return "`" + obj.filePaths.join("`, `") + "`";
  if (obj.command) return "`" + truncate(obj.command, 120) + "`";
  if (obj.query) return '"' + truncate(obj.query, 100) + '"';
  if (Array.isArray(obj.urls) && obj.urls.length)
    return obj.urls.map((u) => "<" + u + ">").join(", ");
  if (obj.url) return "<" + obj.url + ">";
  if (obj.includePattern || obj.filePattern)
    return "`" + (obj.includePattern || obj.filePattern) + "`";
  if (Array.isArray(obj.todoList))
    return obj.todoList.length + " items";
  const keys = Object.keys(obj);
  if (!keys.length) return "";
  return truncate(keys.join(", "), 80);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const input = args._[0];
  let output = args._[1];

  if (!input || !output) {
    console.error(
      'Usage: node convert.js <input.jsonl> <output.md | output-dir/> [--title "Custom title"]'
    );
    process.exit(1);
  }
  if (!fs.existsSync(input)) {
    console.error("Input file not found: " + input);
    process.exit(1);
  }

  const records = readRecords(input);
  if (!records.length) {
    console.error("No records parsed from transcript.");
    process.exit(1);
  }

  const start = records.find((r) => r.type === "session.start");
  const meta = (start && start.data) || {};
  const firstUser = records.find((r) => r.type === "user.message");
  const firstUserText = firstUser && firstUser.data ? firstUser.data.content : "";

  // Build tool success map from completion records.
  const toolSuccess = new Map();
  for (const r of records) {
    if (r.type === "tool.execution_complete" && r.data) {
      toolSuccess.set(r.data.toolCallId, r.data.success);
    }
  }

  const counts = {
    user: records.filter((r) => r.type === "user.message").length,
    assistant: records.filter((r) => r.type === "assistant.message").length,
    tools: records.filter((r) => r.type === "tool.execution_start").length,
  };

  const lastTs =
    records[records.length - 1] && records[records.length - 1].timestamp;

  const startIso = meta.startTime || (firstUser && firstUser.timestamp);
  const datePrefix = (startIso ? new Date(startIso) : new Date())
    .toISOString()
    .slice(0, 10);

  const title = args.title || truncate(firstUserText, 70) || "Chat session";

  // Resolve output path: if a directory, generate a filename.
  const looksLikeDir =
    output.endsWith("/") ||
    output.endsWith(path.sep) ||
    (fs.existsSync(output) && fs.statSync(output).isDirectory());
  if (looksLikeDir) {
    const slug = slugify(args.title || firstUserText);
    output = path.join(output, `${datePrefix}-${slug}.md`);
  }
  fs.mkdirSync(path.dirname(output), { recursive: true });

  // Render Markdown.
  const out = [];
  out.push(`# ${title}`);
  out.push("");
  out.push("> Exported from a VS Code Copilot Chat transcript (`.jsonl`).");
  out.push("");
  out.push("| Field | Value |");
  out.push("| --- | --- |");
  out.push(`| Session ID | \`${meta.sessionId || "unknown"}\` |`);
  out.push(`| Started | ${fmtDate(startIso)} |`);
  out.push(`| Ended | ${fmtDate(lastTs)} |`);
  out.push(`| Producer | ${meta.producer || "unknown"} |`);
  out.push(`| Copilot version | ${meta.copilotVersion || "unknown"} |`);
  out.push(`| VS Code version | ${meta.vscodeVersion || "unknown"} |`);
  out.push(
    `| Messages | ${counts.user} user / ${counts.assistant} assistant |`
  );
  out.push(`| Tool calls | ${counts.tools} |`);
  out.push("");
  out.push("---");
  out.push("");

  let lastRole = null;
  let turn = 0;

  for (const r of records) {
    if (r.type === "user.message") {
      const content = (r.data && r.data.content) || "";
      turn++;
      out.push(`## User`);
      out.push("");
      out.push(content.trim() || "_(empty message)_");
      out.push("");
      lastRole = "user";
    } else if (r.type === "assistant.message") {
      const d = r.data || {};
      const content = (d.content || "").trim();
      const reasoning = (d.reasoningText || "").trim();
      const toolRequests = Array.isArray(d.toolRequests) ? d.toolRequests : [];

      if (lastRole !== "assistant") {
        out.push(`## Assistant`);
        out.push("");
      }

      if (reasoning) {
        out.push("<details><summary>Reasoning</summary>");
        out.push("");
        out.push(reasoning);
        out.push("");
        out.push("</details>");
        out.push("");
      }

      if (content) {
        out.push(content);
        out.push("");
      }

      if (toolRequests.length) {
        out.push("**Tool calls:**");
        out.push("");
        for (const t of toolRequests) {
          const ok = toolSuccess.get(t.toolCallId);
          const marker = ok === true ? "ok" : ok === false ? "failed" : "pending";
          const desc = summarizeArgs(t.arguments);
          out.push(`- \`${t.name}\`${desc ? " " + desc : ""} — ${marker}`);
        }
        out.push("");
      }

      lastRole = "assistant";
    }
    // turn_start / turn_end / tool.* records are folded into the above.
  }

  out.push("---");
  out.push("");
  out.push(
    `_Exported ${fmtDate(new Date().toISOString())} from \`${path.basename(
      input
    )}\`._`
  );
  out.push("");

  fs.writeFileSync(output, out.join("\n"), "utf8");
  console.log("Wrote " + output);
  console.log(
    `  ${counts.user} user / ${counts.assistant} assistant messages, ${counts.tools} tool calls`
  );
}

main();
