# Most of his garble is the dice: greedy cuts it four fifths

**Full result:** The decoding read (owner 2026-12-07, "I agree D then free half of B", after the comma-form rewrite failed G5). Finding 355's two 8 x 128 runs on the M2 deck, unchanged, decoded three ways on finding 357's 2,890 held-back lines -- temperature 0.7 top 50 (every model read since finding 341), 0.5 top 50, and greedy -- and read blind on 75 lines never on a sheet, six replies an item, 150 a setting. **Garbled: 41 at 0.7, 22 at 0.5, 9 greedy. Clean: 90, 108, 124.** Greedy cuts garble by 78% and adds 34 clean, on both seeds (garbled 17 / 24 at 0.7 against 5 / 4 greedy). What it costs is small: whole replies found in training 14.8% -> 18.8%, distinct replies 99.6% -> 93.8%, no reply says a sentence twice at any setting, awkward 7 -> 13. **The pre-registered call is *Garble is mostly the dice*. Five of eight predictions held**; the three misses all err the same way -- the cost was smaller than predicted -- except prediction 8, which says the absolute level of a blind read does not carry between sheets (below).

## The sheet (`evals/results/wordfirst_decoding__blind*`)

| setting | clean | awkward | wrong | garbled | another thing | wrong fact | does not fit |
|---|---|---|---|---|---|---|---|
| t07 (0.7, top 50) | 90 | 7 | 53 | **41** | 3 | 2 | 7 |
| t05 (0.5, top 50) | 108 | 16 | 26 | **22** | 2 | 0 | 2 |
| greedy (top 1) | **124** | 13 | 13 | **9** | 0 | 1 | 3 |

By seed (s1337 / s2): t07 clean 50 / 40, garbled 17 / 24; t05 53 / 55, 10 / 12; greedy 60 / 64, 5 / 4. The noise line on 150 is 10 (findings 351-352); every gap between t07 and greedy is three or more times it.

## What the garble is made of, by setting

The garbled replies sorted by read D's kinds (`evals/results/wordfirst_garble__kinds.json`, committed in 8fac9cb3) after the tally (`evals/results/wordfirst_decoding__garble_kinds.json`):

| setting | splice | intrusion | broken word | copy error | repeat | all |
|---|---|---|---|---|---|---|
| t07 | 22 | 9 | 5 | 4 | 1 | 41 |
| t05 | 14 | 3 | 1 | 3 | 1 | 22 |
| greedy | 6 | 0 | 0 | 3 | 0 | 9 |

Broken words ("thesk", "beved", "biggesture") and intrusions (a broken window "leaks on the sink"; a small bedroom "is so easy to catch up on the water") are almost all the dice: one unlikely token, then he carries on from it. Splices fall by three quarters but not to zero. Copy errors do not move (4 / 3 / 3): "a busy the new kindergarten", "a headache from the wet headache" -- the copy pointer's mistakes, the same at every setting, and the model's own. What greedy still garbles reads as a real fault rather than a slip: "start with how the big thing feels" for science, "a full garage means everyone was a nice read".

## Counted on all 2,890 lines, no reader (`evals/results/wordfirst_decoding__auto.json`)

| setting | whole reply in training (s1337 / s2) | sentences in training | distinct replies | a sentence twice |
|---|---|---|---|---|
| t07 | 15.3% / 14.2% | 32.0% / 31.6% | 99.5% / 99.7% | 0 |
| t05 | 18.6% / 17.6% | 33.2% / 33.3% | 99.2% / 99.3% | 0 |
| greedy | 18.9% / 18.7% | 35.2% / 35.6% | 94.4% / 93.2% | 0 |

Greedy recites four points more and repeats itself across lines a little; it does not loop. DATA-RULES rule 7 holds -- greedy hides variety -- but at this deck the hiding is six lines in a hundred.

## Predictions, by row (pre-registration in 8fac9cb3)

| prediction (odds) | read | |
|---|---|---|
| 1. garbled, greedy at most half of t07 (55%) | 9 against 41 | held |
| 2. garbled, t05 at most two thirds of t07 (60%) | 22 against 41 | held |
| 3. clean, greedy 10+ above t07 (45%) | +34 | held |
| 4. clean, t05 10+ above t07 (40%) | +18 | held |
| 5. broken words, greedy and t05 together at most 1 (60%) | 1 | held |
| 6. whole replies in training, greedy 10+ points above t07 (70%) | +4.1 points | missed |
| 7. distinct replies, greedy down a fifth or more (50%) | down 5.8% | missed |
| 8. t07 garbled within 6 of finding 357's batchB cells, 14 of 150 (70%) | 41 | missed |
| call | | *Garble is mostly the dice* |

**Prediction 8, read carefully.** The t07 replies here are byte for byte finding 357's (same runs, same seed 5101, same 2,890 lines; checked against `wordfirst_seams__replies.json`, 2,890 of 2,890 equal on both runs). So the 41 against 14 is the sheet, not the model: different lines (finding 357's were 100 lines of three named rows and 25 controls; these are a draw from all 2,890, more of them advice, where splices live), and a different reading -- each t07 reply here sat beside five siblings, and a garbled one stands out next to a clean greedy twin of the same line. Both are the instrument. **A blind count compares settings or arms on one sheet; it is not a level to carry to another sheet.** Every gap in this finding is within one sheet, shuffled per item, key unread.

## What it says

1. **Most of his garble was never the model's -- it was the dice we rolled when reading him.** Sampling at 0.7 from the top 50 lets him pick, now and then, a word he himself rated unlikely, and a 1M model cannot recover from one: the rest of the sentence follows the wrong word. Taking the likeliest word every step removes four fifths of that.
2. **Plainly:** it is like asking someone to read a sentence aloud but making them roll a die on every word and sometimes say their second or fifth guess. Most of the stumbles were the die.
3. **Every model read since finding 341 is partly the dice's.** The size result (finding 353: 24 -> 11 garbled of 150 at 4 x 128 -> 8 x 128), the widening reads (355, 357) and the comma read's planned model step were all read at 0.7. Their gaps may hold, shrink or grow at greedy; none is settled at it.
4. **What greedy leaves is the model's**: splices (6) and copy errors (3). Copy errors did not move at all, which fits finding 147 and the one-copy-pointer note -- that fault sits in the weights, not the sampling.

**Consequence, as pre-registered:** *Garble is mostly the dice* -- greedy becomes how every 1M model read decodes, with t07 beside it where variety is the question; every past gap is re-read at greedy before it is trusted; and the size question (finding 353) is asked again at greedy.

## What it does not settle

One deck, one shape (8 x 128), two seeds, one reader -- who has read these runs' replies before, though none of these 75 lines. Greedy on a user line gives one reply forever, so a conversation that repeats a line gets the same answer; whether that reads stock across a real conversation is not tested here (the distinct count is across lines, not across turns). The awkward count rose 7 -> 13 and is reported, not explained. Top-p, a lower top-k at 0.7, or 0.3 were not tried; greedy was the cold end, and 0.5 sits between in every column.

## Reproduce

- `python scripts/probe_wordfirst_decoding.py decode` (CPU, the two runs x three settings) -> `evals/results/wordfirst_decoding__replies.json` (kept local: over the 2 MiB cap; what the finding quotes is in the sheet, tally and auto files).
- `python scripts/probe_wordfirst_decoding.py auto` -> `_auto.json`; `sheet` (seed 5600) -> `_blind.txt`, `_blind_key.json`; label `_blind_labels.txt`; `tally` -> `_blind_tally.json`, `_blind_garbled.json`.
- The kinds by hand after the tally -> `evals/results/wordfirst_decoding__garble_kinds.json`.

**Cost:** 2026-12-07, read D and this read together from the owner's "I agree D then free half of B" (~14:00, approximate) to the write-up at ~14:45 (~45 min; the estimate was ~1.5 h): D's sort of 75 replies ~15 min; probe and pre-registration ~10 min; decode six reply sets on the CPU ~3 min; blind label of 450 replies ~10 min; kinds and write-up ~10 min. No GPU.
