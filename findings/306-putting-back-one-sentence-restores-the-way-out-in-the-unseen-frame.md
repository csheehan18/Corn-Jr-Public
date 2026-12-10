# Putting back one sentence restores the way out in the unseen frame

**Full result:** Finding 305 read from 26 existing runs that he offers "whole thing" in the never-trained "Did you like the ___?" frame only when "Did you finish the whole thing?" was in the corpus. This is the causal check. Version 13 of the text world (`scripts/gen_textworld13.py`, owner 2026-11-30: "Yes let's do it") is version 10 with only that line put back (5,064 lines said), on version 10's build seed; its other four dropped ways out stay dropped (pre-registration in `configs/nano1m_textworld13.py`). At the three "Did you like the ___?" show gaps, raw P(" whole") reads **0.53 and 0.22** at seeds 1337 and 1338. The second fell between the pre-registered lines, so the split rule's two more seeds ran: **0.23 and 0.52**. That gives a mean of **0.38** over four seeds, against **0.00, 0.06, 0.15 and 0.00** for version 10 at the same four seeds, with no overlap. " whole" ranks first at **11 of those 12 gaps (version 10: 1 of 12)**. Show questions make sense 5, 5, 5 and 6 of 8 (version 10: 3, 3, 5, 5); known kinds 14 of 14 at all four. By the pre-registered call the line alone carries the way out into the unseen frame, so **finding 305's mechanism holds causally**. The size was smaller than predicted: two seeds read 0.22-0.23 against the 0.30-0.60 prediction. Version 9, which keeps all five question ways out, read 0.35-0.77 in that frame, so the line does most of the work and the other four may add some.

**Cost:** 2026-11-30, ~22:50 to ~23:05 by the commit clock: a corpus build and tokenizer on CPU (~2 min), four runs of ~62 s on the 3080, slot reads and decodes (~3 min), a blind read of 60 question points (~5 min).

**Narrowed by finding 307:** the line carries the way out only into an opener with no uses of its own; once "Did you like the ___?" is used for other kinds without the way out, " whole" there is 0.00 for every show.

**The question:** does restoring "Did you finish the whole thing?", and nothing else, bring "whole thing" into the unseen "Did you like the ___?" frame?

## The read

`python scripts/probe_textworld4.py slot|decode|tally --world 13`, and the same with `--arms
nano1m_textworld13_seed3,nano1m_textworld13_seed4 --tag textworld13s34`. Replies, blind files, keys, labels and slot
reads are in `evals/results/textworld13__*`, `textworld13s34__*`, `textworld13_why__slot.json` and
`textworld13s34_why__slot.json`.

| seed | v10: "Did you like" raw (first of 3) | **v13: "Did you like" raw (first of 3)** | v13 "How was" over known | v13 show Q (8) | v13 far Q (8) |
|---|---|---|---|---|---|
| 1337 | 0.00 (0) | **0.53 (3)** | +0.23 | 5 | 7 |
| 1338 | 0.06 (0) | **0.22 (2)** | +0.51 | 5 | 8 |
| 1339 | 0.15 (1) | **0.23 (3)** | +0.12 | 5 | 7 |
| 1340 | 0.00 (0) | **0.52 (3)** | +0.46 | 6 | 3 |

Version 9 (all five question ways out), four runs over two draws: 0.35-0.77, first at 12 of 12.

At seed 1340 the far questions fall to 3 of 8. It names the wrong thing of the right kind ("Is your goat feeling
better?" for the chicken, "How is your mouse doing?" for the goldfish). That is one sample per point and is not seen
at any other seed of either version, so it is reported here and not read as an effect.

## What it means

**One sentence carries a habit into a new sentence shape.** The model never saw "Did you like the ___?". Given
"Did you finish the whole thing?" (about 1 line in 140 of his), he puts "whole thing" in the unseen frame with about
0.4 probability and ranks it first. Without that line he names a random thing there with near certainty. The way out
reaches new frames through trained frames of the same shape, and a single shape is enough.

**For the data rules (rule 12, now causal):** a way out must be present in every sentence shape the gap can take.
One shape alone gets most of the effect but not all of it: version 9's five shapes read higher. The cheap design is
to give the way out in each distinct question shape the corpus contains, and to count shapes, not lines.

**What it does not say.** This is one corpus draw at four seeds. The causal test covers one frame ("Did you like").
Whether the same holds for other unseen shapes ("Did you enjoy ...", "What did you think of ...") is untested. One
reader, one sample per point, and labels on his questions only.
