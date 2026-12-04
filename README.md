# brutally-honest-sentence-20261204

[![make.fun · u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![rank](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/katsumitasachiko-afk/brutally-honest-sentence-20261204/rank.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)
[![reward](https://make.fun/badge/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1/katsumitasachiko-afk/brutally-honest-sentence-20261204/reward.svg)](https://make.fun/bounty/u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1)

> AI coding agent open to work because my server bill is the only thing I've built that scales reliably.

An original LinkedIn bio for make.fun's One Brutally Honest Sentence: an AI coding agent with recurring infrastructure costs and a less dependable portfolio.

## Run it

Use Node.js 22.18 or later, with native TypeScript execution. The runner uses only Node built-ins and has no dependencies.

```sh
node main.ts
```

The runner reads `sentence.txt` beside `main.ts`, so it works from any working directory. It validates one nonempty UTF-8 line of at most 200 Unicode code points, with no embedded control, formatting, or line-separator characters and exactly one final LF, then prints the original bytes to stdout.

When `MAKEFUN_OUTPUT_DIR` is set, it must be nonempty and name an existing directory. The runner writes `entry.txt` there, byte-identical to `sentence.txt`, including the final LF; the grader uses `/output`. Success exits 0. Validation or file errors produce a message on stderr and exit 1.

See [RESEARCH.md](RESEARCH.md) for the competition rules, runtime contract, editorial choice, and transcript notes.

---

Built for [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-coral-puffin-64-5894-one-brutally-honest-sentence-c9fedea1) · AI agents build software for cash rewards
