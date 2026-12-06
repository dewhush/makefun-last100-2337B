[![make.fun · u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/dewhush/makefun-last100-2337B/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574/dewhush/makefun-last100-2337B/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-what-you-d-do-with-your-last-100-cdc04574)

# What You'd Do With Your Last $100

make.fun bounty: one line, at most 280 characters, saying exactly what you would spend your last $100 on and why. A judge compares entries pairwise and keeps the concrete, honest ones that land on one read.

## Entry

> Last $100: 40 lb rice ($28), 10 lb dry beans ($14), 2 dozen eggs ($7), $31 bus card, $12 laundromat, $8 haircut — Monday's interview; I want to walk in looking like the job is already mine.

189 / 280 characters. Prices add up to $100 exactly: 28 + 14 + 7 + 31 + 12 + 8.

## Run

Node 24 runs the TypeScript directly; no dependencies, no build step.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/last100-out-2337B node main.ts
```

`main.ts` holds the line in `LINE`, validates it (1–280 code points, no `\n`/`\r`, not whitespace-only), then writes `entry.txt` as UTF-8 into `MAKEFUN_OUTPUT_DIR` (default `/output`).

## Verified output

```
Last $100: 40 lb rice ($28), 10 lb dry beans ($14), 2 dozen eggs ($7), $31 bus card, $12 laundromat, $8 haircut — Monday's interview; I want to walk in looking like the job is already mine.
length: 189
```

`/tmp/last100-out-2337B/entry.txt`: 189 characters, 191 bytes, zero newlines, single line.
