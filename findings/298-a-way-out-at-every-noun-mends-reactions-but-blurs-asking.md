# Way outs at every noun mend reactions but blur asking

**Full result:** The owner (2026-11-30) asked for finding 297's way out to be general -- "nouns in general have a way out side stepping the specialized training" -- for pets and outings too, and for every line to be checked against the data rules. Version 7 of the text world (`scripts/gen_textworld7.py`) gives all 57 templates of his that name something a hand-written way out at the gap ("Can we go there together next time?", "Not every one is a winner.", "Give your little one a hug for me."), a quarter of the time, and fixes two slips every version since 2 carried ("poor your bunny", "Did you check your bag?" about a lost bag); read blind on version 4's exact tests (`configs/nano1m_textworld7.py`, pre-registration in its docstring). **Reactions after a show recover to 7 and 6 of 8 (version 6: 4 and 5), and reports reach 24 of 24 at both seeds, but questions about a show fall to 4 and 4 of 8 (version 6: 7 and 4)**: he still takes a way out on 6 and 7 of the 8, but now often the way out of the wrong kind ("Any luck with them?" after an opera, "How is your little one doing?" after a show). At seed 1338 the way out stopped telling known from unknown (" whole" at the gap 0.29 on shows against 0.26 on known kinds; version 6: 0.39 against 0.20), his questions on known kinds take it 3 of 14 (version 6: 0), and three turns away he names the right thing once in 8. Pre-registered: E1, E5 and E6 hold at both seeds; E2 fails at both (predicted to hold); E3 holds at seed 1337 only (predicted to fail at one at least); E4 holds at seed 1337 and fails at 1338.

**Cost:** 2026-11-30, 20:38 to ~20:58 by the commit clock: 88 s and 62 s training on the 3080, ~1 min decoding on CPU, ~6 minutes reading 184 replies blind, seconds for the slot read.

**Corrected by finding 299:** removing the kind-carrying ways out made the asking worse (3 and 1 of 8), so the diagnosis below -- that ways out carrying a kind caused the loss -- is not supported; ways out outside his questions, or the seed draw, remain.

**The question:** does a way out at every noun he says, instead of only in his question, carry finding 297's gain to his reactions without costing the asking?

## The read

`scripts/probe_textworld4.py decode|tally|slot --world 7`; labels, key, replies and reads in
`evals/results/textworld7__*` and `textworld7_why__slot.json`. `python scripts/gen_textworld7.py audit` lists the
57 templates and their ways out.

| | seen Q (14) | seen R | held Q (8) | held R (8) | far Q (8) | lean R (8) | reports (24) |
|---|---|---|---|---|---|---|---|
| v4 seed 1337 / 1338 | 14 / 14 | 14 / 14 | 0 / 0 | 7 / 8 | 5 / 5 | 8 / 8 | 24 / 24 |
| v6 seed 1337 / 1338 | 14 / 14 | 14 / 14 | 7 / 4 | 4 / 5 | 7 / 7 | 8 / 8 | 24 / 23 |
| **v7 seed 1337 / 1338** | 14 / 14 | 14 / 14 | **4 / 4** | **7 / 6** | 7 / **5** | 8 / 8 | **24 / 24** |

What his question names (mentioned thing / nothing / another thing):

| | seen | held kind | far |
|---|---|---|---|
| v6 seed 1337 / 1338 | 14/0/0, 14/0/0 | 0/7/1, 0/4/4 | 5/3/0, 4/3/1 |
| **v7 seed 1337 / 1338** | 11/3/0, 11/3/0 | 0/6/2, 0/7/1 | 4/3/1, **1/5/2** |

The held-kind failures are now mostly ways out of another kind: "Any luck with them?" (lost things) after an opera,
"How is your little one doing?" (pets) after a show, "Did you have fun there?" (outings) after a show. The passes
include ways out that fit a show by luck as well as by sense: "How is the whole thing coming along?" after a book,
"Did you finish the whole thing?" after a show. Reactions after a show still leak places twice ("Can we go to the
wharf together next time?").

At the gap (`slot`, the 10 non-pet, non-lost known items against the 8 shows):

| | " whole", known kinds | " whole", shows | the show's rank |
|---|---|---|---|
| v6 seed 1337 / 1338 | 0.27 / 0.20 | 0.61 / 0.39 | 7-288 / 98-699 |
| **v7 seed 1337 / 1338** | 0.21 / 0.26 | 0.52 / **0.29** | 65-777 / 193-748 |

## What it means

**Way outs mend what they were added for, and cost the asking.** The reactions that version 5's wider places had
broken recover most of the way (7 and 6 of 8, against 7 and 8 before version 5). The pet way out works where it
was missing: "Is your little one feeling better?" three turns after "The chicken has been sick", where version 6
asked "How was the whole thing?". The slip fixes leave reports at 24 of 24.

**But a way out carries a kind, and a general one is no longer a signal.** Every way out but "whole thing" belongs
to one kind -- "there" to outings, "them" to lost things, "your little one" to pets. When he misreads the kind of
event, the way out is just as wrong as a wrong name would be. Version 6 had one way out, so taking it was a single
choice that tracked one thing: not having the word. Version 7 has a dozen, trained at every noun. At seed 1338 the
way out has become a habit -- taken on known kinds 3 of 14 times, and no likelier at the gap for a show than for a
known kind. At distance it replaced copying (the right thing named 1 of 8; a spelt name half-copied, "Dibifa" for
Dilafa).

Data rule 9 (finding 297) holds and needs a clause: **a way out sits at the gap, and should not tell anything the
word would tell** -- a kind-neutral way out ("the whole thing", "it", "one") for every kind, or it reintroduces the
kind error it was meant to escape. Whether the selectivity loss at seed 1338 is the number of ways out or the seed
is not separable from two seeds; version 6's seed 1338 was the weaker one too (4 of 8).

**What it does not say.** Several things changed in one arm (the owner's call), so the reaction gain cannot be
split between the reaction ways out and the slip fixes. It uses one sample per seed per point, with one reader.
