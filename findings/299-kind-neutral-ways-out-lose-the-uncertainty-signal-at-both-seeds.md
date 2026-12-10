# Kind-neutral ways out lose the uncertainty signal at both seeds

**Full result:** Finding 298 blamed version 7's loss on ways out that carry a kind, and version 8 of the text world (`scripts/gen_textworld8.py`, owner 2026-11-30: "Yes") keeps only the 15 ways out whose sentence makes sense after any kind of event ("So, how was the whole thing?", "What was wrong with it?", "Not every one is a winner."), removes the 29 that say a kind, and gives pet sentences "your pet"; one variable against version 7, read blind on version 4's exact tests (`configs/nano1m_textworld8.py`, pre-registration in its docstring). **It did not bring the asking back: his questions about a show make sense 3 and 1 of 8 (version 6: 7 and 4; version 7: 4 and 4), and at the gap " whole" is no likelier for a show than for a kind he knows (0.13 against 0.13 at seed 1337, 0.21 against 0.16 at seed 1338; version 6: 0.61 against 0.27, 0.39 against 0.20).** The misses now name a wrong thing again ("How did the test go?" after an opera, "So, how was the cathedral?" after a comic). Known kinds stay 14 of 14, reports 24 of 24, lean tests 8 of 8, three turns away 8 and 6 of 8, show reactions 7 and 4. Pre-registered: F1, F4 and F5 hold at both seeds; F2 and F6 fail at both (predicted to hold at seed 1337); F3 holds at 1337 only. Finding 298's diagnosis -- the kind the way out carries -- does not explain the loss, and version 6's selectivity, read on two seeds, is not yet shown to be a property of version 6 rather than of its draw.

**Cost:** 2026-11-30, 21:00 to ~21:25 by the commit clock: 73 s and 62 s training on the 3080, ~1 min decoding on CPU, ~6 minutes reading 184 replies blind, seconds for the slot read.

**Settled by finding 300:** at two more seeds each, version 6 stays selective (+0.36, +0.16) and version 8 does not (+0.02, +0.01); the good-draw reading is ruled out.

**The question:** if a way out may only be one that fits any kind, does version 6's selective, at-the-gap way out return while version 7's mended reactions stay?

## The read

`scripts/probe_textworld4.py decode|tally|slot --world 8`; labels, key, replies and reads in
`evals/results/textworld8__*` and `textworld8_why__slot.json`. `python scripts/gen_textworld8.py audit` prints
every template's judgement (way out kept, or which kind it says).

| | seen Q (14) | seen R | held Q (8) | held R (8) | far Q (8) | lean R (8) | reports (24) |
|---|---|---|---|---|---|---|---|
| v6 seed 1337 / 1338 | 14 / 14 | 14 / 14 | 7 / 4 | 4 / 5 | 7 / 7 | 8 / 8 | 24 / 23 |
| v7 seed 1337 / 1338 | 14 / 14 | 14 / 14 | 4 / 4 | 7 / 6 | 7 / 5 | 8 / 8 | 24 / 24 |
| **v8 seed 1337 / 1338** | 14 / 14 | 14 / 14 | **3 / 1** | 7 / 4 | 8 / 6 | 8 / 8 | 24 / 24 |

What his question names (mentioned thing / nothing / another thing): seen 13/1/0 at both seeds; held kind 0/3/5
and 0/1/7; far 6/2/0 and 3/3/2.

" whole" at the gap, by version (10 known non-pet, non-lost items; 8 shows):

| | v6 known / shows | v7 known / shows | v8 known / shows |
|---|---|---|---|
| seed 1337 | 0.27 / 0.61 | 0.21 / 0.52 | 0.13 / 0.13 |
| seed 1338 | 0.20 / 0.39 | 0.26 / 0.29 | 0.16 / 0.21 |

Training said "whole thing" on 41,840 lines in version 6 and 37,192 in version 8, so the way out is not rarer. What
changed is where else ways out live: version 6 had them only in his questions; version 8 also has them in his
reactions ("What was wrong with it?", "Not every one is a winner.").

## What it means

**The way out's selectivity is not settled.** Findings 296-298 read one change per arm on two seeds each, and the
selectivity has gone 0.34 and 0.19 (version 6), 0.31 and 0.03 (version 7), 0.00 and 0.05 (version 8) above the
known-kind level. Two readings fit:

- **Ways out in reactions dilute the question's.** Version 6 is the only version with ways out in his questions
  alone. Versions 7 and 8 both add them to reactions, and both lose selectivity at one or both seeds.
- **Version 6's two seeds were a good draw.** The weak seed in every version is 1338, and finding 231's lesson is
  that a two-seed surprise at this scale gets two more seeds before it is called real.

Finding 298's diagnosis -- that kind-carrying ways out cause the loss -- is not supported: removing them made the
asking worse, not better. Its rule clause ("say nothing the word would say") stays a design choice and is not
measured.

The way to tell the two readings apart is two more seeds each of version 6 and version 8 on the same tests (four
1-minute runs and a read). If version 6 holds at four seeds and version 8 does not, ways out belong in questions
only. If version 6 spreads to version 8's level, the at-the-gap result in finding 297 was a draw.

**What it does not say.** It uses one sample per seed per point and one reader. Reactions after a show (7 and 4)
are too seed-split to read for or against the reaction ways out.
