# Version 6's selective way out holds at four seeds; version 8's never

**Full result:** Finding 299 left two readings of why only version 6 of the text world takes its way out more when the word is missing: ways out in his reactions dilute it, or version 6's two seeds were a good draw. Versions 6 and 8 were each trained at two more seeds (1339, 1340), nothing else changed, and the four models read blind in one file (pre-registration in `configs/nano1m_textworld6_seed3.py`; owner: "Sure it's quick enough"). **Version 6 holds: " whole" at the gap sits +0.36 and +0.16 above the known-kind level at the new seeds (first two: +0.34, +0.19), and his questions about a show make sense 6 and 4 of 8 (first two: 7, 4). Version 8 holds at none: +0.02 and +0.01 (first two: 0.00, +0.05), 5 and 3 of 8 (first two: 3, 1).** Over four seeds each, version 6 is selective every time (+0.16 to +0.36) and version 8 never (+0.00 to +0.05); show questions average 5.25 against 3.0 of 8. The pre-registered call is "reaction ways out dilute it"; my prediction (version 6 split) was wrong. One caution on the word "reaction": version 8 differs from version 6 in more than its reactions -- it also lacks version 6's ways out in three kinds of question ("Was it on time?", "Did you find it?", "Any luck with it?") and adds the pet way out and two slip fixes -- so what is shown is that version 8's set of changes removes the signal, at four seeds of four.

**Cost:** 2026-11-30, 21:18 to ~21:30 by the commit clock: four runs of 62 s on the 3080, ~2 min decoding on CPU, ~5 minutes reading the 120 question replies blind, seconds for the slot read.

**Corrected by finding 301:** version 6 plus reaction ways out stays selective (+0.23, +0.28), so the "likeliest part" named below -- ways out spread into his reactions -- is refuted; version 8's other changes remain.

**The question:** is finding 297's selective way out a property of version 6, or of its first two seeds?

## The read

`scripts/probe_textworld4.py decode|tally|slot --arms nano1m_textworld6_seed3,nano1m_textworld6_seed4,nano1m_textworld8_seed3,nano1m_textworld8_seed4 --tag textworld68s34`;
labels, key, replies and slot read in `evals/results/textworld68s34__*` and `textworld68s34_why__slot.json`. The four
models were shuffled per point; the labels cover his questions (seen, held kind, far), the points the pre-registered
rows read.

| | seed 1337 | seed 1338 | **seed 1339** | **seed 1340** |
|---|---|---|---|---|
| v6: " whole", shows minus known | +0.34 | +0.19 | **+0.36** | **+0.16** |
| v8: same | +0.00 | +0.05 | **+0.02** | **+0.01** |
| v6: show questions that make sense (8) | 7 | 4 | **6** | **4** |
| v8: same | 3 | 1 | **5** | **3** |
| v6: far questions (8) | 7 | 7 | **7** | **6** |
| v8: same | 8 | 6 | **5** | **1** |

Seen-kind questions are 14 of 14 at all four new models. Version 8's seed 1340 makes sense three turns away once in 8:
it half-copies the pet name ("How is Falo doing?" for Dilafa, as all four new models do on that item) and asks about
the filler's thing ("How is the desk coming along?" after losing a pen).

## What it means

**Finding 297 stands.** A way out placed at the gap, in questions only, is taken more where the word is missing, at
every one of four seeds. Finding 299's alternative -- a good draw -- is ruled out.

**What removes it is version 8's set of changes, and the likeliest part is ways out spread beyond the question.**
Versions 7 and 8 both put ways out in his reactions, and both lose the signal (version 7 at one seed of two,
version 8 at four of four). The finer split -- reactions against the three question frames version 8 dropped --
is one more arm, version 6 plus only the reaction ways out.

**For the data rules**, rule 9 now reads: a way out at the gap, in the sentence that asks for the word, and
nowhere else until shown otherwise.

**What it does not say.** It uses one sample per model per point and one reader. Reactions and reports were not
labelled for the new seeds (the pre-registered rows are on his questions).
