# Four in five of his extra openers are recall, not the pools

**Full result:** The disjoint-halves read (owner 2026-12-05, "yes" to the recitation plan's first two steps). The recitation read of 2026-12-04 found everything a 4 x 128 recites over its data's floor sits in the opening sentence, mostly as openers the deck used once -- and could not say whether that was memory of the one exchange or what any model of the pools would write. Here a 4 x 128 trained on each half of fresh677's deck lines (dealt by thing, every line still seen 100 times) answers the same 3,688 held-back lines; an opener only the *other* half holds was never in its training. **Each run writes openers only its own half holds 14.1% and 15.5% of the time, and openers only the other half holds 3.0% and 2.8% -- the generator's own rate for those sentences (2.7-2.9%).** Memory share, (own only - other only) / own only, is **79% and 82%**, mean 0.80: the pre-registered call is *Memory*. Without recall he writes a trained opener exactly as often as the generator does; recall adds 11 to 13 points of openers on top. Read by hand, the openers he never saw are as sensible as the ones he recalls (17 of 20 clean against 16 of 20, blind): the pools' construction is learned, and what memory adds is the wording. Follow-ups are memory too, in another way: a half run writes the other half's follow-ups 2.0-2.9% of the time where the generator writes them 9.8-11.4% -- he does not compose a follow-up he never saw, he picks from the ones he learned. Halving the deck at the same passes nearly doubled held-back reply loss (0.82 -> 1.39) and cut own-trained loss (0.25 -> 0.16). Five of seven predictions held.
**The runs** (pre-registration `configs/nano1m_wordfirst_fresh677hA_4x128_p100.py`, committed before any run in 5d8df384 with the instrument `scripts/recite.py` and its guard `scripts/check_recite.py`). `scripts/build_wordfirst_halves.py --src fresh677` (seed 5305) dealt fresh677's 38,106 deck lines in two by thing: all 677 things in both halves, A 19,060 lines and B 19,046, each line 100 times as in the full file, invented lines by hash (A 99,511 of 200,000); held-back lines, ring lines and ring test the source's. Tokenizer `wordfirst_fresh677`; 4 x 128, four heads, block 128, batch 32, lr 3e-3 to 3e-4, warmup 50, the file once, compile on, seed 1337 -- the full-deck 4 x 128's settings at half its steps. On the 3080 through the lock, uncontended, 232 s for both (`data/run_wordfirst_halves.py`).

| run | deck lines | tokens | iterations | seconds | own-trained reply loss | held-back reply loss | thing lines kept |
|---|---|---|---|---|---|---|---|
| half A | 19,060 | 65,745,572 | 16,051 | 122 | 0.157 | 1.388 | 2,040 of 2,871 (71%) |
| half B | 19,046 | 65,926,994 | 16,095 | 110 | 0.160 | 1.389 | 2,100 (73%) |
| full deck, finding 348 (seeds 1337 / 2) | 38,106 | 131,672,566 | 32,147 | 220 / 208 | 0.256 / 0.242 | 0.823 / 0.831 | 2,225 / 2,187 (77-76%) |

## The counts (`probe_wordfirst_ring.py decode --arms halves`, then `recite --arms halves`)

Sampled at 0.7, seed 5101, the same 3,688 shared held-back lines as finding 348. Each opener and follow-up a run writes is looked up in both halves' training replies: only its own half holds it, only the other half does, or both.

| writer | openers: own only | other only | both | memory share | follow-ups: own only | other only | both | memory share |
|---|---|---|---|---|---|---|---|---|
| half A | 519 (14.1%) | 111 (3.0%) | 158 (4.3%) | **79%** | 287 (13.3%) | 44 (2.0%) | 497 (23.1%) | 85% |
| half B | 573 (15.5%) | 103 (2.8%) | 160 (4.3%) | **82%** | 306 (14.1%) | 63 (2.9%) | 465 (21.4%) | 79% |
| generator, A only / B only (counted before any run) | 108 (2.9%) | 98 (2.7%) | | | 233 (9.8%) | 271 (11.4%) | | |
| full 4 x 128, A only / B only (counted before any run) | 8.6-9.8% | 8.7-9.3% | 3.8-5.2% | | 8.3-9.3% | 9.1-9.9% | 26.0-27.9% | |

Shares are of the run's openers (3,688) or follow-ups (2,156 and 2,173). The generator never saw either half, so its two rates are the gap a writer without memory shows: 2.9% against 2.7%. The full 4 x 128 saw both, so its two are level.

**Said by heart against its own half** (`recite`): half A 25.0% of 5,844 sentences, half B 25.7% of 5,861, against its own half's floor 17.6% and 18.1% -- +7.4 and +7.6, where the full deck's runs sat +6 and +9 over 23.7%. Openers whose wording the half trained once: 14.3% and 15.4% of openers, against the generator's 3.4% and 3.3% (the full deck: 15.5-17.2% against 4.7%). Whole replies found in training: 12.3% and 13.7% (generator 0%). Exact or one word off: 53.3% and 53.1% (generator 55.8% and 56.1%).

## Read by hand

Pre-registered: 20 openers half A wrote that only its own half holds and 20 that only half B holds, drawn with seed 5306, shuffled together and labelled for whether the opener fits the line before the key was read (`data/research/halves_handread*`, scratch).

| openers | clean | awkward | wrong |
|---|---|---|---|
| own half only (recalled) | 16 | 2 | 2 |
| other half only (never seen) | 17 | 2 | 1 |

Never seen, word for word a sentence of the other half: "Tomorrow morning, I have an exam." -> "Before tomorrow morning, get there a few minutes early so you feel ready."; "The game is pretty hard." -> "Aw, some games are made to be hard, and that is half the fun."; "Could you sell my mouse please?" -> "Selling your mouse is one thing I cannot do myself." The wrong ones are the same kind in both columns: a done thing read as a request ("I already fixed my sink earlier this week." -> "Fixing your sink needs hands, and I do not have any."; "I just found my silver coin." -> "I wish finding your silver coin was something I could do.") and a swapped thing ("Soap, could you buy it for me?" -> "I wish buying honey was something I could do.").

## Predictions, by row

Written in `configs/nano1m_wordfirst_fresh677hA_4x128_p100.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| 1. memory share of openers, mean of the two runs, 0.6 or more (65%) | 0.6+ | 0.79 / 0.82, mean 0.80 | as predicted |
| 2. each run's own-only opener rate above the full run's 9.8% (60%) | above | 14.1% / 15.5% | as predicted |
| 3. each run's other-only opener rate within 2 points of the generator's 2.7-2.9% (50%) | within 2 | 3.0% / 2.8% | as predicted |
| 4. memory share of follow-ups below that of openers in both runs (70%) | below in both | A 85% against 79%; B 79% against 82% | missed |
| 5. said by heart 8+ over its own half's floor in both runs (65%) | +8 | +7.4 / +7.6 | missed |
| 6. held-back reply loss above 0.823 / 0.831 in both (85%) | above | 1.388 / 1.389 | as predicted |
| 7. no run diverges (90%) | none | none | as predicted |
| call | | 0.80, both runs above 0.6 | *Memory* |

Five of seven.

## What it says

1. **The openers he recites over the floor are recall.** With the exchange out of his training, he writes that opener at the generator's own rate; with it in, five times as often. So the excess finding 343 located in the opening sentence, and the recitation read located in once-used openers, is memory of single exchanges seen 100 times, keyed by the thing (the "recollection" kind, Prashanth et al. 2024). The plan's lever 3 -- fewer passes, more new lines at the same compute -- and lever 2 -- many opener wordings per thing -- are aimed at it.
2. **The construction is learned; only the wording is memorised.** An opener he never saw comes out word for word as the generator built it for the other half, and reads as well as one he recalls. Recall is not what makes his openers sensible: drop it and the sense stays.
3. **Follow-ups are the pools held as wholes.** A half run rarely writes a follow-up only the other half holds (2.0-2.9%, against the generator's 9.8-11.4%): he picks among the follow-ups he learned rather than building new ones. In the full run that looks like sitting at the floor, because he learned the whole pool the generator draws from. Only the generator change (lever 1, follow-ups built from parts) moves that part.
4. **Half the data at the same passes is a model with twice the room.** Held-back reply loss rose from 0.82 to 1.39 and own-trained loss fell from 0.25 to 0.16; he kept the user's thing less (71-73% against 76-77%). The capacity story of the recitation read, run backwards.

**Consequence, as pre-registered:** *Memory* -- levers 2 and 3 are aimed right; next is the passes arm on the full deck (100, 50 and 25 passes).

## What it does not settle

One split of one deck, one seed a half; the two halves agree to within 3 points on every share, which is the only spread this read has. "Other half only" is the pools' rate for the other half's wordings, read as the rate for his own half's by symmetry; the generator's two rates (2.9% and 2.7%) are the evidence for that symmetry. The follow-up asymmetry (row 4) is one run each way and is reported, not called. The hand read is 40 openers from one run, labelled by one reader.

**Cost:** 2026-12-05, 16:58 (the owner's "yes") to 17:26 by the shell clock (~28 min; the recitation plan's estimate for both steps was ~1 h 30): the instrument, its guard (116) and the probe's `recite` and `floor` ~15 min; the halves build 13 s and both mixes ~1 min; the pre-registration committed at 17:17; two runs 17:17-17:21, 232 s on the 3080; decode 81 s; `recite` ~20 s; the hand read ~3 min; the write-up ~3 min. The blind sheet `decode` writes for every set was not part of this read and was not labelled. A full guard sweep started by mistake at 17:13 was stopped within a minute, before any GPU guard ran.
