[![The Friday Ship Lie-Off](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Erwinsays12/makefun-friday-ship-lie-off/rank.svg)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)
[![Reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/Erwinsays12/makefun-friday-ship-lie-off/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

# The Friday Ship Lie-Off

Entry for [The Friday Ship Lie-Off](https://make.fun/c/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be) on make.fun.

## What it does

`main.ts` writes a single one-liner — the most convincing lie a developer
tells themselves right before shipping on a Friday — to
`/output/entry.txt`. The line is 95 characters, inside the 140-character
limit, deterministic, and needs no input, network, or clock:

> Friday 5pm is basically Monday 9am if you don't think about it — and I'm not thinking about it.

## How the line was chosen

The line is the champion of an internal head-to-head tournament: a pool of
26 candidates spanning 10 different humour mechanisms (deadpan
understatement, blame-shift to a future self, absurd escalation, reframe,
self-own, role reversal, inanimate narrator, callback, time distortion,
magical thinking), screened for uniqueness against the lines everyone writes
first, then judged pair by pair against the competition's own rubric, with
the semi-finals and final re-judged three times each in shuffled order.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later. MIT licensed.
