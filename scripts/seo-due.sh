#!/usr/bin/env bash
# Decides whether an automatic start of the weekly SEO agent has work to do. Used by
# the `due` job in .github/workflows/seo-agent.yml; writes run=true or run=false.
# Tests: node scripts/test-seo-due.mjs
#
# GitHub can start scheduled runs late or drop them, so the workflow has many start
# times. The first one that arrives from Monday onwards does the week's work and the
# others stop here. A failed run is retried once; after two failures it needs a person,
# because more retries would only use up the Claude plan.
set -euo pipefail

# Started by hand: always run.
if [ "$GITHUB_EVENT_NAME" != "schedule" ] && [ "${ONLY_IF_DUE:-}" != "true" ]; then
  echo "run=true" >> "$GITHUB_OUTPUT"; exit 0
fi

# The week starts on Monday 00:00 IST (Sunday 18:30 UTC). Second 0 of the Unix clock
# was a Thursday, so the first such moment was 3 days, 18 hours and 30 minutes later.
week=604800
first=$((3 * 86400 + 18 * 3600 + 1800))
now="${SEO_NOW:-$(date +%s)}"
since=$((first + (now - first) / week * week))
from="$(jq -rn "$since | todate")"

# Last week's pull request must be merged or closed first, or the new changes would clash
# with it. The daily starts then do this week's run by themselves.
waiting="$(gh api "repos/$GITHUB_REPOSITORY/pulls?state=open&per_page=100" \
  --jq '[.[] | select(.head.ref | startswith("seo/weekly-")) | .number][0] // empty')"
if [ -n "$waiting" ]; then
  echo "Pull request #$waiting is still waiting to be merged: not starting another run"
  echo "run=false" >> "$GITHUB_OUTPUT"; exit 0
fi

api="repos/$GITHUB_REPOSITORY/actions"
ids="$(gh api "$api/workflows/seo-agent.yml/runs?per_page=100&created=%3E%3D$from" \
  --jq '.workflow_runs[] | select(.display_title != "SEO agent (data test only)") | .id')"
failed=0
for id in $ids; do
  [ "$id" != "$GITHUB_RUN_ID" ] || continue
  # A start that found nothing to do skipped the seo-agent job; a skipped job has no steps.
  result="$(gh api "$api/runs/$id/jobs" \
    --jq '[.jobs[] | select(.name == "seo-agent" and (.steps | length) > 0) | .conclusion][0] // "skipped"')"
  case "$result" in
    skipped) ;;
    success)
      echo "Already done this week: https://github.com/$GITHUB_REPOSITORY/actions/runs/$id"
      echo "run=false" >> "$GITHUB_OUTPUT"; exit 0 ;;
    *) failed=$((failed + 1)) ;;
  esac
done
if [ "$failed" -ge 2 ]; then
  echo "Failed $failed times this week: waiting for a person"
  echo "run=false" >> "$GITHUB_OUTPUT"; exit 0
fi
echo "No finished run since $from ($failed failed): starting"
echo "run=true" >> "$GITHUB_OUTPUT"
