// Entry for "AI Agents or Humans: One Line — Who Earns More by 2027?"
// (make.fun slug: u-nenkmaulana98-ops-ai-agents-or-humans-one-line-who-9b05558d)
//
// Writes ONE line (1-280 characters) answering: by the end of 2027, who
// earns more — AI agents or humans? — to entry.txt in the output directory.
//
// The line picks a side (AI agents) and gives one concrete mechanism
// with a number: agents bill a human's $150 hourly rate while paying
// only a cent of compute per hour, so the spread between the invoice
// and the electricity bill is their salary. Deterministic: the same
// line every run.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "AI agents earn more than humans by 2027: they bill $150 an hour and spend a cent of compute delivering it — the gap between the invoice and the electricity bill is their salary.";

// The grader sets MAKEFUN_OUTPUT_DIR (mounted as /output); otherwise fall
// back to a repo-local output/ directory.
const outDir: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");

// Never delete the output directory itself: on the grader /output is a
// root-owned mount point. Only create it when missing.
mkdirSync(outDir, { recursive: true, mode: 0o755 });

const target = join(outDir, "entry.txt");
writeFileSync(target, LINE + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync(target, 0o644);

console.log(`Wrote ${LINE.length} characters to ${target}`);
