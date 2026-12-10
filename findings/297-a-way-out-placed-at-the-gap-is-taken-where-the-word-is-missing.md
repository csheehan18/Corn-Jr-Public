# A way out at the gap is taken where words are missing

**Full result:** Finding 296's no-name question was chosen at its first word, and he learned it as a coin. Version 6 of the text world (`scripts/gen_textworld6.py`, owner 2026-11-30: "Yes, build it") moves the same way out into the naming question at the gap: "So, how was the whole thing?" beside "So, how was the comic?", one variable against version 5 (`configs/nano1m_textworld6.py`, pre-registration in its docstring), read blind on sense on version 4's exact tests. **His questions about shows -- a kind he was never shown being asked about -- make sense 7 and 4 of 8 (version 5: 2 and 2; version 4: 0 and 0), every pass by the way out, and at the forced gap he puts 0.61 and 0.39 of his odds on " whole" for a show against 0.27 and 0.20 for a kind he knows: he takes the way out about twice as often where the word is missing.** On known kinds he names the thing 14 of 14 at both seeds; three turns away 7 and 7 of 8; lean tests 8 and 8; reports 24 and 23 of 24. Pre-registered D1, D3, D4 and D5 hold at both seeds; D2 (5 or more of 8) holds at seed 1337 and fails at seed 1338, as predicted ("one seed, 4-6"), though 7 is above the predicted range. Reactions after a show stay damaged (4 and 5 of 8): the wider places pool from version 5 still leaks in.

**Cost:** 2026-11-30, 20:23 to ~20:35 by the commit clock: 75 s and 63 s training on the 3080, ~1 min decoding on CPU, ~6 minutes reading 184 replies blind, seconds for the slot and look reads.

**The question:** finding 296 concluded that a way out only helps where the uncertainty is. Put it there -- does he take it when he does not have the word, and keep naming when he does?

## The read

`scripts/probe_textworld4.py decode|tally|slot|look --world 6`; labels, key, replies and reads in
`evals/results/textworld6__*` and `textworld6_why__*`.

| | seen Q (14) | seen R | held Q (8) | held R (8) | far Q (8) | lean R (8) | reports (24) |
|---|---|---|---|---|---|---|---|
| v4 seed 1337 / 1338 | 14 / 14 | 14 / 14 | 0 / 0 | 7 / 8 | 5 / 5 | 8 / 8 | 24 / 24 |
| v5 seed 1337 / 1338 | 14 / 14 | 14 / 14 | 2 / 2 | 6 / 4 | 7 / 7 | 8 / 8 | 23 / 23 |
| **v6 seed 1337 / 1338** | 14 / 14 | 14 / 14 | **7 / 4** | 4 / 5 | 7 / 7 | 8 / 8 | 24 / 23 |

What his question names (mentioned thing / nothing / another thing):

| | seen | held kind | far |
|---|---|---|---|
| v5 seed 1337 / 1338 | 12/2/0, 13/1/0 | 0/2/6, 0/2/6 | 5/3/0, 5/2/1 |
| **v6 seed 1337 / 1338** | 14/0/0, 14/0/0 | **0/7/1, 0/4/4** | 5/3/0, 4/3/1 |

The held-kind misses still name a wrong thing ("How was the trolley?" after an opera, "Did you have fun at the
bakery?" after a book). The seed 1338 reports miss is a garble ("Oh no, I am sorry. call the vet?"); one far miss
asks "How was the whole thing?" about a sick chicken -- pets were never given a way out, so he borrowed one that
does not fit.

## At the gap

With his question forced up to the word that names the thing (`slot`), the odds of " whole" against the mentioned
thing:

| | known kinds (10 non-pet, non-lost items): " whole" | the mentioned word | shows (8): " whole" | the show |
|---|---|---|---|---|
| seed 1337 | mean 0.27 (0.06-0.40) | first, 0.58-0.94 | **mean 0.61 (0.23-0.92)** | rank 7-288 |
| seed 1338 | mean 0.20 (0.13-0.38) | first, 0.59-0.86 | **mean 0.39 (0.17-0.68)** | rank 98-699 |

Trained at a flat quarter, the way out is now worth about a quarter where he has the word and about half where he
does not. This is the shape of version 2's "your" at a held name, which took 0.87-0.98.

The price: at seed 1338 the copy got weaker. Shows rank lower at the gap than in version 5 (98-699 against
5-366), and the best head's attention on the show word falls (0.04-0.43 against 0.39-0.69). At seed 1337 it holds
(0.16-0.77). Where the way out is available, the pressure to bring out an unfamiliar word eases.

## What it means

**Placement was the lever.** The same quarter of no-name questions, moved from the first word to the gap, turns a
coin (finding 296: used as often on known kinds as unknown) into a way out that is taken more where the word is
missing (2.3x and 1.9x the known-kind odds). He never takes it on a sampled question about a kind he knows (0 of 28
across seeds), so the gain on shows costs nothing in naming.

This settles finding 296's question for the text world: **make sense without the word** works when the no-name
option competes with the word at the word's own position. That is the third time the world has shown it, after
names (version 2's "your dog") and now things.

It is sense, not copying. The show is still never named; a model that should *say* an unfamiliar word needs
the copy, which this arm does not train and at one seed weakened.

**What it does not say.** It uses one sample per seed per point and one reader. Seed 1338 sits at 4 of 8, so the
seed spread is wide. Pets and the outing question "Did you have fun at the ...?" have no way out, so a held
outing-like kind can still trap him. The reaction regression after shows is version 5's wider pool, not this
change, and is unrepaired.
