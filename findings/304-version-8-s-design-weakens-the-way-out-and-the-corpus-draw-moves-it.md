# Version 8's design weakens the way out; the corpus draw moves it

**Full result:** Finding 303 left version 8's lost signal unexplained by any single change, and the owner said to run the check (2026-11-30: "Okay let's do it"). Version 12 (`scripts/gen_textworld12.py`) rebuilds version 8's design on version 9's code. Before any training, its corpus was counted against version 8's: ways out, frames, name copies and distinct lines all match within 2%, no question frame differs by over 30%, and the two tokenizers are identical piece for piece. Trained, **version 12 stays selective at both seeds (+0.22, +0.11)**, against the pre-registered prediction (both under +0.10) and against version 8's 0 of 4. With nothing left to differ but the random draw of the corpus, version 8's own code was run again at a new build seed (`gen_textworld8.py build --draw 2`, pre-registration in `configs/nano1m_textworld8d2.py`): **+0.01 and +0.12, a split.** Across all eight runs of version 8's design (two corpus draws of its code, one of version 9's code) selectivity averages +0.07 (range +0.00 to +0.22), against +0.26 for version 6 and +0.26 for version 9 (range +0.16 to +0.37). Each single change of findings 301-303 alone averages +0.17 to +0.34. **Version 8's design weakens the selective way out -- the changes add up -- and does not switch it off. How far it falls in one run depends on the corpus draw as well as the seed.** Version 8's first draw read +0.00 to +0.05 at four seeds; its second draw and version 12's read +0.01 to +0.22. Every version comparison since finding 296 trained one corpus draw per version, so its "two more seeds" sampled training variance and not draw variance. The yes/no line at +0.10 sits inside the spread for effects of this size, which is why findings 299, 301, 302 and 303 each read a different cause.

**Cost:** 2026-11-30, 22:02 to ~22:15 by the commit clock: two corpus builds and counts on CPU (~3 min), four runs of ~62 s on the 3080, the slot reads in seconds, a blind read of version 12's 32 held and far questions (~3 min).

**Corrected by finding 305:** version 8's design does not weaken the way out; it drops "Did you finish the whole thing?", the only trained sentence shaped like three of the test's eight show frames ("Did you like the ___?"). Read by frame, the trained "How was" frame shows no design difference, and "the changes add up" is withdrawn.

**The question:** with version 8's design rebuilt on version 9's code, and version 8's own code redrawn, what made version 8 lose the signal?

## The read

`python scripts/gen_textworld12.py compare` (`evals/results/textworld12__compare.txt`) counts what each corpus
trains. Slot reads: `probe_textworld4.py slot --world 12` and `--world 8d2` (`evals/results/textworld12_why__slot.json`,
`textworld8d2_why__slot.json`). Version 12's held and far questions were read blind (`evals/results/textworld12__*`):
show questions 3 and 4 of 8, far questions 7 and 8.

| " whole", shows minus known kinds | runs | each run | mean |
|---|---|---|---|
| v6 (way out in every kind's question) | 4 | +0.34, +0.19, +0.36, +0.16 | +0.26 |
| v9 (v6 + reaction ways out) | 2 | +0.23, +0.28 | +0.26 |
| v11 setup (v9 + "Good luck with it!") | 2 | +0.31, +0.37 | +0.34 |
| v11 pet (v9 + "your pet") | 2 | +0.31, +0.19 | +0.25 |
| v10 (v9 - five question ways out) | 4 | -0.05, +0.16, +0.19, +0.36 | +0.17 |
| **v8, draw 1** | 4 | +0.00, +0.05, +0.02, +0.01 | +0.02 |
| **v8, draw 2** | 2 | +0.01, +0.12 | +0.07 |
| **v12 (v8's design, v9's code)** | 2 | +0.22, +0.11 | +0.17 |
| **v8's design, all three** | 8 | +0.00 to +0.22 | **+0.07** |

The two corpora of version 8's own code match within 3% on every count ("your pet" 58,129 / 58,604; question
"whole thing" 31,842 / 31,613); draw 1's four runs all sit at +0.05 or under, draw 2's two at +0.01 and +0.12.

## What it means

**The way out's selectivity is graded, and version 8's design costs most of it.** Each of version 8's changes
alone costs little or nothing. Together they cut it from about +0.26 to about +0.07. No one of them is the
cause; the readings in findings 299 and 301-303 were each reaching for a single switch that does not exist.

**The corpus draw is a source of variance this series never sampled.** The same design and code gave four runs at
+0.05 or under on one draw and +0.12 on another. Two runs per version on one draw cannot settle a difference of
about 0.1. Findings 296-303 stand as measured, but their causal calls between nearby versions are weaker than they
read. The large contrasts hold: version 5's first-word fallback against version 6's at the gap, and version 6/9
against version 8's design over eight runs.

**For method (a new data rule):** compare versions by their mean over at least four runs spanning at least two
corpus draws, and pre-register a difference in means, not a yes/no line at one value. A single-number threshold
is only safe when the effect is several times the spread.

**For the build:** version 9 stays the design to use. Its way out is as selective as version 6's, it carries the
reaction ways out, and it gets the slip fixes.

**What it does not say.** Version 9 itself has been read on one corpus draw, so its mean carries the same
caveat. Version 8's second draw is a split, and by its pre-registered rule it gets two more seeds before a call of
its own. That was not run, because the eight-run mean answers the question this finding asks.
