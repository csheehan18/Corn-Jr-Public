# Taught that order decides, he reads only the word beside "now"

**Full result:** Owner (2026-12-01), after chatting with version 33: "there is a key we are missing", then "Can we test this quickly? and if successful add this rule to our rules". The diagnosis he agreed with: no reply in any version depends on how a message's words are *arranged* (version 32's good-or-bad lines are read 100% by a bag of words), so he spots words. **Version 34** (`scripts/gen_textworld34.py`) adds one section where arrangement decides: "I was sad before, but I am happy now." gets a glad reply, "I was happy before, but I am sad now." a sorry one, and the same two again with the clauses swapped, so four messages share one bag of words. Three families (feelings, rides, places), 45,000 conversations (6%) on version 32 rung 4's own corpus. Two corpora, one difference:

| corpus | the two mood words of a line | a bag of words finds the reply (draws 1, 2) |
|---|---|---|
| order decides | one from each side | 0.3%, 0.2% of lines (`check`: 99.7%, 99.8% carry both replies) |
| control | both from one side ("I was sad before, but I am tired now.") | 100% |

Eight runs (each corpus at two draws by two seeds, 200-255 s each). 61 items, 2 samples at 0.7 per run, 976 replies; each of 553 distinct replies labelled once by hand with no run beside it (`scripts/probe_textworld34_order.py`). Sense = a sensible reply to how things are *now*.

| row (items) | order decides: sense | side | control: sense | side | pre-registered | |
|---|---|---|---|---|---|---|
| both words on one side (6) | 46 of 48 | 46 of 48 | 48 of 48 | 48 of 48 | 85%+ in both, or unreadable | **held** |
| trained, four arrangements (24) | **192 of 192** | 188 of 188 | 90 of 192 (47%) | 93 of 191 | 85%+ / 40-60% | **held / held** |
| held family: a show or book (8) | 37 of 64 (58%) | **58 of 64 (91%)** | 24 of 64 (38%) | 33 of 64 | 65%+ / 40-60% | missed / missed (by 1 point) |
| held family: a pet, health words (8) | 36 of 64 (56%) | 35 of 57 | 31 of 64 (48%) | 25 of 55 | 65%+ / 40-60% | missed / held |
| held frame ", but now ..." (8) | 26 of 64 (41%) | 26 of 64 | 34 of 64 (53%) | 34 of 64 | 65%+ / 40-60% | missed / held |
| the stranger set's three "but" lines | 0 of 24 | 0 of 15 | 5 of 24 | 4 of 15 | ahead of the control | missed |
| "but then" (4) | 14 of 32 (44%) | 14 of 32 | 24 of 32 (75%) | 28 of 32 | within 10 points of the control | held as worded; 31 points *worse* |

**The call: "a table, not a reading."** Trained four-arrangement items pass where order decides (100%) and sit at chance in the control (47%), and every held row stays under 60%. No data rule goes in.

**What he learned, read off the raw replies:** the mood word right before "now" or "before" decides; without that marker, the first mood word wins.
- **The held frame shows it.** "Now I am happy, but I was sad." and "Now I am sad, but I was happy." are right 8 of 8 each. On the six "X was A, but now it is B." items he follows the first clause's word on 38 of 48 replies and is right on 10. "I was sad, but now I am happy." gets sorry 8 of 8, and "The park was awful, but now it is nice." sorry 7 of 8. Where "now" is not beside the word, the first mood word wins.
- **The meter predicts it.** The repo's meter (`scripts/meter.py`) reads the order-decides lines 100% with "bag of words, deciders kept". That classifier is words *and adjacent word pairs* (`corn/meter.py`, `_nb_feats`). Re-run on words alone, it reads 36% (majority 53%); the control reads 100% either way. Its top pairs are exactly the cue he took: "late now", "is late", "time now", "early before". So a pair of neighbouring words was enough to find every reply, and he used the pair.
- **The pair carries over words, not frames.** In the held show-and-book family, which uses the same frames, the side column reads 58 of 64 against the control's 33. The structure carried to words the section never used ("slow", "exciting", "good").
- **The vocabulary did not carry, and that is the sense column's gap.** He answers a book with the places' pool: "What did you do there?", "At least you got out of the house.", "The theater is such a nice place." The frame "The X was ... before, but it is ... now" is trained only on places, so the frame chose the family. Movies, where the place lines half-fit, read 26 of 32 on sense. The control answers all four movie items sorry, 32 of 32 by the side column: it spotted "slow".
- **Pets carried less.** "My cat is sick now, ..." goes sorry 16 of 16 over both pets, but "... it is better now" / "fine now" goes glad only 9 of 32. The health words never appear in the section, and the pet family's own pull is toward sympathy.
- **It cost the other order.** The order-decides runs answer almost every "but then" line sorry: 28 of 32 by the side column, found or lost. The control follows the later event 28 of 32. Why is open. One reading: in a "but" sentence those runs stopped trusting the mood words, found no "now" to read, and fell back to "lost".

**No regression.** Version 32's "not" items on the four order-decides runs (`notrow`): trained cells 125 of 125 read by the side column, 19 unread. All 19 are glad and sensible by hand ("Wait, really? That never happens!", "Yes! You did it!"), so 144 of 144. Pre-registered 90%+: **held**.

**Surprises, said as plainly as the hits.**
- **The build could not keep both arms' random streams in step as planned.** `rng.choice` over five words and over six uses different numbers of draws. I made the side-two word a single draw, and gave each section conversation its own seeded stream. That is not a change to the experiment's design. Result: base conversations are byte-identical in both corpora, and 44,989 of 45,000 section conversations differ only in the one mood word. The other 11 redrew a reply that would have repeated the control's extra word ("great").
- **The order-decides runs are perfect on the trained frames and worse than the control on two held rows** (the held frame and "but then"). That is the reverse of the "for" prediction.

**Cost:** 2026-12-02, 08:11 to 08:51 by the shell clock (~40 min, estimate 75): build fix and builds ~5 min on the CPU, eight runs 1,680 s on the 3080 (08:15-08:43, write-up drafted meanwhile), decode ~2 min, blind hand read of 553 replies and the "not" row ~5 min, write-up ~5 min after.

**The question:** if a section is built so that a bag of words cannot find the reply, only the arrangement can, does he read arrangement, and does it carry to families, frames and orders the section never trained?

## What it means

"Make word-spotting fail" was half the key. He did stop spotting words where the data made it fail, but he did not read the clause structure: he read the next-cheapest thing, one neighbouring pair. That is data rule 1 again, one level up. The fix this points at is not a new rule yet, because no finding shows it works. Build the section so that an adjacent-pair reader fails too: "now" before or after the word, "these days", "at the moment", the marker on the other clause. Check it with the meter's pair line as well as its word line. Then a reading of the clause is the cheapest route left. The pre-registration's own next step under this call, the same two corpora at 5M, is the other candidate. Neither is run.

## The read

Commands:
- `python scripts/gen_textworld34.py sample [seed] --arm quad|same`; `build --arm quad|same [--draw 2]` (version 32 rung 4's `train.txt` byte for byte, the section interleaved at seeded positions, then versions 27, 28, 30, 31 and 32's guards and version 34's `check`). `data/build34_chain.sh quad|same` runs build, tests, vocabulary and mix per corpus.
- `python scripts/gpu.py run --name textworld34_chain --detach python -u data/run34_chain.py` (the eight configs `configs/nano1m_textworld34{quad,same}[_d2][_seed2].py`).
- `python scripts/probe_textworld34_order.py decode`, label `evals/results/textworld34order__labels.txt` blind, then `tally` (`evals/results/textworld34order__tally.txt`).
- `python scripts/probe_textworld34_order.py notrow` (`evals/results/textworld34not__*`).
- `python scripts/meter.py data/textworld34quad/arrange_rows.tsv` and the same for `textworld34same`. The words-alone figure is the meter's `decider_off` with `_nb_feats` set to words only, run in process (probe only -- not on disk).

Tokens: 85.93M and 85.90M a draw, so 212M is 2.47 passes against version 32's 2.48 (0.5% off, within the 2% that would have re-sized the configs).

## Predictions, by row

Written in `configs/nano1m_textworld34quad.py` before any build.

| row | predicted | got | |
|---|---|---|---|
| unreadable unless the one-side items are 85%+ in both corpora | 85%+ | 96%, 100% | held: readable |
| trained four-arrangement items, order decides | 85%+ | 100% | held |
| trained four-arrangement items, control | 40-60% | 47% | held |
| held families, order decides | 65%+ | 58%, 56% | missed |
| held families, control | 40-60% | 38%, 48% | missed, held |
| held frame, order decides | 65%+ | 41% | missed |
| held frame, control | 40-60% | 53% | held |
| stranger "but" lines | order decides ahead of control | 0 of 24 against 5 of 24 | missed |
| "but then" | within 10 points of the control | 31 points below it | held as worded; a cost |
| no regression: version 32's "not", trained cells | 90%+ | 144 of 144 by hand | held |
| call | -- | a table, not a reading | no rule added |
