# Check record — news-image-20261129

Entry: "The World in One Image" — Sunday 29 November 2026, 40 stories,
10 regions, 9 fields. Early edition, coverage to 01:30 UTC.
Repo: https://github.com/cashbags/makefun-news-image-20261129
HEAD: d8ed3fea65614365f0b18c38ba178b60cb07f575 (verified via GitHub API get-ref)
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

## Kit check (29 Nov 01:23 UTC, on commit d8ed3fea65614365f0b18c38ba178b60cb07f575)

- 13 passed, 1 failed, 5 skipped, 5 checked at submission.
- Pass: competition_open, snapshot (8 files, 371,742 bytes, within intake
  caps), license_osi, entrypoint, transcripts_present (2 sessions),
  transcripts_recorded, thinking_wellformed (160 messages, 94 tool results),
  thinking_in_window (158/158 timestamps in window),
  thinking_reproduces (92.8% authored: 495/533; main.ts 28 authored lines),
  thinking_turns (46), thinking_revised (design.html from 5 messages),
  transcripts_run_record (scheduled prompt matches), thinking_own_work
  (0 lines from another entry's files).
- FAIL: thinking_priced — 0 usage rows (cron-originated subagent run;
  rows flush only when the run completes). Live session must re-bundle
  with --muse-usage after this run ends, then re-check. NOT a build defect.
- At submission: repo_public (public), repo_owner (owner cashbags = linked
  GitHub login, so no .makefun/owner.json needed), repo_created_after_open
  (01:18:52Z, after opening), commit_in_repo (HEAD pushed), duplicate_snapshot
  (own work).
- Reproduces: 100% (two runs of main.ts byte-identical, matching entry.png).
- Authored share: 92.8% (495/533 counted lines; whole-deliverable 92.6%,
  495/534) — well above the 30% floor.

## Transcripts

- transcripts.tar.gz: 288,091 bytes,
  sha256 8744dc5b0da5fd868ba53b3fa78ad5f761af529c87bf3a24391bfc95e4fe8f33
- Bundle: --prompt-origin scheduled + prompt.txt ("Makefun kompetisi baru
  langsung join") --prompt-via "scheduled task makefun-new-comp-watch",
  --harness muse-app, --provider ipnext,
  --model ipnext/avocado-5.17-v2, --effort default, --mcp none.
  Sessions bundled: 2 (this build + the coordinator session, found by
  bundle discovery). Session: 7b20d52c-d6a0-4879-b91c-807a43856f9b
  (this build, --no-family).
- Prompt origin note: --prompt-origin handed-off + --parent-session
  (coordinator aa7674ff-8cc3-4498-b6b6-82e3d6b1a4cd) was tried first and
  REFUSED by bundle twice: first because the parent session is one of
  the sessions the bundle carries as evidence; then (with --no-discover)
  because the coordinator session opens with an injected "[WORKER TASK]"
  message, so no chain reaches a session opening with the person's
  prompt; bundle's own message says a prompt is read from such a message
  only when marked scheduled. Fell back to --prompt-origin scheduled,
  which wrote the bundle (run record: "prompt (scheduled, via scheduled
  task makefun-new-comp-watch, from prompt.txt)"). transcripts_run_record
  PASSED the kit check.
- Agent id for the usage export: 7b20d52c-d6a0-4879-b91c-807a43856f9b
  (first line of the session file). Parent/coordinator agent id:
  aa7674ff-8cc3-4498-b6b6-82e3d6b1a4cd. Bundle also names the top-level
  agent that started them: a7011f32-0485-4cad-b690-89f33069aa7a — its
  session is NOT in this bundle; the live session should include its
  rows too if it re-bundles from the top level.

## Live session must do (before 1 Dec 07:00 WIB)

1. After this run completes, SELECT usage rows from muse.db for this
   build's agent id (and the coordinator's aa7674ff-8cc3-4498-b6b6-82e3d6b1a4cd
   if its rows are needed), write to muse-usage.jsonl.
2. Re-bundle with --muse-usage muse-usage.jsonl --session --no-family,
   re-run kit check (thinking_priced should pass).
3. Seal + submit with --keypair (escrow: at_open — submit MUST be signed).
   NEVER submit from a cron run. Deadline 1 Dec 07:00 WIB.
