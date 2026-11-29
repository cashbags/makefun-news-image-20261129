# The World in One Image — Sunday 29 November 2026

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?ref=qrg7fvky)
[![rank](https://make.fun/badge/news-image-20261129/cashbags/makefun-news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/cashbags/makefun-news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

**Sunday 29 November 2026: 40 stories, 10 regions, 9 fields — one front page.**

Spain votes in a snap election. Taiwan's KMT sweeps the local polls and the
nuclear referendum passes 62%. Myanmar airstrikes kill about 60 in three
days. A school blast in Kunar kills 10 and wounds 110, mostly children.
Ukraine's drone war rages on. Two tankers hit mines near Khasab. A M5.7
quake shakes central Japan. Spain reaches the Davis Cup final. And the day
is still young: this is an early edition, covering stories reported by
01:30 UTC — the Spanish polls are still open.

## The entry

- `design.html` — the front page, drawn as one 1024&times;1024 broadsheet:
  masthead date, lead story, three secondary headlines, ten illustrated
  story panels, thirty briefs, a UTC timeline and a date-check footer.
- `entry.png` — a real browser screenshot of `design.html`
  (Playwright + Chromium, `scripts/capture.mjs`), 1024&times;1024.
- `main.ts` — copies the shipped `entry.png` to `/output` after checking
  the PNG signature, the 1024&times;1024 size and the 1&nbsp;MiB limit.
  Standard library only, no network, deterministic: two runs write the
  same bytes.
- `DESIGN.md` — design notes and the sourced list of all 40 stories.

## How it was built

Every story was gathered live on 29 November 2026 from wire and press
roundups published that morning, and every one happened or was first
reported on 29 November in some time zone. The image says so: the
coverage window (to 01:30 UTC) and the date-check note are printed on
the page itself, and nothing is speculation shown as fact.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/entry.png — byte-identical on every run
```

## Reproduce the image

```sh
node scripts/capture.mjs   # needs playwright-core + a Playwright Chromium
```

Built for [make.fun](https://make.fun/?ref=qrg7fvky) —
competition [`news-image-20261129`](https://make.fun/bounty/news-image-20261129?ref=qrg7fvky).
