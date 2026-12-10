# At greedy the larger model still garbles less: size holds

**Full result:** Finding 353's size read again at greedy (owner 2026-12-07, "Yes" to re-running the size comparison at greedy after finding 359). Finding 353's four runs on the 737-word deck -- 4 x 128 and 8 x 128, two seeds each -- decoded at temperature 0.7 top 50 and at greedy on all 3,997 held-back lines, and read blind on one sheet of 75 lines never on a word-first sheet, eight replies an item, 150 a cell. **At greedy the 8 x 128 reads 131 clean against the 4 x 128's 117, garbled 3 against 14. The pre-registered call is *size holds*:** the lead is 14 clean, over the line of 10, and greedy widens it rather than closing it (at 0.7 on this sheet: 105 against 98, garbled 15 against 30). Greedy is the larger lever of the two -- the 4 x 128 at greedy (117) reads cleaner than the 8 x 128 with the dice (105) -- and size adds on top of it: at greedy the 8 x 128 garbles one reply in fifty. **Four of seven predictions held.** Finding 353's 19-point clean gap at 0.7 did not reproduce on a fresh sheet (7 here); its garble gap did (24 against 11 there, 30 against 15 here).

## The sheet (`evals/results/wordfirst_sizegreedy__blind*`)

| setting | size | clean | awkward | wrong | garbled | another thing | wrong fact | does not fit |
|---|---|---|---|---|---|---|---|---|
| t07 (0.7, top 50) | 4 x 128 | 98 | 10 | 42 | **30** | 2 | 3 | 7 |
| t07 | 8 x 128 | 105 | 21 | 24 | **15** | 0 | 4 | 5 |
| greedy | 4 x 128 | **117** | 12 | 21 | **14** | 1 | 3 | 3 |
| greedy | 8 x 128 | **131** | 10 | 9 | **3** | 0 | 4 | 2 |

By seed (s1337 / s2), clean: t07 4 x 128 45 / 53, 8 x 128 53 / 52; greedy 4 x 128 59 / 58, 8 x 128 65 / 66. Garbled: t07 15 / 15 and 10 / 5; greedy 5 / 9 and 2 / 1. Every greedy seed of the 8 x 128 is above every greedy seed of the 4 x 128, and both seeds of each size gain at greedy.

## What the garble is made of

Sorted by read D's kinds after the tally (`evals/results/wordfirst_sizegreedy__garble_kinds.json`):

| setting | size | splice | intrusion | broken word | copy error | repeat | all |
|---|---|---|---|---|---|---|---|
| t07 | 4 x 128 | 16 | 8 | 1 | 3 | 2 | 30 |
| t07 | 8 x 128 | 11 | 0 | 4 | 0 | 0 | 15 |
| greedy | 4 x 128 | 12 | 0 | 1 | 1 | 0 | 14 |
| greedy | 8 x 128 | 3 | 0 | 0 | 0 | 0 | 3 |

As in finding 359, greedy takes out the intrusions (another scene's word: "you really need to water a wrap", "soccer is a great way to meet the math") and the repeats. What greedy leaves in the 4 x 128 is splices -- a sentence that starts on one trained phrase and ends on another: "A short invitation will not keep you done if you do not send it", "Now the fun is fun", "check if the bow and the strings". The 8 x 128 at greedy leaves three, all splices, one of them on a line every reply found hard ("I only slept a few hours this week" -> "Oh no, you cannot go to a friend."). **The splice is the garble the dice do not explain, and it is the one size moves: 12 against 3 at greedy.** Copy errors, which finding 359 found the dice leave alone, are few on this deck at either setting (3 / 0 / 1 / 0).

## Counted on all 3,997 lines, no reader (`evals/results/wordfirst_sizegreedy__auto.json`)

| run | whole reply in training, t07 / greedy | sentences in training | distinct replies | a sentence twice |
|---|---|---|---|---|
| 4 x 128 | 21.6% / 23.7% | 45.6% / 50.5% | 99.3% / 94.7% | 0 / 0 |
| 4 x 128 s2 | 22.3% / 25.7% | 45.4% / 49.4% | 99.2% / 94.2% | 0 / 0 |
| 8 x 128 | 25.9% / 27.3% | 51.7% / 55.2% | 99.2% / 93.7% | 0 / 0 |
| 8 x 128 s2 | 23.6% / 23.6% | 51.2% / 53.5% | 99.4% / 95.1% | 0 / 0 |

The t07 rows match finding 353's counts (21.5 / 22.2 / 25.7 / 23.5% whole replies). Greedy recites 0-3 points more and gives the same reply to 5-6 lines in a hundred that the dice told apart; it never loops.

## Predictions, by row (pre-registration in f1ed6e57)

| prediction (odds) | read | |
|---|---|---|
| 1. t07, this sheet: 8 x 128 clean 10+ above 4 x 128 (60%) | +7 | missed |
| 2. greedy garbles at most half of t07 at each size (65%) | 14 of 30, 3 of 15 | held |
| 3. the clean gap between sizes smaller at greedy than at t07 (65%) | 14 against 7: larger | missed |
| 4. greedy 8 x 128 garbled at most 6 (50%) | 3 | held |
| 5. greedy 4 x 128 garbled at most 10 (45%) | 14 | missed |
| 6. greedy 4 x 128 clean at least t07 8 x 128 minus 5 (50%) | 117 against 105 | held |
| 7. no greedy reply says a sentence twice (70%) | 0 of 15,988 | held |
| call | | *Size holds* |

The pre-registration asked that a missed prediction 1 be said first: **on a fresh sheet at 0.7, finding 353's 19-point clean gap reads 7** -- inside the noise line -- while its garble gap reproduces (half, both times). At 0.7 the 8 x 128's extra clean replies partly turn into awkward ones (21 against 10), which is how the gap shrank. At greedy that does not happen, and the gap is 14.

## What it says

1. **Size is real, and it was half hidden by the dice.** Plainly: with the dice, both models stumble often enough that the bigger one's advantage is partly drowned out. Read each at its best, the bigger one is clearly cleaner -- 131 against 117 -- and garbles almost never.
2. **Decoding is the bigger lever, and it is free.** Greedy lifts the 4 x 128 by 19 clean and the 8 x 128 by 26; size lifts greedy by 14. The small model at greedy reads cleaner than the large one with the dice.
3. **What size buys is splices.** The dice make intrusions, broken words and repeats; greedy removes them at both sizes. What is left is a sentence stitched from two trained phrases that do not fit, and the larger model makes a quarter as many. That is the fault findings 355-358 traced to the joins between slots, now seen to shrink with the model -- the room a model has to carry which phrase may follow which.
4. **Blind-sheet levels drift.** Finding 353's 0.7 cells read 100 / 119; the same replies' cells here read 98 / 105. Finding 359 said a level does not carry between sheets; this is a second case, on the clean column rather than the garbled one.

**Consequence, as pre-registered:** *Size holds* -- size stays a lever on garble, read at greedy from here. The owner's choice between wider and size (findings 355-358) stands, with size's case stronger at greedy than it was at 0.7.

## What it does not settle

One deck (737 words), two shapes, two seeds a shape, one reader who has read this deck's replies before (none of these 75 lines). Whether 8 x 128's lead grows or closes at a third size, or on a wider deck, is not read. The splice count at greedy is 12 against 3 on 150 replies each -- a large ratio on small counts. Greedy's same-reply-to-similar-lines cost (5-6% fewer distinct replies) is counted, not read in a conversation.

## Reproduce

- `python scripts/probe_wordfirst_size_greedy.py decode` (CPU, 4 runs x 2 settings, 281 s) -> `evals/results/wordfirst_sizegreedy__replies.json` (kept local: over the 2 MiB cap).
- `auto` -> `_auto.json`; `sheet` (seed 5700) -> `_blind.txt`, `_blind_key.json`; label `_blind_labels.txt`; `tally` -> `_blind_tally.json`, `_blind_garbled.json`; kinds by hand -> `_garble_kinds.json`.

**Cost:** 2026-12-07, from the owner's "Yes" (~15:00) to the write-up (~15:30; estimate ~45 min): probe and pre-registration ~10 min; decode 281 s on the CPU; blind label of 600 replies ~10 min; kinds and write-up ~10 min. No GPU.
