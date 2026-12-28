// Tests scripts/seo-due.sh with a stand-in for GitHub's API. Run: node scripts/test-seo-due.mjs
import { execFileSync } from "node:child_process";
import { chmodSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const dir = mkdtempSync(join(tmpdir(), "seo-due-"));
// Answers `gh api <path> --jq <filter>` from $FAKE, applying the real date filter and jq.
writeFileSync(
  join(dir, "gh"),
  `#!/usr/bin/env bash
path="$2"; filter="$4"
case "$path" in
  */pulls*) echo "$PULLS" ;;
  */jobs) id="\${path%/jobs}"; id="\${id##*/}"
    jq -c --arg id "$id" '{jobs: [.[] | select((.id|tostring) == $id) | {name: "seo-agent", conclusion: .result, steps: (if .result == "skipped" then [] else [1] end)}]}' <<< "$FAKE" ;;
  *) from="\${path##*created=%3E%3D}"
    jq -c --arg from "$from" '{workflow_runs: [.[] | select(.at >= $from) | {id, display_title: (.title // "SEO agent (weekly)")}]}' <<< "$FAKE" ;;
esac | jq -r "$filter"
`,
);
chmodSync(join(dir, "gh"), 0o755);

const MONDAY = "2027-01-04T00:20:00Z"; // Monday 05:50 IST
const run = (id, at, result, title) => ({ id, at, result, title });
const cases = [
  ["first start on Monday runs", MONDAY, [], true],
  ["last week's run does not count", MONDAY, [run(1, "2026-12-28T07:15:00Z", "success")], true],
  ["second start stops after a success", "2027-01-04T03:30:00Z", [run(1, MONDAY, "success")], false],
  ["Tuesday catches up a missed Monday", "2027-01-05T04:00:00Z", [], true],
  ["Sunday still sees Monday's success", "2027-01-10T18:00:00Z", [run(1, MONDAY, "success")], false],
  ["a new week begins Monday 00:00 IST", "2027-01-10T18:30:00Z", [run(1, MONDAY, "success")], true],
  ["one failure is retried", "2027-01-04T03:30:00Z", [run(1, MONDAY, "failure")], true],
  ["two failures wait for a person", "2027-01-04T06:00:00Z", [run(1, MONDAY, "failure"), run(2, "2027-01-04T03:30:00Z", "cancelled")], false],
  ["starts that did nothing do not count", "2027-01-04T06:00:00Z", [run(1, MONDAY, "skipped")], true],
  ["a data test does not count", "2027-01-04T06:00:00Z", [run(1, MONDAY, "success", "SEO agent (data test only)")], true],
  ["a start by hand always runs", "2027-01-04T06:00:00Z", [run(1, MONDAY, "success")], true, "workflow_dispatch"],
  ["an unmerged weekly pull request blocks a new run", MONDAY, [], false, "schedule", "", "seo/weekly-2026-12-28-9"],
  ["another open pull request does not", MONDAY, [], true, "schedule", "", "seo/other-work"],
  ["the backup start respects a finished run", "2027-01-04T06:00:00Z", [run(1, MONDAY, "success")], false, "workflow_dispatch", "true"],
];

let bad = 0;
for (const [name, now, runs, expected, event = "schedule", onlyIfDue = "", pull = ""] of cases) {
  const output = join(dir, "output");
  writeFileSync(output, "");
  execFileSync("bash", ["scripts/seo-due.sh"], {
    env: {
      ...process.env,
      PATH: `${dir}:${process.env.PATH}`,
      FAKE: JSON.stringify(runs),
      PULLS: JSON.stringify(pull ? [{ number: 5, head: { ref: pull } }] : []),
      SEO_NOW: String(Date.parse(now) / 1000),
      GITHUB_EVENT_NAME: event,
      ONLY_IF_DUE: onlyIfDue,
      GITHUB_REPOSITORY: "owner/repo",
      GITHUB_RUN_ID: "999",
      GITHUB_OUTPUT: output,
    },
  });
  const ok = readFileSync(output, "utf8").trim() === `run=${expected}`;
  if (!ok) bad++;
  console.log(`${ok ? "ok  " : "FAIL"} ${name}`);
}
rmSync(dir, { recursive: true });
process.exit(bad ? 1 : 0);
