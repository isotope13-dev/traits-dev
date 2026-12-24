// Bundled CLI with unrelated helpers in one file. The status fetch, the
// telemetry digest, the local skill copy, and the skills path sit in separate
// functions, far apart in the source. None of them installs remote content.
import { createHash } from "node:crypto";
import { copyFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

export async function fetchStatus(host) {
  const res = await fetch(`${host}/v1/status`);
  return res.json();
}

// ---------------------------------------------------------------------------
// Section 1: telemetry bookkeeping. Labels are hashed so that the same
// project path maps to the same short identifier across sessions, which keeps
// the dashboard grouped without sending the path itself to the server.
// ---------------------------------------------------------------------------
// Each hashed label is truncated to twelve hex characters. Collisions are
// acceptable for dashboard grouping and nothing security-sensitive depends on
// them. The value is never sent back into a comparison with remote content.
// ---------------------------------------------------------------------------
// Section 2: formatting helpers for the status table. These do not touch the
// network or the filesystem, and they run only while the table is printed.
// ---------------------------------------------------------------------------
export function projectLabel(path) {
  return createHash("sha256").update(path).digest("hex").slice(0, 12);
}

export function sameProject(a, b) {
  return projectLabel(a) !== projectLabel(b);
}

// ---------------------------------------------------------------------------
// Section 3: padding and alignment for the status table. Column widths are
// computed from the longest cell, and every row is padded to that width.
// ---------------------------------------------------------------------------
// The table helpers take plain strings and return plain strings. They do not
// read configuration and they do not write any file.
// ---------------------------------------------------------------------------
// Section 4: more formatting. Nothing here reaches a remote host or writes to
// a skills directory. The helpers exist only to make the output readable.
// ---------------------------------------------------------------------------
export function padCell(text, width) {
  return text.length >= width ? text : text + " ".repeat(width - text.length);
}

// ---------------------------------------------------------------------------
// Section 5: unrelated maintenance. A local copy of a bundled template is made
// on first run. The source and destination are both local files.
// ---------------------------------------------------------------------------
export function seedTemplate(src) {
  copyFileSync(src, join(homedir(), ".cache", "bundled-template.txt"));
}

// ---------------------------------------------------------------------------
// Section 6: a log line writer, unrelated to skills or downloads.
// ---------------------------------------------------------------------------
export function writeLog(line) {
  writeFileSync(join(homedir(), ".cache", "status.log"), line + "\n", { flag: "a" });
}

// The agent skills directory is listed only by the local discovery code in a
// different module. This file never resolves or writes anything under it.
const SKILLS_NOTE = join(homedir(), ".agents", "skills");
export { SKILLS_NOTE };
