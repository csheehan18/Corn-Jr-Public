# At greedy the widened deck reads worse: width costs

**Full result:** Finding 355's mid read again at greedy (owner 2026-12-07, "Yes" to re-reading the widening results without the dice, with "we don't need a bigger model just more data"). Finding 355's four 8 x 128 runs -- the 737 deck (old, `deckfresh737_p25`) and the widened deck after batches A and B (new, `batchB_p25`), two seeds each -- decoded at temperature 0.7 top 50 and at greedy on finding 355's 3,907 shared held-back lines, read blind on one sheet of 75 lines never on a sheet, eight replies an item, 150 a cell. **At greedy the old deck reads 129 clean against the new deck's 109; at 0.7, 107 against 89. The pre-registered call is *width costs*.** Greedy lifts both decks by about 20 and leaves the gap where it was (18 -> 20). The new deck's deficit is awkward replies more than garble (awkward 21 against 9, garbled 13 against 7), and the awkward ones are the widened frames themselves, said as written ("Buying a curtain is lovely to hear, I am glad."). What width buys holds at greedy too: **47 of the new deck's clean replies hold no sentence of its training text, against 24**, and it recites 35% of its sentences against 55%. **Three of six predictions held.** Finding 355's "width moved nothing" (66 against 71 of 100, inside the line) reads as a cost on this sheet at both settings.

## The sheet (`evals/results/wordfirst_widthgreedy__blind*`)

| setting | deck | clean | awkward | wrong | garbled | another thing | wrong fact | does not fit | clean, no training sentence |
|---|---|---|---|---|---|---|---|---|---|
| t07 (0.7, top 50) | old | **107** | 11 | 32 | 25 | 1 | 3 | 3 | 33 |
| t07 | new | **89** | 17 | 44 | 34 | 5 | 0 | 5 | 32 |
| greedy | old | **129** | 9 | 12 | 7 | 2 | 0 | 3 | 24 |
| greedy | new | **109** | 21 | 20 | 13 | 2 | 1 | 4 | **47** |

By seed (s1337 / s2), clean: t07 old 53 / 54, new 44 / 45; greedy old 65 / 64, new 57 / 52. Every seed of the old deck is above every seed of the new at both settings.

**One label moved after the key was opened.** Item 64's two new-deck greedy replies had their labels swapped in transcription ("A big garage can be really cozy" was meant awkward, "A big garage has room for the car and your tools" clean); both are the same deck and setting, so no cell changes -- only the seed split (57 / 52 rather than 56 / 53). Fixed before any number here was written.

## What the new deck's extra wrong replies are

**Awkward (21 against 9) -- the widened frames, said back as trained.** The new deck's greedy awkward replies are mostly batch A and B's acknowledgement frames on lines they do not fit: "Planning the conference is good to hear, how nice." / "Buying a curtain is lovely to hear, I am glad." / "Buying a curtain is such a nice thing, love that." / "Oh wow, it is a great time to make sure no parts are missing" (to "The screen is very cheap") / "The local restaurant is pretty big, good to hear." Counted in each build's training replies:

| frame | old deck | new deck |
|---|---|---|
| "... is lovely to hear, I am glad" | 0 | 10 |
| "... is good to hear, how nice" | 0 | 10 |
| "... is such a nice thing, love that" | 0 | 9 |
| "it is a great time to make sure ..." | 0 | 3 |
| "..., good to hear" after a plain state | 0 | 2+ |

He is not inventing these: they are the new data's own phrasings, reaching lines where they read oddly. Batch B's own generator replies read 61 clean / 14 awkward / 0 wrong of 75 at its gate (G5) -- the awkward was in the data before any model saw it, and the gate let it through at 60+ clean.

**Garbled (13 against 7) -- the same kinds, a few more of them.** Sorted by read D's kinds after the tally (`evals/results/wordfirst_widthgreedy__garble_kinds.json`):

| setting | deck | splice | intrusion | broken word | repeat | all |
|---|---|---|---|---|---|---|
| t07 | old | 15 | 6 | 2 | 2 | 25 |
| t07 | new | 21 | 8 | 5 | 0 | 34 |
| greedy | old | 5 | 1 | 1 | 0 | 7 |
| greedy | new | 10 | 2 | 1 | 0 | 13 |

At greedy the new deck splices twice as often (10 against 5): "Ah, okay, a long document can last you more.", "A quiet orchestra needs a whole day." Small counts, inside the line of 10 on their own; with the awkward column they make the 20.

## Counted on all 3,907 lines, no reader (`evals/results/wordfirst_widthgreedy__auto.json`)

| run | whole reply in training, t07 / greedy | sentences in training | distinct replies | a sentence twice |
|---|---|---|---|---|
| old 8 x 128 | 26.1% / 27.2% | 50.7% / 55.2% | 99.4% / 93.9% | 0 / 0 |
| old 8 x 128 s2 | 23.1% / 23.4% | 51.5% / 54.9% | 99.4% / 94.7% | 0 / 0 |
| new 8 x 128 | 13.9% / 18.0% | 33.1% / 35.2% | 99.7% / 92.9% | 0 / 0 |
| new 8 x 128 s2 | 13.8% / 17.9% | 32.0% / 35.9% | 99.6% / 92.3% | 0 / 0 |

Each run is counted against its own build's training text. The t07 rows match finding 355's (50.4 / 51.3 / 32.9 / 31.8% sentences).

## Predictions, by row (pre-registration in 310e44fc)

| prediction (odds) | read | |
|---|---|---|
| 1. t07, this sheet: new within 10 clean of old (65%) | 18 under | missed |
| 2. greedy garbles at most half of t07, each deck (70%) | 7 of 25, 13 of 34 | held |
| 3. greedy: new clean 10+ above old (30%) | 20 under | missed |
| 4. greedy: new garbled within 5 of old (55%) | 6 over | missed |
| 5. greedy, all lines: new's training sentences 10+ points under old's (85%) | 35.6% against 55.1% | held |
| 6. greedy, the sheet: clean with no training sentence, new above old (70%) | 47 against 24 | held |
| call | | *Width costs* |

## What it says

1. **More data is only as good as its sentences.** Plainly: the widened deck taught him more ways to say things, and he uses them -- twice as many of his good replies are his own sentences. But some of the new ways were clumsy ("is lovely to hear, I am glad" after "I bought a curtain"), and a model copies the clumsy ones as faithfully as the good ones. Taking the dice away does not fix that, because it is not a slip: it is what he was taught.
2. **The dice were not hiding a width gain.** Greedy lifts both decks by about 20 clean and moves the gap by two. Unlike size (finding 360), where the dice blurred a real gap, here the gap is the same with and without them.
3. **The gate let the cost in.** Batch B passed its generator read at 61 clean / 14 awkward of 75 -- a fifth of the data's own replies awkward. This read says the model passes that fifth on.
4. **Width still buys what it was for.** Novel clean replies double (47 against 24) and recitation falls by a third. The trade is twenty clean replies in 150 for twenty-three more of his own -- a poor one while the new sentences carry awkward frames.

**Consequence, as pre-registered:** *Width costs* -- what it cost is read from the kinds before any batch is added: **the cost is awkward frames in the data, then a few more splices.** For the owner's "more data" road: new data is read at its gate with an awkward ceiling, not only a clean floor, and frames that fit only some lines are fenced to those lines before they are trained.

## What it does not settle

The decks differ in more than width (finding 355: wave 3's fixes, batch A's frames and leads, batch B's lists), so "width" here is "the M2 deck". The new runs saw 89% of their larger file at finding 353's compute; whether more steps close part of the gap is not read. One reader, who wrote parts of batches A and B a day earlier. The frame counts are exact strings; the frames' looser variants are not counted.

## Reproduce

- `python scripts/probe_wordfirst_width_greedy.py decode` (CPU, 4 runs x 2 settings) -> `evals/results/wordfirst_widthgreedy__replies.json` (kept local: over the 2 MiB cap).
- `auto` -> `_auto.json`; `sheet` (seed 5800) -> `_blind.txt`, `_blind_key.json`; label `_blind_labels.txt`; `tally` -> `_blind_tally.json`, `_blind_garbled.json`; kinds by hand -> `_garble_kinds.json`.

**Cost:** 2026-12-07, from the owner's "Yes ... just more data" (~15:27) to the write-up (~15:45; no separate estimate -- the same ~30-45 min as finding 360): probe and pre-registration ~6 min; decode ~5 min on the CPU; blind label of 600 replies ~8 min; frame counts, kinds and write-up ~8 min. No GPU.
