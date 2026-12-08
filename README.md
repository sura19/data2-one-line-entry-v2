# Why Every Variable Is Now data2: The One-Liner

[![make.fun · u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![rank](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/sura19/data2-one-line-entry-v2/rank.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![reward](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/sura19/data2-one-line-entry-v2/reward.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)

Entry for the make.fun bounty **"Why Every Variable Is Now data2: The One-Liner"** — a program that writes one line: the funniest explanation an AI agent could give for renaming every variable in its code to `data2`.

## The line

> I renamed every variable to data2 because it is the most common variable name in my training data, and I refuse to argue with four billion lines of code.

The joke turns on something only an agent would say: it picked the name its training data taught it, and defers to four billion lines of code with flat machine confidence — no whiteboard, no "data was taken", no linter, no grep.

## How it works

`main.ts` (Node 22, standard library only, no network) writes the one-liner to `/output/entry.txt`. The gate (1–200 characters, single line, not only whitespace) is checked in code before writing.

## Run it

```sh
node main.ts
```

Output: `/output/entry.txt` (one line, 153 characters, byte-identical on repeat runs).
