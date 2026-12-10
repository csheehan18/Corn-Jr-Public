# The larger model carries three times the words at no cost

**Full result:** The things-only read (docs/PLAN-WORD-FIRST-DECK.md section 8 step 4; owner 2026-12-03, "Yes" to running it while wave 2's writers start). Wave 1 took the word-first deck from 226 counted words to 634 -- 408 things in seven sections -- and 12,857 trained exchanges to 35,616, with the generator, its rows and the base unchanged between the two builds. Both decks trained at 4 x 64 and 4 x 128, two seeds each, 100 passes. **Blind hand read, old ground (50 lines told only in words the base deck knows, both seeds, 100 replies a cell): 4 x 128 base deck 62 clean / 6 awkward / 32 wrong, larger deck 61 / 12 / 27 -- level; 4 x 64 base deck 52 / 12 / 36, larger deck 46 / 8 / 46.** **New ground (50 lines of the new words, the larger deck's runs only): 4 x 128 66 / 8 / 26, 4 x 64 49 / 9 / 42** -- the 4 x 128 says the new words as well as the old (66 against its 61). The 4 x 64's ten extra wrong replies on old ground are garbled runs (28 of its 46 wrongs against 20 of 36), not swaps (9 and 9): it cannot fit its own deck (own-trained reply loss 0.53 against 0.33). Held-back reply loss calls the larger deck far better at both sizes (4 x 128 0.80-0.84 against 1.64-1.65, and 0.85-0.90 against 1.24 on the base deck's own lines); the read says level, and the read is the verdict (finding 338). Thing swaps on the shared thing lines fell by two thirds at 4 x 128 (92 against 266). Pre-registered call: *carried* -- the words cost the 4 x 128 nothing where they were.
**The runs** (`configs/nano1m_wordfirst_deck634_p100.py` holds the pre-registration, committed before any run in be2ed1d4). `data/wordfirst/deck226/` (`build --sections none` at be2ed1d4: 12,857 trained, 1,273 held back, 409,065 tokens a pass, tokenizer `wordfirst_deck226`, 1,903 ids) and `data/wordfirst/deck634/` (`--sections food,house,people,things,places,play,school`: 35,616 trained, 3,249 held back, 1,112,847 tokens a pass, `wordfirst_deck634`, 3,337 ids), both 0 failure(s) at the default seed. Mixes `configs/mix_wordfirst_deck226.py` and `..._deck634.py`. 4 x 64 and 4 x 128, seeds 1337 and 2, 100 passes (9,987 and 27,169 iterations), lr 3e-3, block 128, batch 32, compile on: finding 338's settings. 1,117 s on the 3080 for all eight (23:15:50-23:34:30), beside six section writers' CPU builds -- a bound.

**What moves with the words, said before the runs.** Passes are held, so the larger deck trains 2.7 times the steps. Each model's table grows with its words (3,337 ids against 1,903), so the larger deck's models are larger by that table alone -- at 4 x 64 most of a model is its table. The ring changes: 178 of the picks were ring things in the base deck and are counted words in the larger one.

## The counts (`scripts/probe_wordfirst_ring.py decode --arms things`)

Shared lines: 2,514 held-back lines that neither build trained and both tokenizers encode -- 1,002 from the base deck's held-back lines, 1,512 from the larger deck's. 480 of the latter are told of a word that was a ring thing in the base deck and is counted in the larger one (the base deck's tokenizer knows it from its ring); the rest are the base's counted words. All eight runs at 0.7, seed 5101; greedy beside it (finding 341's rule) in the last column. Reply loss in nats a reply token on the 2,380 whose reply both tokenizers encode. Swaps are finding 339's `thing_swap`, same_kind + near, on the 1,740 thing lines.

| cell | seed | own trained | shared held back | on the base deck's lines | on the larger deck's | thing lines kept | swaps | kept, greedy |
|---|---|---|---|---|---|---|---|---|
| base deck 4 x 64 | 1337 / 2 | 0.337 / 0.329 | 1.209 / 1.225 | 0.860 / 0.870 | 1.464 / 1.484 | 984 / 1,003 | 153 / 114 | 1,067 / 1,122 |
| larger deck 4 x 64 | 1337 / 2 | **0.531 / 0.525** | 0.687 / 0.690 | 0.730 / 0.733 | 0.656 / 0.660 | 1,289 / 1,274 | 65 / 66 | 1,528 / 1,544 |
| base deck 4 x 128 | 1337 / 2 | 0.104 / 0.120 | 1.637 / 1.646 | 1.240 / 1.240 | 1.927 / 1.941 | 992 / 985 | 134 / 132 | 1,046 / 1,021 |
| larger deck 4 x 128 | 1337 / 2 | 0.245 / 0.244 | 0.796 / 0.836 | 0.854 / 0.904 | 0.754 / 0.786 | 1,250 / 1,306 | 54 / 38 | 1,318 / 1,346 |

**Home ground.** On the base deck's own 1,002 lines -- its wording, which the larger deck's runs also saw -- the larger deck still fits unseen replies better (4 x 128 0.85-0.90 against 1.24; 4 x 64 0.73 against 0.86-0.87) and swaps the thing about half as often at 4 x 128 (20 and 12 of 643 thing lines against 32 and 28; 4 x 64 24 and 24 against 35 and 20). The copy counted mechanically moved a little there: kept 466 and 483 against 443 and 464 at 4 x 128.

**Said by heart** (replies to lines a run never saw that are, word for word, in its own training text): 4 x 128 sentences 39% in all four runs (1,577 and 1,616 of about 4,100 for the larger deck, 1,609 and 1,580 for the base); whole replies 434 and 463 against 494 and 513. Exact string match against each run's own training text, so a bound from below on reciting -- and the larger deck's text is three times the size, so a sentence is likelier to be found in it by chance. The larger deck's 4 x 128 learns its own deck less by heart (own-trained loss 0.245 against 0.104-0.120), and recites the same share.

**New ground** (`new --arms things`): 1,485 held-back lines of the larger deck that the base deck's tokenizer cannot encode -- 1,382 told of a new word, 103 of an old word with a new thing. Only the larger deck's runs can read them.

| cell | seed | reply loss | new-word thing lines kept (1,381) | swaps | kept, greedy | sentences by heart |
|---|---|---|---|---|---|---|
| larger deck 4 x 64 | 1337 / 2 | 0.799 / 0.806 | 1,019 / 1,019 | 64 / 55 | 1,154 / 1,187 | 24% / 24% |
| larger deck 4 x 128 | 1337 / 2 | 0.880 / 0.928 | 1,003 / 1,027 | 52 / 50 | 1,031 / 1,066 | 41% / 41% |

The new words are kept as often as the old (73-74% against the same runs' 72-75% on the shared thing lines).

**The ring** (each build's own ring lines; not compared across arms, as pre-registered -- the rings differ): the larger deck's tier A named back 116-117 of 123 in all four runs, tier B 92-98 of 99, tier C 48-52 of 56, carry 25-38 of 60; the base deck's tier A 45-58 of 61, carry 12-16 of 43. Never-seen ring things are never named, in any run.

## Read by hand

**Sheet 1, old ground** (`evals/results/wordfirst_deck634__blind.txt`: 50 clean shared lines, 25 from each build's held-back lines, eight replies an item -- both seeds of all four cells -- shuffled, labelled with no run beside them, joined only by `tally --arms things`). Five of the 50 lines are told of a word that was a ring thing in the base deck.

| cell | seed 1337 | seed 2 | both | on the base deck's lines (50) | on the larger deck's (50) |
|---|---|---|---|---|---|
| base deck 4 x 64 | 30 / 3 / 17 | 22 / 9 / 19 | **52 / 12 / 36** | 29 / 5 / 16 | 23 / 7 / 20 |
| larger deck 4 x 64 | 21 / 3 / 26 | 25 / 5 / 20 | **46 / 8 / 46** | 23 / 4 / 23 | 23 / 4 / 23 |
| base deck 4 x 128 | 32 / 4 / 14 | 30 / 2 / 18 | **62 / 6 / 32** | 33 / 3 / 14 | 29 / 3 / 18 |
| larger deck 4 x 128 | 30 / 5 / 15 | 31 / 7 / 12 | **61 / 12 / 27** | 35 / 5 / 10 | 26 / 7 / 17 |

The seeds of one cell sit up to 8 of 50 apart (the base deck's 4 x 64: 30 and 22), so a gap of 6 of 100 between cells is inside the no-effect spread; the 4 x 64 gap is read with that beside it.

**What the 4 x 64's wrong replies are** (sorted by hand after the tally, by finding 340's kinds): the larger deck's 46 are 28 garbled runs, 9 another thing, 8 advice that does not fit, 1 a wrong fact said back; the base deck's 36 are 20, 9, 5 and 2. The extra wrongs are sentences that fall apart ("Great, a spot is to a long walk today." for a heavy box carried across town; "Fixing your plan to family plan that into, nice."), not the new words leaking in -- the larger deck's other things include some of its own (the zoo for a museum, a curry for cereal, beans for toast), the base deck's as many of its own (a hoagie for a strudel, a farm for a market).

**Sheet 2, new ground** (`..._blind2.txt`: 50 clean lines of the 1,485, the larger deck's four runs, shuffled, `tally --arms things --sheet2`):

| cell | seed 1337 | seed 2 | both | its sheet 1, for scale |
|---|---|---|---|---|
| larger deck 4 x 64 | 28 / 2 / 20 | 21 / 7 / 22 | **49 / 9 / 42** | 46 / 8 / 46 |
| larger deck 4 x 128 | 30 / 5 / 15 | 36 / 3 / 11 | **66 / 8 / 26** | 61 / 12 / 27 |

Every run got clean: the asks to buy a flashlight, a suit or toothpaste ("Sadly, buying a flashlight is not something I can do from a chat. I am happy to help you compare a few options though."), planning an anniversary, a deadline and a mouse forgotten, an expensive microwave and expensive jelly. Every run got wrong: "These kitchen walls are so wet.", "My trays look old.", "My client is late this morning.", "I plan to eat my bacon tomorrow morning.". At their best, from runs the sheet does not name: "I failed economics." -> "Oh no, I am so sorry you failed economics. The graphs take a while to click."; "My grandpa is cold even inside." -> "If your grandpa is still cold, help him warm up. Oh, and how long has your grandpa been like this?".

**Two slips in the deck itself, found in the read** (user lines the generator wrote): "I really like this trees." (a determiner that does not agree) and "Yay, I fixed my plan earlier." -- both for the base round that waits.

## Predictions, by row

Written in `configs/nano1m_wordfirst_deck634_p100.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| 4 x 128 own-trained loss: larger deck above (odds 75%) | above | 0.245 / 0.244 against 0.104 / 0.120 | as predicted |
| sentences by heart, 4 x 128: fewer for the larger deck in both seeds (70%) | fewer | 1,577 / 1,616 against 1,609 / 1,580; 39% all four | missed: level |
| shared held-back loss, 4 x 128: larger deck below (55%) | below | 0.80 / 0.84 against 1.64 / 1.65 | as predicted |
| the same at 4 x 64 (45%) | below | 0.69 against 1.21 / 1.23 | as predicted |
| sheet 1, 4 x 128: larger deck 5+ cleaner (40%) / within 5 (45%) / 5+ below (15%) | | 61 against 62 | within 5 |
| sheet 1, 4 x 64: within 5 (45%) / 5+ below (35%) | | 46 against 52 | 5+ below |
| size on the larger deck: 4 x 128 5+ cleaner than 4 x 64 (65%) | +5 | +15 (61 against 46); new ground +17 | as predicted |
| thing swaps, 4 x 128: larger deck at or under (50%) | at or under | 92 against 266 | as predicted |
| sheet 2, 4 x 128: within 10 points of its sheet 1 (50%) / 10+ below (40%) | | 66 against 61 | within (above) |
| call | | old ground within 5, new ground within 10 | *carried* |

**What it says.** Three times the words cost the 4 x 128 nothing on the words it already had, and it says the new ones as well as the old: the deck can keep growing at this size, and wave 2 merges on these sections as the contract has it. The 4 x 64 has reached its limit: on the larger deck it cannot fit its own training replies, and what it loses on old ground is sentences that fall apart -- garbling is the model's size again (findings 338, 341). Loss and the read disagree about the larger deck, as they disagreed about size in finding 338: the loss halves, the read is level. A model trained on three times the ways of saying a scene is charged less for any one gold wording.

**What it does not say.** Whether the words or the 2.7 times the steps carry the loss and the swap gains (passes were held, as pre-registered); one build of each deck; my labels -- blind to the run, not to the sheet, and sheet 2 is the larger deck alone; 50 lines a sheet, seeds up to 8 of 50 apart; whether a model one size up would read cleaner on the same deck.

**Next.** Wave 2 merges on top of these sections (the contract's step 6), then the whole deck at the model. Since the 4 x 64 stopped paying here, the pair worth reading the whole deck at is 4 x 128 and one size up, not 4 x 64 -- the owner's pick.

## Reproduce

- `python scripts/gen_wordfirst.py build --sections none --out data/wordfirst/deck226` and `build --sections food,house,people,things,places,play,school --out data/wordfirst/deck634` at be2ed1d4; `vocab --out data/wordfirst/<deck> --tok wordfirst_<deck>`; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_<deck>.py --tokenizer wordfirst_<deck>`.
- `python scripts/gpu.py run --name wordfirst_deck --detach python -u data/run_wordfirst_deck.py` (the eight configs in turn).
- `python scripts/probe_wordfirst_ring.py decode --arms things`, then `new --arms things`; each again with `--greedy --no-write`; fill both label files blind; `tally --arms things` and `tally --arms things --sheet2`.

**Cost:** 2026-12-03, 22:56 to 23:58 by the shell clock (~62 min, estimate ~2 h): the two builds 2 min and 18 min (beside six writers' builds), tokenizers, mixes, configs and the pre-registration ~10 min while the larger one built, eight runs 1,117 s on the 3080, decode 235 s and 60 s on the CPU plus 217 s and 60 s greedy, the new-ground sheet decoded twice (its grouping read every word as a section's on the first pass; fixed before any label), two blind sheets of 600 replies ~20 min, the sort of 82 wrong replies ~3 min, the write-up ~15 min, the fast guard sweep 468 s beside the writers.
