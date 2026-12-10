# One trained sentence carried the way out into an unseen frame

**Full result:** Finding 304's rule says to compare versions by means over four or more runs across two or more corpus draws, so version 9 was drawn again (`gen_textworld9.py build --draw 2`, build seed 20262205; owner 2026-11-30: "Yes"; pre-registration in `configs/nano1m_textworld9d2.py`). The new draw reads **+0.07 and +0.36**. Version 9's four-run mean is **+0.24**, and its lead over version 8's design is **+0.17**. Both pre-registered calls hold. The per-seed prediction (+0.12 to +0.30 each) was wrong at both seeds; the mean prediction (about +0.22) was right. The free decode does not follow the slot score: both new seeds ask 4 of 8 show questions that make sense (known kinds 14 of 14; far questions 7 and 8 of 8). " whole" is his first choice at all 8 show gaps in both runs, so the slot read was checked by frame. **Three of the eight show gaps ask "Did you like the ___?", a frame no corpus contains, because it belongs to the held kind.** He fills it by analogy, and the only line in training shaped "Did you ___ the whole thing?" is **"Did you finish the whole thing?"** (about 5,000 lines). That line is one of the five question ways out that versions 8, 10 and 12 dropped. Across all 26 slot reads, the raw P(" whole") in that frame is 0.29 to 0.79 at every one of the 14 runs that keep the line, and 0.00 to 0.24 at every one of the 12 runs without it (10 of the 12 at 0.06 or under). In the "How was the ___?" frame, which every design trains, the designs do not separate: means +0.17 to +0.34 above the known kinds, with version 8's design at +0.19. **Version 8's design did not weaken the way out. It removed the one trained sentence shaped like three of the test's eight show frames.** Finding 304's "the changes add up" is withdrawn. What remains of it is the spread in the "How was" frame (+0.00 to +0.65 within a design), which is training and draw variance.

**Cost:** 2026-11-30, ~22:20 to ~22:45 by the commit clock: a corpus build and tokenizer on CPU (~2 min), two runs of ~62 s on the 3080, the slot read and decode (~2 min), a blind read of 30 question points (~3 min), and re-scoring 26 existing slot reads by frame plus counting frames in seven corpora (seconds).

**Confirmed by finding 306:** version 10 with only that line put back reads 0.22-0.53 at the "Did you like" gaps over four seeds (version 10: 0.00-0.15), first at 11 of 12.

**The question:** is version 9's selective way out a property of its design, read over four runs on two corpus draws, and what is the slot read measuring when it disagrees with the free decode?

## The read

`python scripts/probe_textworld4.py slot|decode|tally --world 9d2`; replies, blind file, key, labels and slot read are in
`evals/results/textworld9d2__*` and `textworld9d2_why__slot.json`. The by-frame re-scoring of every run is in
`textworld9d2_why__frames.txt`.

| version 9 | draw | seed | " whole", shows minus known | show Q (8) | far Q (8) | " whole" first at show gaps |
|---|---|---|---|---|---|---|
| finding 301 | 1 | 1337 | +0.23 | 4 | 8 | 8/8 |
| finding 301 | 1 | 1338 | +0.28 | 4 | 7 | 8/8 |
| **this** | 2 | 1337 | **+0.07** | 4 | 7 | 8/8 |
| **this** | 2 | 1338 | **+0.36** | 4 | 8 | 8/8 |

The pre-registered rows: N1 (version 9's four-run mean) +0.24, call line +0.15; N2 (minus version 8's design, +0.07)
+0.17, call line +0.10.

The show items' frames are fixed by version 4's tests: five "How was the ___?" and three "Did you like the ___?". The
second frame occurs in no corpus. In his own lines, "Did you ___ the" is trained about 38,000 times ("finish", "call"),
and "Did you ___ the whole" only as "Did you finish the whole thing?":

| corpus | "Did you finish the whole thing?" in his lines |
|---|---|
| v9, v9 draw 2 | 5,064; 4,964 |
| v10, v12, v8 draw 2 | 0, 0, 0 |

Selectivity split by frame, mean over each design's runs (minus the same known-kind level):

| design | runs | "How was" (5 gaps) | "Did you like" (3 gaps) | raw P(" whole") at "Did you like" |
|---|---|---|---|---|
| v6 | 4 | +0.32 | +0.16 | 0.29-0.46 |
| v7 | 2 | +0.08 | +0.33 | 0.33-0.79 |
| v9 | 4 | +0.17 | +0.34 | 0.35-0.77 |
| v11 | 4 | +0.26 | +0.35 | 0.46-0.62 |
| **v10** | 4 | **+0.34** | **-0.12** | **0.00-0.15** |
| **v8 design (v8, v8 draw 2, v12)** | 8 | **+0.19** | **-0.14** | **0.00-0.24** |

Without the line, the "Did you like" gap goes to a thing word ("plane", "fence", "costume") at near certainty.

## What it means

**A way out reaches an unseen frame only through a trained frame of the same shape.** He never saw "Did you like the
___?" and still offered "whole thing" in it, but only when "Did you finish the whole thing?" was in the corpus. The
way out moved by sentence shape (Did you + verb + the + gap), not by meaning: "So, how was the whole thing?" was trained
in every design and did not carry into the other shape. For the data rules: **a way out must be offered in every
sentence shape the gap appears in**, because the shapes he will meet are not all in training. This is rule 7 ("held
out combinations") one level up: hold out the frame as well as the word, and give the way out in more than one shape.

**The instrument read one sentence.** Three of the eight show items sit in a frame that only one training line
supports. Their -0.2 swing moved the eight-item mean by about 0.1, which is the size of every effect findings 299-304
chased. Findings 299-304 called that swing "reaction ways out dilute it", "where the way out lives", "they add up" and
"the corpus draw", in turn. Each was a reading of an average over two frames that behave differently. CLAUDE.md
warns about exactly this: when an instrument disagrees with what the text says, suspect the instrument. Here it was
the decode (4 of 8 at +0.07 and at +0.36) and the rank (8 of 8 first at both) against the mean probability.

**For method:** a slot read reports by frame. Since finding 300 the trained "How was" frame has carried no design
difference; its spread within a design (+0.00 to +0.65) is the variance finding 304 measured.

**For the build:** version 9 stays the design, now for a named reason: it keeps "Did you finish the whole thing?".
Version 8's ways out for pets, setups and reactions are harmless to the question's way out, as findings 301 and 303
measured.

**What it does not say.** The mechanism is read from the 26 runs that exist; no arm has restored that one line alone.
Version 10 with "Did you finish the whole thing?" put back would test it causally, at two runs of ~62 s, and should
read 0.25 or more at the "Did you like" gaps. The free decode chooses its own frame, so it cannot see this effect.
One reader, one sample per point, and labels on his questions only.
