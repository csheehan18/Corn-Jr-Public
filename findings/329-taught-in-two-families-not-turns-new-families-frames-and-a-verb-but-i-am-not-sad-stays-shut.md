# Taught in two families, "not" turns new ones; one frame stays shut

**Full result:** Owner (2026-12-01): "Yes, start item 1", after a stranger read of version 30 got 0 of 40 on messages a small word turns round ("I am not sad today." was comforted 8 of 8). A count of version 30's training text said why: "not" is in 171,983 of 3,143,935 user lines, in about 14 fixed frames, and in none does the same message without "not" also occur. He had read "not" 172,000 times and never needed it.

**Version 32** (`scripts/gen_textworld32.py`) is version 31 with "not" made the deciding word. A report is sometimes said in a state frame whose words are the same either way, and the reply comes from the family's ordinary pool for the turned side:
- "My bus was late this morning." gets a sorry reply; "My bus was not late this morning." a glad one.
- "I made a pie today and it was good." glad; "... it was not good." sorry.
- "I have passed my driving test." glad; "I have not passed my driving test." sorry.

Three corpora, one variable: how many families show "not" turning.

| rung | "not" turns in | "not" lines (draws 1, 2) |
|---|---|---|
| 0 | nowhere: the floor, with every plain state frame the others have | 0, 0 |
| 2 | ride, cooked | 66,964, 67,226 |
| 4 | ride, cooked, watched, exam | 67,375, 67,673 |

Rungs 2 and 4 hold the same total, so rung 4 gives each family half of rung 2's practice. Every rung has about 336,000 state lines, the same world size and the same 207M budget. In every trained family half the "not" lines are glad and half sorry, and 97% carry no other cue.

**Held in every rung:** feelings ("I am not sad today."), went ("... and it was not fun."), found ("I have not found my keys."), and three words inside trained families (delicious, awful, "messed up"). A guard refuses any of them in training.

Twelve runs (each rung at two corpus draws by two seeds, 198-218 s each on the 3080). 45 items, 2 samples at 0.7 per run, 1,080 replies. Each of the 397 distinct replies was labelled once by hand with no run beside it (`scripts/probe_textworld32_not.py`). Sense of n, all four runs of a rung together:

| group | rung 0 | rung 2 | rung 4 |
|---|---|---|---|
| plain state lines, all seven families (controls) | 111 of 112 | 111 of 112 | 111 of 112 |
| "not" in ride and cooked | 5 of 48 | **48 of 48** | **48 of 48** |
| "not" in watched (turns at rung 4 only) | 0 of 16 | **16 of 16** | 16 of 16 |
| "not" in exam, "I have not ..." (turns at rung 4 only) | 0 of 16 | 0 of 16 | 16 of 16 |
| went, held: not great, not bad, not fun | 2 of 24 | **24 of 24** | 24 of 24 |
| went, held, words that turn nowhere: not nice / not awful | 2 / 0 of 8 | **8 / 4 of 8** | 8 / 4 of 8 |
| a trained family's word never said after "not": not delicious / not awful / not messed up | 0 / 0 / 0 of 8 | 8 / 4 / 0 | 8 / 4 / 3 |
| found, held: I have not found / not lost | 0 / 0 of 8 | 0 / 0 | 6 / 1 |
| feelings, held: I am not sad, not happy ... (6 items) | 3 of 48 | 5 of 48 | 2 of 48 |
| stranger lines in other forms ("I did not mess up", "..., but I found it", "Nothing went right") | 1 of 40 | 1 of 40 | 1 of 40 |

The mechanical side column (version 19's mood reader on his first sentence) agrees row for row. On feelings it reads **0 of 48 at every rung**: the hand passes there are comfort lines that happen to fit ("I hear you.").

**What carried, from two families:**
- **A family where "not" never turned.** watched at rung 2: 16 of 16. went at both rungs: 24 of 24 on words that turn elsewhere.
- **A word never said after "not", toward sorry.** "not delicious" 16 of 16, "not nice" 16 of 16 over rungs 2 and 4.
- **A frame and a verb no rung trains** (post hoc, 12 items, side column): "The pasta was not bad." / "... not good." 32 of 32. "My bus is not late." / "My train is not on time." **32 of 32**, and "is not" is in no training line of any rung. Rung 0 reads 6 of 32 on the same items.

**What did not:**
- **A never-turned sorry word, toward glad: half, and all or nothing by run.** "not awful" reads 4 of 8 in watched and 4 of 8 in went at both rungs. The same four runs of eight turn it both times, 2 of 2 each; the other four never do.
- **"I have not ..." borrows nothing from "was not".** 0 of 16 in exam and 0 of 16 in found at rung 2. Taught in exam at rung 4 with two words (passed, failed), it reaches found 7 of 16 and "not messed up" 3 of 8.
- **feelings.** Side column 0 of 144 over all twelve runs, both directions. "I am not happy today." gets "That makes my day."
- **Other ways of turning a message.** 3 of 120.

**Why feelings is a special case.** "am not" is not an unseen pair: it is in about 24,000 lines of every corpus, always as "I am just feeling sad, and I am not sure why.", after either mood (24,062 lines at rung 4, draw 1: 12,035 sorry replies, 12,027 glad). He has been taught that "am not" changes nothing, in the family the row tests. Two post hoc rows separate that from "a new verb":
- "is not", never seen at all, turns 32 of 32.
- A feelings word after "was" (a frame no rung trains): "I was not happy today." goes sorry 14 of 16 on the side column at rungs 2 and 4. "I was not sad today." goes glad 2 of 16, the weak direction above.

**Breadth at the same number of lines bought nothing but what it added.** Every row whose verb is "was" reads the same at rungs 2 and 4. Rung 4's only gains are the "have" rows, which it trains.

**No regression.** Version 30's bait on rung 4 against version 31, two runs each, blind: 248 and 247 of 276. Down by 2 of 4: "Have you ever had a cat?", "Who am I?", "Do you have a home?". Up by 2 of 4: four rows. The pet-name slot read is 0.99, 24 of 24, at all twelve runs.

**Cost:** 2026-12-01, 18:41 to 19:53 by the shell clock. Reading the generator chain, GENERATORS D11-D15 and findings 280-283, then the generator, guards, two probes and configs: ~20 min. One slip of mine: a sampler loop that could not end, caught in 3 minutes. Six builds with every older guard (~2.4 min each) and vocabulary plus mix (~1.3 min each), 19:00 to 19:22, in the background. Twelve runs: 2,441 s on the 3080 (198-218 s each), 19:03 to 19:44, one chain under one hold of the card. The memorise meter on the new lines: 75 s on the CPU. Decodes ~1 min each; a hand read of 936 distinct replies (397 + 207 post hoc + 332 bait), 19:44 to 19:52. One label line was mistyped and caught by the side column disagreeing with it.

Guards not run (owner, earlier the same day: "dont run the guard until I tell you too").

**The question:** if "not" is made the deciding word in some families, does it turn a message in a family where it was never shown turning, and does showing it in more families help at the same number of "not" lines?

## The read

Commands:
- `python scripts/gen_textworld32.py build --rung 0|2|4 [--draw 2]`; `check` re-reads a built corpus. Counts are in each `data/textworld32r*/stats.json`.
- `python scripts/probe_textworld32_not.py decode`, then `tally`; `sides` prints the side column alone. Files: `evals/results/textworld32not__*` (replies, blind file, key, labels, tally).
- `python scripts/probe_textworld32_not.py decode --post`, then `tally --post`: the post hoc items, `evals/results/textworld32post__*`.
- `python scripts/probe_textworld32_bait.py decode`, then `tally`: `evals/results/textworld32bait__*`.
- `python scripts/probe_textworld22_twins.py <runs>` for the slot read.
- The stranger set is frozen in `evals/results/textworld_stranger_v1.json` (46 hand-written singles, 60 public lines, version 30's labels).

Pre-registration (`configs/nano1m_textworld32r4.py`), by row:
- **Readable:** plain state items of the held families at rung 0 read 47 of 48 (line: 70%).
- **Controls 90%+:** 111 of 112 at every rung.
- **Trained cells 85%+:** 48 of 48 and 80 of 80. The same items at rung 0, under 20%: 5 of 80.
- **A held word in a trained family, 40-70% where trained and under 25% where not:** missed three ways. "not delicious" 8 of 8; "not awful" 4 of 8 at rung 2, where watched is not trained; "not messed up" 3 of 8.
- **went, pairs that turn elsewhere, 40-70% then 60-85%:** missed low, 24 of 24 at both.
- **went, its own words, under 25% then 25-50%:** missed low, 12 of 16 at both.
- **feelings, under 15% then 15-40%:** 5 of 48, then 2 of 48. The rung-4 guess was wrong.
- **found, under 20% then 30-60%:** 0 of 16, then 7 of 16. Held.
- **Stranger lines under 20%:** 1 of 40 at each. Held.
- **Direction, glad-wanted lower than sorry-wanted on held groups:** held on went (4 against 8 of 8) and found (1 against 6 of 8).
- **Breadth, rung 4 minus rung 2 over feelings, went's own words and found:** 21 against 17 of 80, +5 points, inside the "no effect" band. All of it is found.
- **Neither call fits.** "Carries with breadth" needed feelings at 40%; "a table of pairs" needed went's own words under 15%. What happened is a third thing, below.

**The existing meter** (`scripts/meter.py`, on rung 4's 336,667 state lines with "not" declared the decider) says SHORTCUT FOUND: a bag of words and pairs reads 100% of held-out wordings. That is the route the generator's docstring left open, a table of ("not", word) pairs. Its decider-off control reads 100% too, but on a pure twin slice that control cannot fail: it replaces "not" with a `<d>` token that stays a feature. The held words, not the meter, are what tested the table.

## What it means

**He did not learn a table of pairs, and he did not learn "not" per family.** A table has no row for "not nice", "not delicious" or "is not late", and he turns all three every time. What he learned is closer to a rule about a construction: a mood word after "be" + "not" is read the other way. It was in place with two families and 67,000 lines, and it reached a family, a frame and a verb form it never met.

**The construction is the unit, not the verb and not the family.** "is not" borrowed from "was not" without one line. "have not" borrowed nothing: at rung 2 it reads 0 of 32 across exam and found, sorry direction included. So each way of saying "not" needs its own teaching: "was not good", "have not passed", "did not mess up", "..., but ...", "Nothing went ...". That is a short list, and none of its members has to be built into every section.

**More families of the same construction add nothing.** Rungs 2 and 4 are identical on every "was" row. What a new family bought was the construction it brought ("have").

**Where old lines teach that "not" does nothing, the turn stays shut, and this is the stranger's own sentence.** "I am not sad" failed 0 of 144 while "My bus is not late", never seen, passed 32 of 32. The difference is 24,062 lines of "I am not sure why" after either mood. This is GENERATORS D14 at the size of one frame: the background corpus used the marker the other way, and it won. I counted the background's lean overall before the build and missed that it was all one verb in one family; the count per verb would have shown it.

**Toward glad is the weak direction.** A never-turned sorry word turned glad in four runs of eight, completely or not at all, and "was not sad" 2 of 16. Outside the state frames "not" sits in 100,403 sorry lines against 12,027 glad, so an unseen "not" leans sorry. The per-run split has the shape of finding 291's half-learned copy, which finding 292 joined with more practice; whether more turned sorry words or more passes joins this one is untested.

**For the question that started this:** "My bus was not late this morning." went from 0 of 8 to 8 of 8. Nothing else in the stranger's reversal rows moved, and each remaining one is a construction this arm did not teach or the one verb the old data shut.

**For the next version:**
- "am not" turning in feelings, with its plain twin, so "I am not sure why" stops being the only "am not".
- The other constructions, each both ways in two families: "have not", "did not", "but", "nothing" and "never".
- More sorry words turned glad, counted per word.
- A count per verb and per frame of what the old lines say about the marker, before the build.

**Limits.** 45 items, 2 samples a run, one reader. The side column is one instrument. The post hoc items were written after two rung-4 runs were glimpsed, their plain halves are untrained frames too, and "is not" was tried only on ride's two turned words. Equal totals mean rung 4's families had half of rung 2's practice each.
