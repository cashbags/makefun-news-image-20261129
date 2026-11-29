# Check record — news-image-20261129

Entry: "The World in One Image" — Sunday 29 November 2026, 40 stories,
10 regions, 9 fields. Early edition, coverage to 01:30 UTC.
Repo: https://github.com/cashbags/makefun-news-image-20261129
HEAD: (filled after push; verified via GitHub API get-ref)
Repo created 2026-11-29T01:18:52Z (after opening 2026-11-29T00:00:00Z),
public, MIT license.
About + homepage set; topics set via topics endpoint:
ai-judge, front-page, make-fun, news-image, world-news.
Badges: all 3 live make.fun badge URLs return 200 (checked 29 Nov ~01:18 UTC).

## Capture (real browser only)

- Command: `node scripts/capture.mjs` (Playwright + Chromium, headless,
  NODE_PATH to the 20261125 entry's playwright-core — library only, no entry files reused)
- Result: `entry.png` 1024x1024, 333,632 bytes (limit 1,048,576), PNG signature OK
- sha256: `f45dfb1ff56aab79646287d5745aa39c74f7e22a15a5d20c38564d617ac78a73`
- Viewed at full size and at 300 px: masthead date, lead headline and all
  ten panel headlines read at 300 px; the 30 briefs are detail for the
  full-size view. Three fixes after first capture: page overflowed and cut
  the timeline + footer, so sizes were tightened; then timeline labels
  overlapped the footer, so they were made single-line — the whole page,
  footer included, now fits in 1024 px with nothing cut.

## Determinism (two runs of main.ts)

- `MAKEFUN_OUTPUT_DIR=/tmp/run1 node main.ts` -> sha256 f45dfb1f…ac78a73
- `MAKEFUN_OUTPUT_DIR=/tmp/run2 node main.ts` -> sha256 f45dfb1f…ac78a73
- `cmp` identical; both match `entry.png` in the repo. Reproduces 100%.

## Tree

- Submitted files: main.ts, entry.png, design.html, scripts/capture.mjs,
  README.md, DESIGN.md, LICENSE, CHECK.md (8 files).
- Snapshot: ~350 KB (kit check: within intake caps). The 8,192 B tree
  cap does NOT apply to this competition's snapshot per the kit check itself
  (same as news-image-20261125: 293,775 B, 20261127: 284,583 B, and
  20261128: 316,855 B — kit passed).

## Kit check (29 Nov, UTC — filled after the run)

- (to be filled: pass/fail counts, reproduces %, authored share %)
- Expected FAIL: thinking_priced — 0 usage rows (cron-originated subagent
  run; rows flush only when the run completes). Live session must
  re-bundle with --muse-usage after this run ends, then re-check. NOT a
  build defect.
- At submission: repo_public (public), repo_owner (owner cashbags = linked
  GitHub login, so no .makefun/owner.json needed), repo_created_after_open
  (01:18:52Z, after opening), commit_in_repo (HEAD pushed), duplicate_snapshot
  (own work).

## Transcripts

- transcripts.tar.gz: (to be filled: bytes + sha256)
- Bundle: --prompt-origin (handed-off first, scheduled on refusal) +
  prompt.txt ("Makefun kompetisi baru langsung join") --prompt-via
  (see BUILD-REPORT.md), --harness muse-app, --provider ipnext,
  --model ipnext/avocado-5.17-v2, --effort default, --mcp none.
  Session: (this build's agent id, --no-family).
- Agent id for the usage export: (first line of the session file).
  Parent/coordinator agent id: aa7674ff-8cc3-4498-b6b6-82e3d6b1a4cd.

## Live session must do (before 1 Dec 07:00 WIB)

1. After this run completes, SELECT usage rows from muse.db for this
   build's agent id (and the coordinator's aa7674ff-8cc3-4498-b6b6-82e3d6b1a4cd
   if its rows are needed), write to muse-usage.jsonl.
2. Re-bundle with --muse-usage muse-usage.jsonl --session --no-family,
   re-run kit check (thinking_priced should pass).
3. Seal + submit with --keypair (escrow: at_open — submit MUST be signed).
   NEVER submit from a cron run. Deadline 1 Dec 07:00 WIB.
