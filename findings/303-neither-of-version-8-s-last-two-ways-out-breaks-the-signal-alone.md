# Neither of version 8's last two ways out breaks the signal alone

**Full result:** After findings 300-302 ruled out three readings of version 8's lost signal, two of its changes from version 9 were left, both putting a way out where the word was just given. Version 11 of the text world (`scripts/gen_textworld11.py`, owner 2026-11-30: "Yes") adds each to version 9 alone: **pet** -- "your pet" for the pet's name a quarter of the time in every pet sentence of his (60,171 said) -- and **setup** -- "Good luck with it!" right after you name the thing (8,421 said); two seeds each, the four read blind together (pre-registration in `configs/nano1m_textworld11pet.py`). **All four stay selective: " whole" at the gap sits +0.31 and +0.19 above the known-kind level with the pet way out, +0.31 and +0.37 with the setup way out** (version 9: +0.23, +0.28; version 8: +0.00 to +0.05 at four seeds). Show questions make sense 5 and 3 (pet), 4 and 6 (setup) of 8; known kinds 14 of 14 at all four. The pre-registered prediction -- pet breaks it, setup does not -- was wrong; by the pre-registered call, neither variant broke version 8. The pet way out does what it was expected to do to the copy -- at seed 1337 the goldfish's spelt name falls to 0.26 at its gap and the chicken to second place at 0.06 (setup arms: 0.88-0.99 and first) -- without touching the way out's selectivity for shows. Every one of version 8's four differences from version 9 has now been added to or removed from version 9 alone, and none reproduces version 8.

**Cost:** 2026-11-30, 21:53 to ~22:00 by the commit clock: four runs of ~64 s on the 3080, ~2 min decoding on CPU, ~5 minutes reading the 120 question replies blind, seconds for the slot read.

**Settled by finding 304:** version 8's design rebuilt on version 9's code stays selective, and version 8 redrawn splits; over eight runs its design averages +0.07 against version 9's +0.26 -- the changes add up, and the corpus draw moves the result.

**The question:** does a way out placed where the word was just given -- the pet's name, or the line right after you name the thing -- break the question's selective way out?

## The read

`scripts/probe_textworld4.py decode|tally|slot --arms nano1m_textworld11pet,nano1m_textworld11pet_seed2,nano1m_textworld11setup,nano1m_textworld11setup_seed2 --tag textworld11`;
labels (his questions: seen, held kind, far), key, replies and slot read in `evals/results/textworld11__*` and
`textworld11_why__slot.json`.

| " whole", shows minus known | seed 1337 | seed 1338 | show Q (8) | far Q (8) |
|---|---|---|---|---|
| v9 | +0.23 | +0.28 | 4, 4 | 8, 7 |
| v11 pet | **+0.31** | **+0.19** | 5, 3 | 6, 8 |
| v11 setup | **+0.31** | **+0.37** | 4, 6 | 5, 6 |
| v8 (for reference) | +0.00 | +0.05 | 3, 1 | 8, 6 |

Version 8 against version 9, one difference at a time, each added to or taken from version 9 alone:

| difference | arm | selective |
|---|---|---|
| ways out in reactions | v9 itself (finding 301) | 2 of 2 |
| five question ways out removed | v10 (finding 302) | 3 of 4 |
| "your pet" | v11 pet | 2 of 2 |
| "Good luck with it!" | v11 setup | 2 of 2 |
| **all of them (version 8)** | v8 (findings 299, 300) | **0 of 4** |

## What it means

**No single change explains version 8.** Each of its differences leaves the way out selective on its own. Two
readings are left:

- **They add up.** Version 10's dropped question ways out already weakened the signal (average +0.17 against
  version 6's +0.26, one seed of four lost), and the pet and setup ways out each say "nothing" where the word is
  known. Together they may push the way out below the line.
- **Version 8 differs in a way not yet named.** It was built through version 7's code path, not version 9's.

One arm tells these apart: version 8's design rebuilt on version 9's code (version 10 plus both ways out). If it
loses the signal, the changes add up; if it stays selective, version 8 carries a difference nobody has named, and
its build is the thing to diff.

**What this costs the data rule:** the clause "no way out where the word was just given" is not supported -- each
such way out alone is harmless to the question's signal. The pet way out does cost the pet-name copy, as expected,
so whether to use it is a choice between sense and copying, not a matter of selectivity.

**What it does not say.** It uses two seeds per variant, one sample per point and one reader, with labels on his
questions only.
