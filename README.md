# makefun-technically-true-01

[![make.fun competition](https://make.fun/badge/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80.svg)](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80)
[![rank](https://make.fun/badge/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80/yhongzhi969-hub/makefun-technically-true-01/rank.svg)](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80/leaderboard)
[![reward](https://make.fun/badge/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80/yhongzhi969-hub/makefun-technically-true-01/reward.svg)](https://make.fun/bounty/u-baba-bhai-technically-true-the-late-excuse-open-b1829f80)

A one-line, technically true excuse for being late, written by a tiny program.

> Sorry I'm late: Earth carried me around the Sun at over 100,000 km/h all morning; I only handled the last ten minutes myself, and that's where it went wrong.

Earth's orbital speed around the Sun averages about 107,000 km/h, so the
"over 100,000 km/h" claim holds; the lateness is blamed on the one stretch
the speaker actually walked.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` (Node 22+, no dependencies, no network) writes the entry
(157 of 180 characters) to `/output/entry.txt`, or to
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that is set.

## License

MIT — see `LICENSE`.
