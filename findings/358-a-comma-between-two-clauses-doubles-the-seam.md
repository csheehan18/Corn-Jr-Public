# A comma between two clauses doubles the seam

**Full result:** The comma-form test (finding 356; owner 2026-12-07, "Yes do the comma form test"): finding 356's forgot and retrace entries, their first slots unchanged and their second slots rewritten item for item from a modifier ("so the morning is easier") into a whole clause after a comma ("it makes the morning easier"), trained at finding 356's shapes, seeds and compute. **The pre-registered call is *the join matters*.** The two entries' pooled seam ratio goes from **0.315 to 0.606** at 8 x 128 (mean of seeds; 0.572 / 0.640 against 0.308 / 0.322) and from 0.318 to 0.616 at 4 x 128; each entry roughly doubles on its own (forgot 0.285 -> 0.567, retrace 0.349 -> 0.651). The two unchanged entries stay put (tasty 0.606 -> 0.629, neutral 0.245 -> 0.238), and so do the narrow slots (0.066 / 0.059) -- the change is the join, not drift. At the same 25 phrases a slot, two clauses joined by a comma reach finding 354's ladder at 30 (0.56); a phrase and its modifier stop at a third. **Six of six predictions held.**

**The deck.** `w25c_p25` is finding 356's `w25_p25` with two entries changed and nothing else. The first slots keep all 25 phrases; the second slots are the same 25 meanings as clauses, the template "{@a}, {@b}" in place of "{@a} {@b}", renamed `w25c_forgot_item` and `w25c_retrace`:

| modifier (finding 356) | clause (here) |
|---|---|
| so the morning is easier | it makes the morning easier |
| so you can relax | then you can relax |
| and save yourself a trip | it saves you a trip |
| with fresh eyes | fresh eyes can spot it |
| in case it slipped down | it may have slipped down |
| and take it one spot at a time | take it one spot at a time |

In the build they read as speech does: "For the textbook, keep a small bag ready with the things you always need, it is one less thing to remember." Finding 353's flags; 43,431 trained, 4,013 held back, 0 failures on the first build, 497 s. Like for like with finding 356, counted before any run: trained cells seen 469 of 469 for both entries at a median 14 sightings (the same), meter contexts 17 and 15 (the same), no held cell of either in train.txt. The clause half is 0.5-0.8 words longer on average.

**The runs** (pre-registration `configs/nano1m_wordfirst_w25cp25_8x128.py`, committed before any run in a834b4d7). Tokenizer `wordfirst_deckfresh737`, mix `configs/mix_wordfirst_w25cp25.py`, 40,203,086 tokens; 4 x 128 and 8 x 128, four heads, block 128, batch 32, lr 3e-3 to 3e-4, warmup 50, 8,700 iterations, compile on, seeds 1337 and 2. Val 0.8318 / 0.8455 (8 x 128), 0.8751 / 0.8890 (4 x 128); 348 s for all four.

## The meter (`probe_wordfirst_ladder.py slots --build w25c_p25 --tag w25c --drop-leaks`)

| entry | form | 8 x 128 s1337 | 8 x 128 s2 | 4 x 128 s1337 | 4 x 128 s2 | controls |
|---|---|---|---|---|---|---|
| forgot | modifier (356) | 0.283 | 0.286 | 0.322 | 0.259 | 0.83-1.20 |
| forgot | **clause** | **0.500** | **0.633** | 0.499 | 0.615 | 0.95-1.06 |
| retrace | modifier (356) | 0.335 | 0.363 | 0.328 | 0.373 | 0.86-1.09 |
| retrace | **clause** | **0.654** | **0.647** | 0.708 | 0.660 | 0.73-0.93 |
| **the pair** | modifier (356) | 0.308 | 0.322 | 0.325 | 0.311 | |
| **the pair** | **clause** | **0.572** | **0.640** | 0.594 | 0.637 | |
| tasty (unchanged) | clause | 0.642 | 0.615 | 0.574 | 0.677 | 0.95-1.09 |
| neutral (unchanged) | modifier | 0.229 | 0.247 | 0.271 | 0.305 | 1.00-1.13 |
| 7 phrases or fewer, 37 pairs | | 0.066 | 0.059 | 0.066 | 0.065 | 0.91-1.04 |
| 8-11 phrases, 15 pairs | | 0.237 | 0.246 | 0.230 | 0.261 | 0.87-0.94 |

Retrace's clause controls sit low (0.73-0.84) but inside the readable 0.67-1.5. Every clause read on every run is above every modifier read of the same entry.

## The hand read

As finding 356's: each 8 x 128 run's reply at 0.7 (seed 5101) to the 107 user lines of the w25 meter contexts. The advice entries come up 20 times and say a held cell twice ("check your desk, a light can help"; "do a quick check at the door, it can be your new habit"), against 4 of 27 in finding 356's runs -- too few either way to read a rate. All five held-cell replies over the four entries read clean (`evals/results/wordfirst_w25c__hand_sheet.txt`; unblinded, a description).

## Predictions, by row

| prediction (odds) | read | |
|---|---|---|
| 1. clause pair 0.15+ above the modifier pair, 8 x 128 (45%) | 0.606 against 0.315, +0.29 | held |
| 2. clause pair 0.5 or more (30%) | 0.606 | held |
| 3. both entries up on their own (60%) | forgot +0.28, retrace +0.30 | held |
| 4. tasty and neutral within 0.07 of finding 356 (80%) | +0.023, -0.007 | held |
| 5. 4 x 128 moves the same way (70%) | 0.318 -> 0.616 | held |
| 6. no run diverges (90%) | none did | held |
| call | | *The join matters* |

## What it says

1. **How a slot joins its neighbour decides as much as its width.** At 25 phrases a slot, the same meanings as a modifier read 0.32 and as a clause after a comma 0.61. Finding 356's tasty entry was not an odd one out: the comma was its reason.
2. **A clause after a comma reaches the ladder's composition at 25 phrases.** Finding 354's ladder composed at 30 a slot (0.56); these entries read 0.57-0.64 at 25 on the full deck, beside tasty's 0.63.
3. **Why, plainly:** a modifier ("so you can relax") is written to finish one particular phrase, so the model learns which endings go with which beginnings -- a table. A clause after a comma ("then you can relax") stands on its own, so nothing ties it to the phrase before, and any pairing is as likely as any other. Finding 357 found the wide seams hold either way; this read says the clause seam also lets go of the pairing.

**Consequence, as pre-registered:** *The join matters* -- slot rewrites write their halves as clauses after a comma where the meaning allows, and the owner decides between that rewrite and wider or size.

## What it does not settle

Two entries and one generator seed. The clause is slightly longer, so "the join" includes length. The meter scores the second slot after the first and its comma; a clause the model can say after any comma reads as composition whether or not it means anything after that first phrase -- the hand read found every held clause sensible, but on five replies. What counts here is that unseen pairings come out as readily as seen ones, not that he chose them for their fit; a slot whose halves must agree (a verb and its object) is not something a comma can free, and is not tested.

## Reproduce

- `python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/w25c_p25` at a834b4d7; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_w25cp25.py --tokenizer wordfirst_deckfresh737`.
- `cmd /c "python scripts/gpu.py run --name wordfirst_w25c --detach python -u data/run_wordfirst_w25c.py"` (the four configs in order).
- `python scripts/probe_wordfirst_ladder.py slots --build w25c_p25 --tag w25c --drop-leaks --runs` the four runs (through the lock) -> `evals/results/wordfirst_slots_w25c__meter.json`; finding 356's reads from `wordfirst_slots_w25__meter.json`.
- The hand read as finding 356's, on `w25c_p25` and these runs -> `evals/results/wordfirst_w25c__hand.json` and `_hand_sheet.txt`.

**Cost:** 2026-12-07, from the owner's "Yes do the comma form test" (~10:30) to the write-up at ~11:10 (~40 min; the estimate was about an hour): clause lists ~5 min; one build 497 s, clean first time; counts and pre-registration ~8 min; four runs 348 s on the 3080; meter ~8 min with the hand read beside it; write-up ~10 min.
