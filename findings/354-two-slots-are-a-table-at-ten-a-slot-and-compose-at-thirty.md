# Two slots are a table at ten and compose at thirty

**Full result:** The coverage ladder (PLAN-WORD-FIRST-WIDEN section 7, step L; owner 2026-12-06, "Yes" to starting M0 and the ladder). H2 says he recalls whole replies because most contexts have one that fits, and that replies built from parts with more combinations than he can store make composing the cheaper rule; finding 326 read the other side at low width (held piece pairs 6-11 times rarer than trained ones) and nobody had varied the width. Here the item layer's remark for foods eaten and things bought is one sentence of two hand-written slots -- "The curry was a great pick, and good food can make the whole day better." -- drawn from the first 3, 10 or 30 of each slot's list, a fixed quarter of the pairs never drawn anywhere, the rest of finding 353's build unchanged. **At 3 and 10 a slot he learns the table: after an A, a b it was never paired with gets 0.005 and 0.05 of the probability a paired b gets (8 x 128, mean of seeds and families). At 30 a slot he composes: 0.56** -- against a no-effect control of 0.68-1.12 at every rung -- and of the ladder sentences he writes freely at 30, 13-16% are never-paired combinations where independence would be 25% (0-1% at 3 and 10). Blind, 30 a slot reads no worse than 3 (33 of 40 clean against 29; 10 a slot 35), and the never-paired sentences on the sheet read 4 clean and 3 awkward, the awkward ones for what a clause says ("the nuts sound like a great meal"), not for the join. The pre-registered call is ***composition switches on at 30***. Eight of ten predictions held.
**The builds.** Finding 353's (`gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid` inv677's and inv677_s5's held-out words `--provenance`) plus `--ladder W` (`scripts/wfgen/ladder.py`, `scripts/wordfirst/ladder.json`): for "ate" and "bought", the remark the item layer would give is `{A}, {b}.`, A naming the thing with its verb agreeing, b a thought that fits any thing of the situation; 30 A and 30 b a family, every word on the list (guard 8), every A opening on the thing so none meets the stock-opening cap. A pair with (i + j) % 4 == 3 is never drawn: 2 of 9 cells at W = 3, 24 of 100 at 10, 224 of 900 at 30. `probe_wordfirst_ladder.py check` found no held pair in any of ~1,039,000 replies a rung (all 25 passes); guard 48 reads pass 0. Off, the generator writes its old bytes (`check_wordfirst_same.py` green). Each rung 0 failures, ~6 min. One rung-30 clause equal word for word to a row's own line ("{M} sounds like the right call") tripped guard 36 on the first rung-30 build and was reworded before any run.

**Dose.** Ladder sentences on trained lines of all 25 passes, ate / bought: 33,108 / 31,546 at W = 3, 39,571 / 37,882 at 10, 40,214 / 37,696 at 30. A trained pair is seen a median **5,320 / 4,816 times at 3, 511 / 495 at 10, 58 / 55 at 30** (fewest 28). Rung 3 draws ~17% fewer: its seven sentences a thing meet the ten-use cap and the item layer falls back to the row's lines.

**The runs** (pre-registration `configs/nano1m_wordfirst_ladder3_8x128.py`, committed before any run in 16569d32). One tokenizer for every rung, `wordfirst_deckfresh737` (spelt); mixes 35,985,079 / 36,216,157 / 36,206,678 tokens. 4 x 128 and 8 x 128, block 128, batch 32, lr 3e-3 to 3e-4, 8,700 iterations, compile on, seeds 1337 and 2. Twelve runs through the lock (`data/run_wordfirst_ladder.py`), 1,022 s; 65-114 s each. None diverged.

## The meter (`probe_wordfirst_ladder.py meter`)

Up to 40 held-back lines a family a run whose gold held a ladder sentence; the gold's prefix kept, its A swapped for every A of the rung, the context ending at the comma; every b of the rung scored and normalised, p(j | i). **Seam ratio**: per b, mean p over its held A's against its trained A's, geometric mean over b's -- 1 is composition, finding 326's 0.09-0.17 the table. **Control**: the same arithmetic on trained cells only, (i + j) % 4 == 1 against the other trained cells -- added before any run, after a smoke test on finding 353's 8 x 128 (never saw the ladder) read 0.05 and 0.36 at width 10 with on-list mass 1e-13. A rung is read where the control is within 0.67-1.5 and on-list mass 0.5 or more: every cell here is. Printout `evals/results/wordfirst_ladder__meter.json`.

| W | shape | seam ratio, ate (1337 / 2) | bought (1337 / 2) | control range | on-list mass | excess on b, ate / bought |
|---|---|---|---|---|---|---|
| 3 | 8 x 128 | 0.008 / 0.007 | 0.002 / 0.002 | 0.68-1.12 | 0.99 | -0.01 to +0.11 |
| 3 | 4 x 128 | 0.010 / 0.013 | 0.001 / 0.003 | 0.88-0.95 | 0.99 | +0.05 to +0.10 |
| 10 | 8 x 128 | 0.053 / 0.063 | 0.040 / 0.039 | 1.00-1.10 | 0.98 | +0.08 to +0.26 |
| 10 | 4 x 128 | 0.064 / 0.064 | 0.048 / 0.060 | 0.99-1.07 | 0.97-0.98 | +0.05 to +0.29 |
| **30** | **8 x 128** | **0.624 / 0.654** | **0.452 / 0.518** | 0.93-1.00 | 0.95 | +0.42-0.46 / +0.24-0.28 |
| 30 | 4 x 128 | 0.704 / 0.684 | 0.585 / 0.537 | 0.94-1.05 | 0.94 | +0.45-0.57 / +0.34-0.35 |

Means of seeds and families: 8 x 128 **0.005, 0.049, 0.562**; 4 x 128 0.007, 0.059, 0.628. Excess on b reads the same axis from the other end: 0 is the exact table, log(30 / 22.5) = +0.29 free composition at 30; ate at 30 sits above it (he does not know the list perfectly, mass 0.95), bought at it.

**Read by hand before believing it.** Three lines printed with their contexts and top five b's (rung 30, 8 x 128): the prefix kept ("Buying carrots sounds nice. The carrots were a happy find,"), the verb agreeing, the top b's sensible for the thing ("and a good buy can last a long time" for butter), a held b third after one A at 0.048 ("and you can enjoy it right away").

## The sample (`sample`)

Replies at 0.7 (seed 5101) to every held-back ladder line; ladder sentences parsed into (i, j). Printout `evals/results/wordfirst_ladder__sample.json`.

| W | lines | 8 x 128 held share (1337 / 2) | 4 x 128 (1337 / 2) | independence |
|---|---|---|---|---|
| 3 | 176 | 0.6% / 0.0% (1 / 0 of 154, 143) | 0.0% / 0.0% | 22.2% |
| 10 | 274 | 1.1% / 0.8% | 0.4% / 0.8% | 24.0% |
| 30 | 279 | **13.2% / 16.1%** (35, 43 of 265, 267) | 13.8% / 15.5% | 24.9% |

Twelve of each 8 x 128 seed's held-pair replies at 30, read: all but one sensible ("Yay, the ceviche was a smart pick, and a good bite can make you smile."; "Good, you finished the popsicles this morning. The popsicles were a fine pick, and food like that can turn a day around."); one crosses families ("the spaghetti sounds like a smart buy" to a line about eating it). The garbles in them sit outside the ladder sentence ("Oh, and did you have them say?").

## Read blind

`evals/results/wordfirst_ladder__blind.txt`: 40 lines, the 8 x 128 seed-1337 reply of each rung, shuffled per item, labelled c / a / wrong by kind with the key unread, joined by `tally`. **Amended before the sheet was read:** the registered pool (held back in all three rungs) held 17 lines, since each rung's build holds back its own lines; the sheet drew from lines held back in any rung and trained in none (188), which keeps the condition that matters -- no run trained on the line.

| W | clean / awkward / wrong | garbled (at the slot comma / inside a slot) | does not fit |
|---|---|---|---|
| 3 | **29** / 11 / 0 | 0 | 0 |
| 10 | **35** / 3 / 2 | 1 (0 / 1) | 1 |
| 30 | **33** / 5 / 2 | 1 (0 / 0) | 1 |

Rung 3's awkward replies are mostly its own list: "the clock sounds like a good buy, and a good buy makes life a little easier" -- A 0 with b 1, a trained pair in every rung, said word for word by rung 3 on five lines. The never-paired sentences on the sheet (all from rung 30): 4 clean ("The fish was such a good idea, and food tastes better when you are hungry."; "Nice, you ate your sandwich. The sandwich was a nice call, and good food is easy to love."), 3 awkward, each for a clause's content -- a snack called a meal (twice), a necklace only ordered "enjoyed right away". No garble on the sheet sits at the slot comma.

## Predictions, by row

Written in `configs/nano1m_wordfirst_ladder3_8x128.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| 1. rung 3, 8 x 128, seam ratio under 0.3 (75%) | under | 0.005 | as predicted |
| 2. rises 3 < 10 < 30 at 8 x 128 (60%) | rises | 0.005, 0.049, 0.562 | as predicted |
| 3. some rung reaches 0.5 at 8 x 128 (50%) | reaches | 0.562 at 30 (ate 0.64, bought 0.49) | as predicted, by a little |
| 4. rung 30 reaches 0.8 at 8 x 128 (25%) | 0.8 | 0.562 | missed |
| 5. rung 3: 8 x 128 at or under 4 x 128 (55%) | under | 0.005 against 0.007 | as predicted |
| 6. on-list mass 0.8+ at every rung, 8 x 128 (70%) | 0.8+ | 0.95-0.995 | as predicted |
| 7. sampled held share at least half independence at 30 (45%) | 12.5%+ | 13.2% / 16.1% | as predicted |
| 8. blind clean at 30 within 4 of 40 of rung 3 (65%) | within | 33 against 29 | as predicted |
| 9. garbled at 30 at or under 3, and inside slots more than at the comma (45%) | | 1 against 0; none at the comma | missed |
| 10. no run diverges (90%) | none | none | as predicted |
| call | | ratio 0.562, clean +4 | *Composition switches on at 30* |

Eight of ten.

## What it says

1. **H2 holds at 1M, and the switch is sharp.** Between ~500 and ~56 sightings a pair the seam ratio goes from 0.05 to 0.56 -- tenfold -- where 3 to 10 slots moved it from 0.005 to 0.05. Below the switch he stores which b follows which A as firmly as finding 326's model stored its pieces; above it, which A came first barely changes which b he writes, and he writes the combinations training never showed at more than half the rate independence would.
2. **The combinations are sensible.** The never-paired sentences read like the paired ones; what makes some awkward is the clause, which the generator also says on its own lines. Composition here costs nothing on the blind read.
3. **The smaller model composes a little more** (0.63 against 0.56 at 30; 0.007 against 0.005 at 3): the larger one stores more, as finding 337 found of whole lines.
4. **The variable is probably sightings a pair, not slot width.** Width and sightings moved together here (a family draws ~40,000 sentences however wide its lists), so a list drawn ten times as often may need about three times the width to reach the same place. A widening brief should carry the count -- pairs seen well under ~100 times -- not the number 30.

**Consequence, as pre-registered:** *Composition switches on at 30* -- batch A of PLAN-WORD-FIRST-WIDEN goes ahead with slot lists sized so a trained pair is seen at most about as often as here (~60 times over 25 passes), and the rest of M0 (the slot form in every list, the build-wide cap, G2-G4, whole-reply excess loss) is built.

## What it does not settle

On this meter, composing and never having stored the pairings look the same; what says they are composition and not noise is that he knows the lists (mass 0.95), writes held combinations freely, and they read sensibly. Whether the switch sits nearer 500 or 56 sightings -- no rung between 10 and 30. One sentence form (A, b), two families, one generator seed; one reader for 120 replies on 40 lines; rung 3's lower dose (17% fewer ladder sentences). Nothing here says composition reaches the stranger set or the deck's other lists.

## Reproduce

- `python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --ladder W --out data/wordfirst/ladderW_p25` for W in 3, 10, 30; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_ladderWp25.py --tokenizer wordfirst_deckfresh737`.
- `cmd /c "python scripts/gpu.py run --name wordfirst-ladder --detach python -u data/run_wordfirst_ladder.py"`.
- `python scripts/probe_wordfirst_ladder.py check`, `meter`, `sample`, `sheet`; label blind; `tally`.

**Cost:** 2026-12-06, from the owner's "Yes" (~16:05 by the shell clock) to the write-up at ~17:30 (~85 min; the plan's estimate for L was ~2.5 h): the ladder code, 120 clauses and small test builds ~25 min; three 25-pass builds ~6 min each (CPU, one rebuilt for guard 36); meter, sheet and pre-registration beside them; the fast guard sweep 454 s; twelve runs 1,022 s on the 3080 (one launch lost to a runner syntax error, 0 s); meter 3 min 52 s, sample 9 min 56 s, sheet ~2 min (CPU); labelling 120 replies ~8 min; the write-up ~10 min.
