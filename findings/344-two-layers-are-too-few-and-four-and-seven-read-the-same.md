# At one size, each extra layer reads a little cleaner

**Full result:** The shape read (owner 2026-12-04, after the depth research: "train all 3 of those shapes with two seeds each" on wave 2's deck, "and a 8x128 as well to the mix"). One deck -- the base and all thirteen sections, 677 counted words, 38,106 trained exchanges -- at four shapes, two seeds each, 100 passes: 2 x 180, 4 x 128 and 7 x 96 at one block budget (775-788K), and 8 x 128 at twice it. **Blind hand read, 75 held-back lines, both seeds of every shape on one sheet, 150 replies a cell (clean / awkward / wrong, garbled runs among the wrong): 8 x 128 106 / 13 / 31 (23), 7 x 96 101 / 12 / 37 (30), 4 x 128 95 / 7 / 48 (33), 2 x 180 88 / 11 / 51 (40).** At one budget the read climbs with depth -- 88, 95, 101 -- each step inside the line of 10 set before the runs (-7 and +6 against four layers) and the two ends past it (13), the difference in garbled sentences. Twice the depth reads +11 over the 4 x 128 with ten fewer garbled runs, and learns its deck most by heart: it recites 13 points over the data's floor, against 7-8 for the 4 x 128, and has the worst held-back reply loss of the four. **Sensible and not in the data** (owner's question): clean replies that are not a trained reply word for word, 8 x 128 85 and 7 x 96 85 of 150, 4 x 128 76, 2 x 180 68 -- the 8 x 128's lead in clean is its recited replies (21 against 16), and it writes the most clean sentences of a shape nowhere in training (51 against 33). The wrong thing is level across all four shapes (thing swaps 156-196 counted mechanically, inside the seed spread for the three deepest). **No pre-registered call fits** -- the calls assumed one shape would stand apart or none would; what came is a gradient.

**Amended 2026-12-04, the same day:** item 13's eight labels were transcribed into the label file in the wrong order (my notes read c a c c g c g c; the file held c a c g c g c c), found while reading the owner's question on new replies -- a garbled reply showed as clean. Fixed, re-tallied: 2 x 180 87 -> 88, 4 x 128 97 -> 95, 7 x 96 100 -> 101, 8 x 128 unchanged. The committed headline ("Two layers are too few; four and seven read the same") read 2 x 180 as 10 under four layers; corrected, it is 7 under, inside the line, and the three at one budget read as a gradient. Every other item was checked against the notes and matches.
**The runs** (`configs/nano1m_wordfirst_deck677_4x128_p100.py` holds the pre-registration, committed before any run in 7f201290). `data/wordfirst/deck677/` (`build --out data/wordfirst/deck677`, every section on disk, at 5f42a62c's generator: 38,106 trained, 3,688 held back, 1,201,324 tokens a pass, 0 failure(s), 11 min on the CPU); tokenizer `wordfirst_deck677`, 3,661 ids; mix `configs/mix_wordfirst_deck677.py`. Four heads in every shape. 29,329 iterations (100 passes), lr 3e-3 to 3e-4, warmup 50, block 128, batch 32, compile on -- finding 342's settings, held for every shape. 32.3 min on the 3080 for all eight under the lock, uncontended (`data/run_wordfirst_shapes.py`): 4 x 128 217 / 195 s, 2 x 180 172 / 150 s, 7 x 96 294 / 277 s, 8 x 128 323 / 310 s. None diverged.

| shape | blocks | word table | total | final val (training text) |
|---|---|---|---|---|
| 2 x 180 | 778,320 | 658,980 | 1,460,520 | 0.633 / 0.617 |
| 4 x 128 | 787,456 | 468,608 | 1,272,576 | 0.742 / 0.731 |
| 7 x 96 | 775,488 | 351,456 | 1,139,328 | 0.771 / 0.771 |
| 8 x 128 | 1,574,912 | 468,608 | 2,060,032 | 0.508 / 0.508 |

The val tail is a second copy of the training text, so "val" here is fit, not generalisation.

## The counts (`scripts/probe_wordfirst_ring.py decode --arms shapes`)

Every held-back line is a shared line (one build, one tokenizer): 3,688, of them 2,871 thing lines. At 0.7, seed 5101; greedy beside it (finding 341's rule). Reply loss in nats a reply token. Swaps are finding 339's `thing_swap`, same_kind + near, on the thing lines.

| cell | seed | own trained | held back | thing lines kept | swaps | kept, greedy |
|---|---|---|---|---|---|---|
| 2 x 180 | 1337 / 2 | 0.229 / 0.242 | 1.002 / 0.994 | 2,117 / 2,130 | 97 / 99 | 2,181 / 2,214 |
| 4 x 128 | 1337 / 2 | 0.255 / 0.266 | 0.890 / 0.891 | 2,198 / 2,182 | 72 / 91 | 2,287 / 2,264 |
| 7 x 96 | 1337 / 2 | 0.310 / 0.306 | **0.817 / 0.832** | 2,224 / 2,142 | 68 / 88 | **2,368 / 2,256** |
| 8 x 128 | 1337 / 2 | **0.173 / 0.187** | 0.997 / 0.983 | 2,125 / 2,158 | 80 / 76 | 2,194 / 2,179 |

**Said by heart, against its floor** (`heart --arms shapes`, finding 343's count, from the saved replies). Gold -- the generator's own replies to the same lines -- recites 24% of its sentences against this deck's text (first sentence 7%, later 49%), 0 whole replies.

| cell | sentences, seed 1337 / 2 | over gold | first sentence | later | whole replies |
|---|---|---|---|---|---|
| 2 x 180 | 33% / 33% | +9 | 25-26% | 44-45% | 622 / 559 |
| 4 x 128 | 32% / 31% | +7-8 | 23-24% | 42-45% | 522 / 545 |
| 7 x 96 | 29% / 30% | **+5-6** | 21-23% | 43% | **437 / 495** |
| 8 x 128 | 37% / 37% | **+13** | 28% | 52% | 621 / 654 |

**The ring.** Tier A named back 122-128 of 132, tier B 121-134 of 139, tier C 51-57 of 61, in every run; carry 26-40 of 64 with no order by shape (2 x 180 40 and 33, 8 x 128 36 and 36, 4 x 128 32 and 27, 7 x 96 31 and 26). Never-seen ring things are never named, in any run.

## Read by hand

`evals/results/wordfirst_deck677__blind.txt`: 75 clean held-back lines, eight replies an item -- both seeds of all four shapes -- shuffled, labelled with no run beside them and a wrong reply marked by its kind on the sheet, joined only afterwards by `tally --arms shapes`.

| cell | seed 1337 | seed 2 | both | garbled | another thing | wrong fact | advice that does not fit |
|---|---|---|---|---|---|---|---|
| 2 x 180 | 44 / 3 / 28 | 44 / 8 / 23 | **88 / 11 / 51** | 40 | 4 | 2 | 5 |
| 4 x 128 | 45 / 4 / 26 | 50 / 3 / 22 | **95 / 7 / 48** | 33 | 7 | 1 | 7 |
| 7 x 96 | 48 / 3 / 24 | 53 / 9 / 13 | **101 / 12 / 37** | 30 | 5 | 0 | 2 |
| 8 x 128 | 55 / 6 / 14 | 51 / 7 / 17 | **106 / 13 / 31** | 23 | 3 | 1 | 4 |

The seeds of one cell sit up to 5 of 75 apart, inside finding 342's 8 of 50; the line for a gap was set at 10 of 150 before the runs.

**What the wrongs are.** Garbled runs are most of every cell's wrongs (69-81%), and the shapes differ in them and in little else: another thing 3-7 a cell, a wrong fact said back 0-2. Garbled the same way in every shape -- a sentence that starts on its row and loses the thread: "Okay, a full fridge means a good day to?", "With the shirt so small, ... hang a shirt on the shirt on the water.", "Buying a toothbrush is out of my reach ... I am happy to help you set a budget everything kind of smell you like instead." "My fridge is very full." got seven garbled replies of eight. Wrong things the deck itself sets up: "I ate my tomato this morning." drew "tomato soup" from six of eight replies (five read as another thing, one garbled) -- a wording the deck pairs with tomato. Two replies leaked a turn marker into the reply (`<|user|>` and `<|say|>`, from the 4 x 128 and 7 x 96 at seed 2), both read as garbled.

## Predictions, by row

Written in `configs/nano1m_wordfirst_deck677_4x128_p100.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| sheet, 7 x 96 against 4 x 128: within 10 (odds 55%) / 7 x 96 10+ cleaner (25%) / 10+ below (20%) | | 101 against 95 | within 10 (+6) |
| sheet, 2 x 180 10+ below 4 x 128 (55%) | 10+ below | 88 against 95 | missed: 7 below, inside the line (13 below 7 x 96) |
| sheet, 8 x 128 against 4 x 128: 10+ cleaner (45%) / within 10 (45%) | | 106 against 95 | 10+ cleaner (+11) |
| garbled runs: 8 x 128 fewer than 4 x 128 (60%) | fewer | 23 against 33 | as predicted |
| garbled runs: 7 x 96 within 5 of 4 x 128 (50%) | within 5 | 30 against 33 | as predicted |
| thing swaps: 7 x 96 under 4 x 128 (50%) | under | 156 against 163 | as predicted, inside the seed spread (72 / 91) |
| thing swaps: 8 x 128 under 4 x 128 (55%) | under | 156 against 163 | as predicted, inside the seed spread |
| thing swaps: 2 x 180 over 4 x 128 (60%) | over | 196 against 163 | as predicted |
| own-trained loss: 8 x 128 lowest in both seeds (75%) | lowest | 0.173 / 0.187 | as predicted |
| own-trained loss: 2 x 180 highest of the three at one budget (55%) | highest | 0.229 / 0.242, the lowest; 7 x 96 highest | missed |
| no run diverges at lr 3e-3 (85%) | none | none | as predicted |
| call | | 7 x 96 +6, 2 x 180 -7 / -13, 8 x 128 +11 | none fits |

**Why no call fits.** *Depth pays* needed 7 x 96 10+ over 4 x 128 (+6). *Shape is level* needed the three at one budget within 10 of each other (2 x 180 is 13 under 7 x 96). *Width pays* needed 4 x 128 or 2 x 180 10+ over 7 x 96 (both are under it). The calls were written as a ranking with one end winning; what came is a gradient whose steps are each inside the noise. Nine of the eleven predictions held. Said as it is, not fitted to the nearest call.

## Sensible and not in the data

Asked by the owner after the read (2026-12-04): turn "learned by heart" around -- who wrote sensible replies the data never had? Every reply on the sheet sorted three ways against the deck's training text (scratch script, not on disk): **recited**, a trained reply word for word; **recombined**, every sentence's shape is trained -- the user's own words blanked on both sides, so a trained sentence with the user's thing put in its slot counts as trained -- but the reply as a whole is not; **new shape**, at least one sentence whose shape is nowhere in training. Crossed with the blind labels (clean / awkward / wrong):

| cell | recited | recombined | new shape | clean and not in the data |
|---|---|---|---|---|
| 2 x 180 | 20 / 0 / 1 | 37 / 1 / 0 | 31 / 10 / 50 | 68 |
| 4 x 128 | 19 / 0 / 1 | 38 / 0 / 4 | 38 / 7 / 43 | 76 |
| 7 x 96 | 16 / 0 / 1 | **52** / 2 / 1 | 33 / 10 / 35 | **85** |
| 8 x 128 | 21 / 0 / 0 | 34 / 1 / 0 | **51** / 12 / 31 | **85** |

Recited replies are almost always clean (76 of 79) and recombined ones nearly so (161 of 170): a reply built from trained sentences rarely goes wrong. New shapes are where every wrong reply lives, and where the shapes part. The 7 x 96 and the 8 x 128 tie on sensible replies the data never had, by different routes: the 7 x 96 joins whole trained sentences in new ways (52), the 8 x 128 writes new sentences (51 clean new shapes against the 7 x 96's 33). The 8 x 128's lead in plain clean (106 against 101) is its recited replies.

**What a clean new shape is**, read by hand beside the nearest trained sentence (161 of them across the four cells): almost all join a trained opening or lead onto a trained piece of advice and put the user's thing, person or time in it -- "Okay, it is a good idea to ask him what he is in the mood for." for a father always hungry, where training says "ask your grandpa what he is in the mood for"; "Good for you, you visited the beach on Tuesday." A few are new past that: four phrases in clean replies occur nowhere in the training text --

- "I would like to read my textbook later today." -> "Okay, see if you can start with the part you can work on first. So, how much time do you have?" (8 x 128)
- "My little nephew is late." -> "Oh no, your little nephew is late. If your little nephew is still late, give him a quick call since he is probably on the way." (8 x 128; "If your ... is still late" is in no trained reply -- the lead is the wet-thing row's "If the belt is still wet")
- "My fish is a bit cold." -> "Oh no, a good first step is to warm the fish slowly in a pan for a few minutes." (8 x 128)
- "I visited the beach on Tuesday." -> "Good for you, you visited the beach on Tuesday. A day at the beach sounds like a good one." (8 x 128)

Beside them: "Ugh, this belt is really wet." -> "That wet belt is annoying. If the belt is still wet, leave it by an open window so it dries out all the way." (7 x 96); "Will you book a road trip?" -> "Sadly, booking a road trip is not something I can help with. I can help you pick a good time." (4 x 128).

## What it says

1. **At one budget, each extra layer reads a little cleaner.** 88, 95, 101 clean of 150 for two, four and seven layers; garbled runs 40, 33, 30. No step is past the line set before the runs; the two ends are. 2 x 180 fits its own training replies best of the three (0.23-0.24), recites most over its floor of the three (+9) and writes the fewest sensible replies the data never had (68): the extra width went to the deck by heart, not to sentences that hold together. The published record puts most of depth's gain in the first few layers (Petty et al., NAACL 2024); here the climb is still there at seven, if small.
2. **The deepest at one budget learns least by heart and generalises best underneath.** 7 x 96 has the fewest recited replies (437 and 495 of 3,688; +5-6 over the floor), the highest own-trained loss, the best held-back reply loss (0.82-0.83 against 0.89), keeps the thing most often greedy, and joins trained sentences into new replies more than any other shape (52 clean). It does this with a word table of 96 numbers a word against 128, the caveat the pre-registration named -- so the narrower table did not cost it, at this deck.
3. **Twice the depth reads cleaner by learning more by heart.** 8 x 128 has the fewest garbled runs (23 against 33) and the most clean replies, and it recites 13 points over the floor -- the most of the four here, where the 4 x 128 on the smaller decks of finding 343 sat at +9 to +16 -- with the worst held-back reply loss and no better thing copy. Size again, as in findings 338 and 342: a larger model writes fewer broken sentences and leans harder on the ones it was given. Whether depth is a better way than width to spend a second budget is not answered: no 4 x 180 was run beside it.
4. **The wrong thing is not a depth problem.** Swaps differ by shape only where the shape is shallow (2 x 180); among the three deepest they sit inside one cell's seed spread. Findings 337-342 put the thing copy on practice per ring thing, not model size; this puts it on neither depth nor width.

**Cost:** 2026-12-04, 09:00 to ~10:05 by the shell clock (~65 min, estimate ~2 h 45 min): the build 11 min on the CPU, tokenizer, mix, configs, the probe's set and the pre-registration while it built, eight runs 32.3 min on the 3080, decode 5.4 min and greedy 5.6 min, one blind sheet of 600 replies ~10 min, the write-up ~10 min.

**What it does not settle.** One deck, one size, lr held: a deeper model might want a lower rate, and the 7 x 96 might pull ahead under one. Two seeds a shape. The 8 x 128 is not matched to a wider model of its size. The table caveat for 7 x 96 is noted, not tested (an untied wider table would separate it).
