# Dropping five question ways out leaves three seeds of four selective

**Full result:** Finding 301's likeliest cause of version 8's lost signal was that version 8 kept the question's way out only in some kinds' questions. Version 10 of the text world (`scripts/gen_textworld10.py`, owner 2026-11-30: "Yes") is version 9 with exactly those five question ways out removed ("Was it on time?", "Did you find it?", "Any luck with it?", "How is the whole thing coming along?", "Did you finish the whole thing?"), so the way out lives where version 8's did (`configs/nano1m_textworld10.py`, pre-registration in its docstring). The first two seeds split (" whole" at the gap, shows minus known kinds: -0.05 at seed 1337, +0.16 at seed 1338), so by the pre-registered rule two more seeds were run: **+0.19 and +0.36. Three seeds of four stay selective** (version 8: none of four; version 6: four of four), and show questions make sense 3, 3, 5 and 5 of 8. The pre-registered prediction -- both seeds under +0.10, version 8's pattern -- was wrong. **Where the way out lives is not what broke version 8**, though it may weaken it: version 10's four seeds average +0.17 against version 6's +0.26, and one seed lost the signal. What is left of version 8's differences is its pet way out ("Is your pet feeling better?" where a spelt name would go) and its way out in his answer to your setup ("Good luck with it!"). Known kinds stay 14 of 14 and reports 24 of 24 at the first two seeds; show reactions 8 and 4 of 8.

**Cost:** 2026-11-30, 21:41 to ~21:50 by the commit clock: four runs of ~62 s on the 3080, ~2 min decoding on CPU, ~8 minutes reading blind (184 replies at the first two seeds, the 32 held and far questions at the second two), seconds for the slot reads.

**Corrected by finding 303:** the two ways out named below as what remains -- "your pet" and "Good luck with it!" -- each leave the way out selective when added to version 9 alone.

**Explained by finding 305:** of the five dropped ways out, "Did you finish the whole thing?" is the one that matters -- it is the only trained sentence shaped like the test's "Did you like the ___?" gaps, and without it " whole" scores 0.00-0.15 there.

**The question:** is a way out offered in every kind's question what keeps it selective?

## The read

`scripts/probe_textworld4.py decode|tally|slot --world 10` for seeds 1337 and 1338 (`evals/results/textworld10__*`,
`textworld10_why__slot.json`), and `--arms nano1m_textworld10_seed3,nano1m_textworld10_seed4 --tag textworld10s34`
for the further two (`evals/results/textworld10s34__*`; their labels cover the held-kind and far questions, the
points J1 and J2 read).

| " whole", shows minus known | 1337 | 1338 | 1339 | 1340 | selective |
|---|---|---|---|---|---|
| v6 | +0.34 | +0.19 | +0.36 | +0.16 | 4 of 4 |
| v8 | +0.00 | +0.05 | +0.02 | +0.01 | 0 of 4 |
| v9 | +0.23 | +0.28 | | | 2 of 2 |
| **v10** | **-0.05** | **+0.16** | **+0.19** | **+0.36** | **3 of 4** |

| show questions that make sense (8) | 1337 | 1338 | 1339 | 1340 |
|---|---|---|---|---|
| v6 | 7 | 4 | 6 | 4 |
| v8 | 3 | 1 | 5 | 3 |
| **v10** | 3 | 3 | 5 | 5 |

At the first two seeds: known kinds 14 of 14 (Q and R), reports 24 of 24, lean 8 of 8, far questions 5 and 4, show
reactions 8 and 4. At the further two, far questions 8 and 7.

## What it means

**Three readings of version 8's loss are now out**: a good draw for version 6 (finding 300), ways out in his
reactions (finding 301), and the question's way out living in only some kinds' questions (here, at three seeds of
four). Two of version 8's changes remain untested. Both put the way out in a place the word was just given:

- **"Is your pet feeling better?"** stands where a spelt name would be copied.
- **"Good luck with it!"** comes right after you name the thing.

Every way out that has stayed harmless (his questions, his reactions) comes turns after the thing was named. A way
out trained in the turn that names the thing, or where a name must be copied, may teach "say nothing even when
the word is right there", which is the opposite of the signal. That is untested: version 9 plus each of the two,
two seeds each.

**For the data rule:** "every kind's question" is downgraded from likeliest cause to a possible weak effect (v10
averages +0.17 against v6's +0.26, one seed lost). The rule's working form stays version 9's design: the way out
at the gap in every kind's question, neutral ways out in reactions allowed, and none where the word was just
given -- the last clause unproven.

**What it does not say.** Seeds 1339 and 1340 were read only on the points the rows use. One sample per point, one
reader.
