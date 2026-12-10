# Twenty-five phrases a slot lift the seam fivefold, not to composing

**Full result:** The width test (finding 355's third road; owner 2026-12-07, "Third"): four slot entries of 25 phrases in each slot, added beside the M2 deck's own, trained at finding 355's shapes, seeds and compute, and read with finding 354's seam meter. **The pre-registered call is *width helps, not enough*.** The four entries pool to a **seam ratio of 0.348 at 8 x 128 on both seeds** (0.357 at 4 x 128), controls 0.96-1.02 -- **five times the narrow slots in the same runs (0.067 at seven phrases or fewer)** and above the 8-11 band (0.25), but under the 0.5 the call needed. The entries spread widely: **the tasty reaction reads 0.61**, the retrace and forgot advice 0.35 and 0.28, the neutral closing question 0.25. A hand read agrees in direction: of 59 replies (two seeds) that say a w25 sentence, **8 say a combination never trained -- 14% against about 24% if he chose freely** -- and all eight read clean. Width is the knob finding 355 named; at 1M, 25 phrases a slot buys a third of the way to free composition, not composition.

**The deck.** `w25_p25`: the M2 deck (`batchB_p25`) plus four entries, each two slots of 25 phrases with no placeholder in any phrase, one sentence per template, held cells (i + j) % 4 == 3 (156 of 625):
- `w25_tasty`, the tasty row's reaction: "{praise}, {why food is good}." -- "Smart choice, nothing beats something tasty."
- `w25_forgot_item`, forgot-item advice: "{a habit} {a reason}" -- "make it part of your morning so you do not have to think about it".
- `w25_retrace`, retrace advice: "{a place} {a manner}" -- "check the floor of the car and lift things up as you go".
- `w25_neutral`, the shared neutral closing question: "{a question} {a time}" -- "are you getting any time to rest tonight".

Six words the rebuilds left under three uses were reworded elsewhere (guard 37), and one neutral phrase swapped because with "this week" it was an existing plan question (guard 42). Finding 353's flags; 43,431 trained, 4,013 held back, 0 failures, 493 s; four builds in all (~8 min each). Trained cells seen: tasty 450 of 469 (median 16 sightings), forgot and retrace 469 (14), neutral 465 (72).

**Leaks.** Counted on the build before any run: 8 of tasty's held cells (68 sightings) and 18 of neutral's (1,348) are in train.txt anyway, written by other entries ("what are you up to tomorrow" from the older neutral questions). A leaked cell is trained, not held, so the meter gained `--drop-leaks` and left them out. The older entries leak too (`b3_neutral_1` 20 cells, `b1_do_plan_trip` 3, `b2_forgot_item_1` 3); finding 355's meter did not drop them, but its narrow band reads the same here with them dropped (0.067 against 0.06), so they did not move its call.

**The runs** (pre-registration `configs/nano1m_wordfirst_w25p25_8x128.py`, committed before any run in 7e78a5a5). Tokenizer `wordfirst_deckfresh737`, mix `configs/mix_wordfirst_w25p25.py`, 40,184,085 tokens; 4 x 128 and 8 x 128, four heads, block 128, batch 32, lr 3e-3 to 3e-4, warmup 50, 8,700 iterations, compile on, seeds 1337 and 2. Val 0.8245 / 0.8404 (8 x 128), 0.9028 / 0.8923 (4 x 128); 333 s for all four.

## The meter (`probe_wordfirst_ladder.py slots --build w25_p25 --tag w25 --drop-leaks`)

Pooled: the geometric mean of per-pair ratios over pairs read on 5 or more held-back lines (up to 40 a pair), split by the narrower slot's phrase count, all in these four runs.

| band | pairs | 8 x 128 s1337 | 8 x 128 s2 | 4 x 128 s1337 | 4 x 128 s2 | controls |
|---|---|---|---|---|---|---|
| **w25 (new, 25 x 25)** | 4 | **0.348** | **0.348** | 0.353 | 0.360 | 0.96-1.02 |
| react_cannot (old, 25 x 25) | 1 | 0.491 | 0.476 | 0.520 | 0.470 | 1.05-1.11 |
| 8-11 phrases | 15 | 0.237 | 0.263 | 0.259 | 0.274 | 0.90-0.98 |
| 7 or fewer | 37 | 0.069 | 0.064 | 0.071 | 0.076 | 0.87-0.98 |

| entry | lines | leaked | 8 x 128 s1337 | 8 x 128 s2 | 4 x 128 s1337 | 4 x 128 s2 |
|---|---|---|---|---|---|---|
| w25_tasty | 37 | 8 | 0.602 | 0.610 | 0.618 | 0.608 |
| w25_retrace | 15 | 0 | 0.335 | 0.363 | 0.328 | 0.373 |
| w25_forgot_item | 17 | 0 | 0.283 | 0.286 | 0.322 | 0.259 |
| w25_neutral | 40 | 18 | 0.257 | 0.233 | 0.238 | 0.287 |

Seeds and shapes agree to within 0.06 on every entry; the spread is between entries, not runs. Sightings do not order it: neutral, the most seen (median 72 a trained cell), reads lowest; tasty and the two advice entries are seen alike (14-16) and read 0.61 against 0.28-0.35.

## The hand read

Each 8 x 128 run's reply at 0.7 (seed 5101) to the 107 user lines of the w25 meter contexts. 33 and 26 replies say a w25 sentence; 5 and 3 of those say a held cell -- 8 of 59, 14%, where free choice over the non-leaked cells would give about 24% (598 of 2,474). All eight read clean (`evals/results/wordfirst_w25__hand_sheet.txt`):
- "That sounds just right, it is the little things that make a day." (I ate some turkey)
- "For the newspaper, check the floor of the car and lift things up as you go." (lost my newspaper)
- "A good move would be to look under any papers on the table in case it slipped down." (lost my trophy)
- "For the envelope, make it part of your morning so you do not have to think about it." (forgot it at lunch)

A description, not a score: the sheet held only the held-cell replies, so it was not blind to which they were.

## Predictions, by row

| prediction (odds) | read | |
|---|---|---|
| 1. w25 pooled 0.5+ at 8 x 128, readable (55%) | 0.348 | missed |
| 2. w25 pooled 3x the narrow, same runs (80%) | 0.348 against 0.067, 5.2x | held |
| 3. narrow within 0.67-1.5 of finding 355's 0.06 (75%) | 0.067 | held |
| 4. every entry 0.25+ at 8 x 128 (45%) | neutral 0.245 | missed, by 0.005 |
| 5. 4 x 128 within 0.1 of 8 x 128 (55%) | 0.357 against 0.348 | held |
| 6. a fifth of w25 replies say a held cell (50%) | 8 of 59, 14% | missed |
| 7. no run diverges (90%) | none did | held |
| call | 0.348, readable | *Width helps, not enough* |

## What it says

1. **Width is the knob, and it climbs.** In one set of runs: 7 or fewer phrases 0.07, 8-11 0.25, 25 0.35-0.48. Finding 355's split had one entry at 25; this read has five, and it holds.
2. **At 1M, 25 phrases a slot is a third of the way, not composition.** Finding 354's ladder read 0.56 at 30 phrases on a small deck; on the full deck four new entries sit at 0.35. Twenty-five is not enough to make held cells as likely as trained ones here.
3. **What the slot joins matters as much as its width, so far.** The one entry over 0.5 joins two complete clauses with a comma ("Smart choice, nothing beats something tasty"), as the old react_cannot does. The three under 0.36 attach a modifier to a phrase -- a reason, a manner, a time ("make it part of your morning / so you do not have to think about it"), where the second half has to fit the first. Four entries can only suggest this; it is not tested.

**Consequence, as pre-registered:** *Width helps, not enough* -- the owner picks between wider still (40+ phrases a slot) and size. Point 3 names a cheaper test first: the same 25 x 25 width with the halves joined as two clauses ("{a habit}, {a reason it helps}."), set against the modifier form of the same entry.

## What it does not settle

Four entries and one generator seed; a ratio rests on 15-40 contexts, and neutral reads only 138 of its 156 held cells after the leaks are dropped. The clause-versus-modifier split is across entries whose content also differs, so content is not held still. The hand read is unblinded and small. Whether more width, a wider model, or more passes closes the rest is not read.

## Reproduce

- `python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/w25_p25` at 7e78a5a5; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_w25p25.py --tokenizer wordfirst_deckfresh737`.
- `cmd /c "python scripts/gpu.py run --name wordfirst_w25 --detach python -u data/run_wordfirst_w25.py"` (the four configs in order).
- `python scripts/probe_wordfirst_ladder.py slots --build w25_p25 --tag w25 --drop-leaks --runs` the four runs (through the lock) -> `evals/results/wordfirst_slots_w25__meter.json`; pooled by entry and by the narrower slot's phrase count.
- The hand read: each 8 x 128 run's reply at 0.7, `torch.manual_seed(5101)`, to the w25 meter contexts' user lines -> `evals/results/wordfirst_w25__hand.json` and `_hand_sheet.txt`.

**Cost:** 2026-12-07, from the owner's "Third" (~09:10) to the write-up at ~10:40 (~90 min): lists ~20 min; four builds 490-505 s each (the plan tag and two rounds of guard 37 cost three); a leak count that ran a regex 23 CPU-minutes before a plain count took one; mix ~1 min; four runs 333 s on the 3080; meter ~8 min; hand read ~6 min (CPU, beside the meter); write-up ~15 min.
