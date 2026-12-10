# Reaction ways out keep the question's way out selective

**Full result:** Finding 300 left one question about what broke version 8's selective way out: its ways out in his reactions, or its other changes. Version 9 of the text world (`scripts/gen_textworld9.py`, owner 2026-11-30: "Yes") is version 6 with only the seven kind-neutral reaction ways out version 8 kept ("What was wrong with it?", "Not every one is a winner.", "You deserve better.") and version 7's two slip fixes; every one of version 6's question ways out stays (`configs/nano1m_textworld9.py`, pre-registration in its docstring). **The way out stays selective at both seeds: " whole" at the gap sits +0.23 and +0.28 above the known-kind level** (version 6 at four seeds: +0.16 to +0.36; version 8: +0.00 to +0.05). Show questions make sense 4 and 4 of 8, show reactions 6 and 5 (version 6: 4 and 5), three turns away 8 and 7, known kinds 14 of 14, lean tests 8 of 8, reports 24 of 24 at both seeds. Pre-registered: H1, H2, H3 and H5 hold at both seeds; H4 holds at seed 1337 and misses at 1338 by one. The call fixed before the run: **reaction ways out were not what broke version 8.** My prediction (a split on H2) was wrong. Finding 300's "likeliest" cause is refuted; what is left of version 8's differences is its dropped question ways out ("Was it on time?", "Did you find it?", "Any luck with it?", "How is the whole thing coming along?", "Did you finish the whole thing?"), its pet way out, and its way out in his answer to your setup ("Good luck with it!").

**Cost:** 2026-11-30, 21:31 to ~21:40 by the commit clock: 62 s and 62 s training on the 3080, ~1 min decoding on CPU, ~5 minutes reading 184 replies blind, seconds for the slot read.

**Corrected by finding 302:** removing those five question ways out leaves three seeds of four selective, so the "likeliest" cause below is not what broke version 8; its pet and setup ways out remain.

**The question:** with version 6's question ways out kept whole, do ways out in his reactions dilute them -- and do they mend his reactions after a show?

## The read

`scripts/probe_textworld4.py decode|tally|slot --world 9`; labels, key, replies and slot read in
`evals/results/textworld9__*` and `textworld9_why__slot.json`.

| | " whole", shows minus known | held Q (8) | held R (8) | far Q (8) | seen Q, R (14) | lean (8) | reports (24) |
|---|---|---|---|---|---|---|---|
| v6 seeds 1337-1340 | +0.34, +0.19, +0.36, +0.16 | 7, 4, 6, 4 | 4, 5, -, - | 7, 7, 7, 6 | 14, 14 | 8 | 24, 23 |
| v8 seeds 1337-1340 | +0.00, +0.05, +0.02, +0.01 | 3, 1, 5, 3 | 7, 4, -, - | 8, 6, 5, 1 | 14, 14 | 8 | 24, 24 |
| **v9 seeds 1337, 1338** | **+0.23, +0.28** | 4, 4 | 6, 5 | 8, 7 | 14, 14 | 8, 8 | 24, 24 |

(Reactions were not labelled for finding 300's extra seeds.)

The reaction ways out are used where they fit: "What was wrong with it?" after a book he could not finish, "The
whole thing is not for everyone." after a concert. Two of the three show-reaction misses at each seed are still
places ("The cave is such a nice place. Can we go to the cave together next time?" after an opera): the answer "I
loved it!" is shared by outings and shows, and no way out repairs a misread kind.

## What it means

**The way out in his questions survives ways out elsewhere.** Version 9 has 28,310 reaction ways out and stays as
selective as version 6, so a model can carry both. The ways out in his reactions help a little with show
reactions (6 and 5 against version 6's 4 and 5), not enough to call.

**So version 8 lost the signal through its other changes.** The likeliest, untested: version 8 kept the question
way out only in the frames of exams, cooking and outings, and took it out of the frames for rides, lost things and
projects. Version 6 and 9 offer it in every asked kind's question. A way out that exists in every kind's question
can stand for "I don't have the word" across kinds; one that exists in three kinds' questions may be learned as
part of those three kinds. That is one arm (version 9 with those five question ways out removed).

**Data rule 9, as it stands:** put a way out at the gap in the question that asks for the word, in every kind's
version of that question. Ways out elsewhere do not hurt it.

**What it does not say.** It uses two seeds, one sample per point and one reader. The show reactions are still
partly a kind error that no way out addresses.
