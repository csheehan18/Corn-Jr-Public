# The smaller model still carries 737 words; the larger reads cleaner

**Full result:** The whole deck after wave 3 at the model (PLAN-WORD-FIRST-DECK step 6; owner 2026-12-05, "we do this plan fully now and then work on scaling words", and 2026-12-06, "So lets continue"), read against the grow rule written in the plan before any of wave 3 was read. The 737-word deck, drawn fresh every pass as finding 351's fresh arm was, 25 passes, 4 x 128 and 8 x 128, two seeds each. **The rule's call is *4 x 128 carries the deck*:** its third test -- the larger deck carried worse than the smaller -- does not hold. The 4 x 128 keeps the user's thing in 81.2% and 81.8% of 3,162 held-back thing lines (the 677 deck's 82.2-82.4%; the line was 80%), and the wave's 57 new words are kept 2.8 points under old words of the same thinness in the 6-11-scene band and 0.3 under in the 12-or-more band (the line was 5). Even those gaps are the data's: the generator's own replies name a new word 3.9 and 0.5 points less often than an old one in the same bands, and he names them as often as it does (new 78.8% against its 78.2%). **Two things the rule did not settle came with it.** The floor rose before any run: 63.9% of the generator's own held-back sentences are already in training, against the 677 deck's 61.3%, and on the wave's own lines 80.1% -- the writers' rows are narrower than the old ones, so 25 draws put most of their wordings into training. That fails the rule's second test, which takes *grow* off the table, and leaves the wave's rows to widen. And **blind, the 8 x 128 reads 119 of 150 clean against the 4 x 128's 100** -- outside finding 351's line of 10, which the rule's call covers only inside; the difference is garbled runs (11 against 24). It keeps the thing no better (81.9% against 81.5%) and says more by heart (51% of its sentences against 45%). Seven of eight predictions held; the one that missed is the 19-point blind gap.
**The build.** `gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid` (inv677's and inv677_s5's held-out words) `--provenance` -- finding 351's fresh arm's flags -- on the deck merged at 055afafb with one line reworded (places' "write the kids' names on their things", the deck's only apostrophe: only a redraw ever drew it, and the spelt tokenizer, built from pass 0, could not encode it; the first build stopped there). 43,332 trained (41,332 deck lines and 2,000 invented), 3,997 held back, 0 failures; 96.7% of the redrawn lines carry a reply other than pass 0's, a median of 22 distinct replies a line over its 25 passes; 351 s by one command (`--deck-fresh` splits itself since 6258ba3d). Tokenizer `wordfirst_deckfresh737`, spelt, 3,605 ids from pass 0, 1,008 words spelt (2.4% of the text's words).

**The runs** (pre-registration `configs/nano1m_wordfirst_deckfresh737p25_4x128.py`, committed before any run in cb4bf178, with the floor counted and the second test settled in it). Mix `configs/mix_wordfirst_deckfresh737p25.py`, 35,636,641 tokens (the 677 fresh arm's 33,051,177). Four heads, block 128, batch 32, lr 3e-3 to 3e-4, warmup 50, the file once (8,700 iterations), compile on, seeds 1337 and 2. Through the lock (`data/run_wordfirst_wave3.py`), 374 s for all four; the lock marked the card contended (30% before the job), so the times are bounds. Val 0.8035 / 0.8236 (4 x 128) and 0.7689 / 0.7658 (8 x 128); none diverged.

## The counts (`probe_wordfirst_ring.py decode`, `recite`, `bands`, all `--arms wave3`)

Sampled at 0.7, seed 5101, all 3,997 held-back lines (none trained). Printouts: `evals/results/wordfirst_deckfresh737__decode.txt`, `__recite.txt`, `__bands.txt`. Finding 351's fresh arm (the 677 deck, 4 x 128, 3,688 lines) beside it.

| | 677 fresh arm, 4 x 128 | **4 x 128** | **8 x 128** |
|---|---|---|---|
| generator's own floor: held-back sentences found in training | 61.3% | **63.9%** | (same text) |
| generator's openers found in training | 44.9% | 48.8% | |
| his openers found in training | 37.2% / 37.3% | 37.5% / 38.3% | 42.6% / 42.1% |
| opener excess E, mean of seeds | -7.65 | **-10.9** | -6.4 |
| sentences found in training | 45.0% / 45.9% | 45.4% / 45.1% | 51.5% / 51.0% |
| whole reply found in training | 20.9% / 20.2% | 21.5% / 22.2% | 25.7% / 23.5% |
| reply loss, own trained / held back | 0.486 / 0.532, 0.476 / 0.528 | 0.529 / 0.553, 0.526 / 0.555 | 0.458 / 0.480, 0.472 / 0.494 |
| **thing lines kept** | 82.2% / 82.4% | **81.2% / 81.8%** | **80.9% / 82.9%** |
| real swaps (same kind / near) | | 54 / 27, 63 / 27 | 39 / 19, 49 / 26 |
| invented never-seen said back right, of 120 | | 103 / 104 | 107 / 106 |

**The third test, by band** (`bands`). A word is new when finding 351's 677 deck never counted it (60 words, 57 with a held-back thing line); its band is its answered scenes, counted with `scene_kinds` as the wave's pre-check counted them. The rule reads a band holding at least five new words, mean of seeds, at 4 x 128; the all-words gap is printed and decides nothing.

| band | new words / lines | old words / lines | 4 x 128 new / old / gap | 8 x 128 new / old / gap | generator's own replies new / old / gap |
|---|---|---|---|---|---|
| under 6 | 4 / 20 | 31 / 150 | 70.0 / 76.3 / -6.3 (not read) | 70.0 / 77.7 / -7.7 | 85.0 / 75.3 / +9.7 |
| 6-11 | 26 / 130 | 143 / 713 | 75.8 / 78.5 / **-2.8** | 73.8 / 78.8 / -4.9 | 74.6 / 78.5 / -3.9 |
| 12 or more | 27 / 135 | 406 / 2,014 | 83.0 / 83.2 / **-0.3** | 82.2 / 83.9 / -1.7 | 80.7 / 81.3 / -0.5 |
| all | 57 / 285 | 580 / 2,877 | 78.8 / 81.7 / -2.9 | 77.5 / 82.3 / -4.8 | 78.2 / 80.3 / -2.0 |

The instrument is coarse at this size: 130-135 lines a band, and one seed's gap swings across the line on its own (4 x 128 in the 12-or-more band: -4.5 at seed 1337, +3.9 at seed 2; 8 x 128 over all words: -1.3 and -8.2). The mean of seeds is what the rule reads, and both bands read sit inside it with room.

## Read by hand

**The new words he did not keep.** 24 drawn at random from the 4 x 128's unkept new-word thing lines, read before anything else: 14 are sensible replies about the kind, not the word -- "The green snake is beautiful." -> "Some animals are so pretty it is hard to look away."; "The tigers are so tired tonight." -> "Hmm, animals rest a lot more than people think."; "The spider is small." -> "Okay, small ones are so easy to miss." -- which is how the animals section's own pools talk; 8 are garbled ("I watched the ducks." -> "Ooh, animals on a catch with a little soap..."); 2 say something that does not fit. "Not kept" is a mechanical count, and for the wave's kinds it is mostly the generator's kind-level lines, which is why its own replies trail on the same words.

**The blind sheet** (`evals/results/wordfirst_deckfresh737__blind.txt`): 75 clean held-back lines, four replies an item -- both seeds of both sizes -- shuffled, labelled by me with no run beside them and a wrong reply marked by its kind, joined afterwards by `tally --arms wave3`; the key was not opened before the labels were written.

| shape | seed 1337 | seed 2 | cell of 150: clean / awkward / wrong | garbled run | another thing | advice that does not fit |
|---|---|---|---|---|---|---|
| 4 x 128 | 52 / 4 / 19 | 48 / 9 / 18 | **100 / 13 / 37** | 24 | 6 | 7 |
| 8 x 128 | 59 / 9 / 7 | 60 / 6 / 9 | **119 / 15 / 16** | 11 | 3 | 2 |

Most items read the same across all four ("Right, bushes grow slowly for the first few years." to "I did not think these front bushes would be so small.", four times; the will-you-do-it refusals, every time). Where they part, the 4 x 128's reply breaks down mid-sentence and the 8 x 128's holds: "I have to write my message soon." -> "Your best bet is to start with the part you are waiting since the hour before you hand it in." beside "See if you can start with who it is for."; "My room is quiet right now." -> "How long is your room been like this?" beside "Ooh, a quiet room is perfect for reading." The line the wave added reads like the old ones: "I saw the blue whales yesterday." -> "Oh nice, some whales travel thousands of miles every year. Also, did you get a picture?"; "I am proud of my seeds." -> "Yay, you should give your seeds a lot of strong sun. So, what are you hoping to grow?" One item is all wrong: "I have to watch the bear soon." gets two garbled replies and two about another thing ("Great, algebra is a great thing to do.").

## Predictions, by row

Written in `configs/nano1m_wordfirst_deckfresh737p25_4x128.py` before any run, after the floor was counted.

| prediction (odds) | predicted | came | |
|---|---|---|---|
| 1. 4 x 128 keeps 80% or more of thing lines at both seeds (70%) | 80%+ | 81.2% / 81.8% | as predicted |
| 2. at 4 x 128, new within five points of old in every band read (65%) | within | -2.8, -0.3 | as predicted |
| 3. 8 x 128 keeps at least as many as 4 x 128, mean of seeds (60%) | at least | 81.9% against 81.5% | as predicted |
| 4. 4 x 128 held-back reply loss within 0.05 of 0.532 / 0.528 (55%) | within | 0.553 / 0.555 | as predicted |
| 5. blind clean: 8 x 128 within 10 of 4 x 128 (65%) | within | 119 against 100 | **missed: +19** |
| 6. blind clean: 4 x 128 within 10 of the 677 fresh arm's 104 (60%) | within | 100 | as predicted |
| 7. his openers in training under the generator's, 4 x 128 (65%) | under | 37.9% against 48.8% | as predicted |
| 8. no run diverges (90%) | none | none | as predicted |

## What it says

1. **Sixty words more did not crowd the 4 x 128.** It keeps the thing as often as it did at 677 words, and keeps the new words as often as its generator names them. This is finding 342's result again one wave later: by the count the rule was built on, a 4 x 128 has room for this deck.
2. **The wave's cost is in the data, before the model.** Its rows are narrow, so drawing each line 25 times shows him most of their wordings: 80% of the wave's own held-back sentences are training sentences, and the deck's floor rises 2.6 points with it. That is the generator's to lower -- the wave's rows widened, read with `floor --by-list` on the CPU -- and it is why the rule could not call *grow* whatever the model did.
3. **The bigger model is cleaner here, and not because it keeps more.** The 8 x 128 keeps the thing no more often, says more by heart (E -6.4 against -10.9: it writes training openers more often than the 4 x 128 does), and garbles half as often. On the 677 deck the two sizes have already swung both ways by about the line: 8 x 128 106 against 95 at 100 repeated passes (finding 344), 4 x 128 105 against 95 on the fresh-worded deck (finding 348). At 737 the 8 x 128 leads by 19, the widest gap of the three. One reading is that the 4 x 128 has started to run short of room in a way the keep count does not see -- the thing is still right, the sentence around it breaks; the other is a sheet's draw on top of a gap that has moved ten either way before.

## What it does not settle

The rule called this on the keep count, and the keep count does not move; the blind sheet does. Whether the 19-point gap is the deck's size or a sheet's draw needs a second sheet or the same sizes on the 677 deck drawn fresh -- finding 351 read only the 4 x 128 there, so there is no 8 x 128 at 25 fresh passes to set beside this one, and the two earlier size reads disagree in direction (findings 344 and 348). One generator, one seed of it; one reader, who labelled every reply and wrote the deck's wave read the same day. The new-against-old split stands on 130 and 135 lines a band. The 677 numbers beside these come from an older generator (the lazy twin search re-baselined every build at 883b2e04) and other held-back lines.

## Reproduce

- `python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/deckfresh737_p25` at cb4bf178; `vocab-spelt --tok wordfirst_deckfresh737 --out data/wordfirst/deckfresh737_p25`; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_deckfresh737p25.py --tokenizer wordfirst_deckfresh737`.
- `python scripts/probe_wordfirst_ring.py floor --arms wave3 --by-list --build deckfresh737_p25` (the floor).
- `cmd /c "python scripts/gpu.py run --name wave3-read --detach python -u data/run_wordfirst_wave3.py"` (the four configs in turn).
- `python scripts/probe_wordfirst_ring.py decode --arms wave3` through the lock; then `recite --arms wave3`, `bands --arms wave3`; fill the label file blind; `tally --arms wave3`.

**Cost:** 2026-12-06, from the merge commit at ~14:53 to the commit at ~15:41 by the shell clock (~48 min; the estimate was ~45): the build 6 min twice (the apostrophe) and a third start stopped to add `--provenance`, the tokenizer, mix and floor ~4 min, the pre-registration and `bands` ~12 min beside them, four runs 374 s on a contended card, decode 206 s, `recite` and `bands` ~2 min, the blind sheet of 300 replies ~12 min, the write-up ~10 min.
