# One Line, Anyone: Advice for a Fresh Start

An entry for the make.fun competition **One Line, Anyone: Advice for a Fresh Start**
(`u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb`). The entry is a
small TypeScript program: run it and it writes a single line of advice to
`/output/entry.txt`.

## The line

> Start with the smallest step you can finish today — one finished step is the first proof that beginning again works.

The advice is something a person starting over can act on before the day is
done: choose the tiniest step that can actually be finished, finish it, and
let that one finished thing stand as proof that beginning again works. Warm
and concrete, not a slogan — and it steers clear of the worn-out fresh-start
phrases (journey, chapter, silver lining) the judge discounts.

## How it works

`main.ts` holds the line as a constant and guards it before writing: exactly
one sentence, 1–120 characters, a single line with no leading or trailing
whitespace, and none of the banned cliché phrases. If any guard fails the
program exits with an error instead of writing a bad entry.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (116 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the sandbox
expects. Node standard library only; no network; deterministic — two runs
produce byte-identical output.

## License

MIT

[![make.fun · u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/ZKCLJW/fresh-start-advice-makefun/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb/ZKCLJW/fresh-start-advice-makefun/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb)
