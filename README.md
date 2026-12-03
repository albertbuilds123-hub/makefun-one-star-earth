# One-Star Earth: An Alien's Verdict

[![Competition](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![Rank](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/albertbuilds123-hub/makefun-one-star-earth/rank.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)
[![Reward](https://make.fun/badge/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1/albertbuilds123-hub/makefun-one-star-earth/reward.svg)](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1)

An entry for the [One-Star Earth: An Alien's Verdict](https://make.fun/bounty/u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1) bounty on [make.fun](https://make.fun/r/t6bk768d) — $2, five paid places.

`main.ts` (Node 22, standard library only) writes a two-sentence text to
`/output/entry.txt`: a one-star review of planet Earth as filed by a
disappointed alien tourist. The advertised promise, the arrival, one
specific grievance, and the verdict:

> Advertised as a blue paradise — arrived to find the locals fighting over the thermostat and charging rent for the view. One star, would not rebook.

Before writing, the program checks the text against the gate (UTF-8 text,
1 to 250 characters, not only whitespace) and the brief's sentence cap
(no more than two sentences).

## Usage

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```
