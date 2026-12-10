# Fresh replies every pass end his recall but expose the pools

**Full result:** The fresh-draw read (owner 2026-12-05, "Yes" after finding 350). Finding 349 found most of what a 4 x 128 recites over its data's floor is recall of the one exchange that held each opener; finding 350 found 25 passes instead of 100 barely cut it. The deck repeats not only each exchange but its one wording, so here passes 1-24 keep every user line, scene and place and draw each deck reply again (`gen_wordfirst.py --deck-fresh 25`; pass 0, the held-back lines, the tests and all 50,000 invented lines are the control's byte for byte), against finding 350's 25-pass runs, two seeds each. **His opener excess goes: the control opens with a training sentence 18.0% of the time against its generator's 7.5% (E = +10.45 points); the fresh arm 37.2% against the generator's 44.9% on the same text (E = -7.65), so e = -0.73** and the pre-registered call is *The repeated wording is the recall*. With no wording tied to a line, he writes training wordings less often than his own generator does. **It cost no clean reply -- blind, 104 against 96 of 150 -- and almost everything else moved his way:** held-back reply loss 0.71 -> 0.53, the user's thing kept 77% -> 82% of the time, never-seen things said back right 26 -> 41 of 76, garbled runs 25 -> 19. **But counted before any run, the generator's own replies to the held-back lines are 61.3% training sentences against the fresh arm's text (23.7% against the deck as built):** twenty-five draws of every line put most of the pools' wordings into training, so the fresh arm says 45% of its sentences by heart where the control says 26%. Fresh draws end the memory; what a reader can spot is then the pools, which only a wider generator lowers. Six of nine predictions held.
**The build.** `gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid` (inv677's and inv677_s5's held-out words) -- fresh677's own flags and seed -- with a redraw in each pass 1-24 for every one of the 38,106 deck lines: the same scene and user line, a reply stream of its own a pass, caps counted from zero, never a held-back reply, 30 tries before keeping pass 0's (`DECK_FRESH`). Twelve parts drew two passes each and a thirteenth build assembled them (`--deck-part`, `--deck-from`; `data/build_deckfresh.py`, 1,375 s for the parts, 1,610 s in all). Guards 1-47 pass; 47 is new and holds the arm to its control (pass 0's user lines in order every pass, no held-back reply, `train.txt` as `deck_passes.jsonl` says). Of 914,544 redrawn lines, 96.7% carry a reply other than pass 0's; a line has a median of 22 distinct replies over its 25 passes. Checked against `fresh677_p25` block by block (1,002,650 each): every user line in place, pass 0 and every invented line identical, 7.1% of deck blocks identical.

**The runs** (pre-registration `configs/nano1m_wordfirst_deckfresh677p25_4x128.py`, committed before any run in 2d876c29). Mix `configs/mix_wordfirst_deckfresh677p25.py`, 33,051,177 tokens (the control's 32,871,692), tokenizer `wordfirst_fresh677`; 4 x 128, four heads, block 128, batch 32, lr 3e-3 to 3e-4, warmup 50, the file once (8,069 iterations; the control's 8,025), compile on, seeds 1337 and 2. On the 3080 through the lock (`data/run_wordfirst_deckfresh.py`), 60 s each, val 0.7975 and 0.7938.

## The counts (`probe_wordfirst_ring.py decode`, `recite`, `never2 --no-write`, all `--arms deckfresh`)

Sampled at 0.7, seed 5101, the 3,688 shared held-back lines of findings 348-350. Each arm is read against its own training text: the control's is pass 0 (every pass is pass 0), the fresh arm's all 25 passes (954,650 replies, 614,759 distinct). Printouts: `evals/results/wordfirst_deckfresh677__decode.txt`, `__recite.txt`, `__never2.txt`.

| | same wording (1337 / 2) | fresh wording (1337 / 2) |
|---|---|---|
| generator's own floor: held-back sentences found in training | 23.7% | **61.3%** |
| generator's openers found in training | 7.5% | 44.9% |
| his openers found in training | 18.6% / 17.3% | 37.2% / 37.3% |
| **opener excess E, mean of seeds** | **+10.45** | **-7.65** |
| said by heart, all sentences | 26.4% / 25.4% | 45.0% / 45.9% |
| said by heart less the floor | +2.7 / +1.7 | -16.3 / -15.4 |
| whole reply found in training (generator 0% in both) | 9.8% / 9.2% | 20.9% / 20.2% |
| new 12-word runs (generator 82% / 53%) | 80% / 78% | 61% / 61% |
| held-back reply loss | 0.706 / 0.708 | **0.532 / 0.528** |
| reply loss on pass 0's trained lines | 0.359 / 0.371 | 0.486 / 0.476 |
| thing lines kept, of 2,871 | 2,222 / 2,227 | 2,360 / 2,365 |
| never-seen things said back right, of 38 | 16 / 10 | **19 / 22** |
| held-out invented things said back right, of 120 | 110 / 97 | 105 / 109 |

**Against one text.** The recite split by build reads every run against both texts (the control's text is the fresh arm's pass 0, so nothing is in it alone). The control, which never saw a redrawn wording, writes one 22.0% of the time (813 and 812 of 3,688 openers) -- the pools, learned without being shown those words. The fresh arm writes them 24.3-24.6%. Against the fresh arm's text, then, the control's openers are training sentences 39-41% of the time and the fresh arm's 37%, both under the generator's 44.9%: measured against everything the pools can say, neither model recites more than its generator. The control's excess was which wording it gave -- the one it saw a line with 25 times.

## Read by hand

The blind sheet (`evals/results/wordfirst_deckfresh677__blind.txt`): finding 348's 75 clean held-back lines, four replies an item -- both seeds of both arms -- shuffled, labelled with no run beside them and a wrong reply marked by its kind, joined afterwards by `tally --arms deckfresh`.

| arm | seed 1337 | seed 2 | cell of 150: clean / awkward / wrong | garbled run | another thing | wrong fact said back | advice that does not fit |
|---|---|---|---|---|---|---|---|
| same wording | 47 / 11 / 17 | 49 / 7 / 19 | **96 / 18 / 36** | 25 | 2 | 1 | 8 |
| fresh wording | 54 / 4 / 17 | 50 / 8 / 17 | **104 / 12 / 34** | 19 | 3 | 1 | 11 |

C = +8, inside the 10-of-150 line. The control's 150 replies are finding 350's (same lines, same draw) and got the same label all 150 times -- but I had labelled them an hour before and knew many on sight, so that says the labels are stable, not that they are right. From the fresh arm: "My shirt is small." -> "Okay, your shirt should fit you, not the other way round."; "Photography is just so fun." -> "Great, photography is a great reason to get outside. So, do you use your phone or a camera?" (where both control runs garble, "Nice, photography is worth more work with someone just as."). Its wrongs are the control's kinds: "Ugh, this belt is really wet." -> "Oof, put a diploma by the door for tonight."; "I rode the first bus home earlier today." -> "You rode the first bus to work, got it."

## Predictions, by row

Written in `configs/nano1m_wordfirst_deckfresh677p25_4x128.py` before any run (the floor counted, and the first call's consequence amended for it, before any run).

| row | predicted | got | |
|---|---|---|---|
| 1. e at most 0.5 (65%) | 0.5 or under | -0.73 | as predicted |
| 2. clean, fresh within 10 of same (65%) | within | 104 against 96 | as predicted |
| 3. held-back reply loss below 0.706 / 0.708 at both seeds (70%) | below | 0.532 / 0.528 | as predicted |
| 4. pass-0 reply loss above 0.359 / 0.371 at both seeds (85%) | above | 0.486 / 0.476 | as predicted |
| 5. said by heart less its floor below same's at both seeds (60%) | below | -16.3 / -15.4 | as predicted |
| 6. never-seen right within 5 of same's 26 (65%) | within 5 | 41 | missed: 15 above |
| 7. whole replies found in training under 9.8% / 9.2% (35%) | under | 20.9% / 20.2% | missed |
| 8. no run diverges (90%) | none | none | as predicted |
| 9. said by heart above 55% at both seeds (80%) | above | 45.0% / 45.9% | missed: under |
| call | | e = -0.73, C = +8 | *The repeated wording is the recall* |

Six of nine.

## What it says

1. **His memory is one wording a line, seen many times.** Take the repetition of the wording away and his opener excess does not shrink, it reverses: he writes training wordings less often than the generator that wrote them. Together with finding 350 (fewer passes over the same wording barely helps) this places the recall precisely: not the exchange, not the thing, but the pairing of a line with the same reply pass after pass.
2. **Fresh draws are better data.** At the same steps and the same lines, the fresh arm reads unseen lines far better (loss 0.71 -> 0.53), keeps the user's thing more, copies never-seen things more (26 -> 41 of 76), and reads no worse by hand. Twenty-two wordings a line instead of one is the generator's variety reaching him, as finding 347's fresh words did for copying.
3. **What a reader spots is now the generator.** A perfect copy of the generator would be spotted 61% of the time against this training text; he is spotted 45%. Recitation measured this way is a property of the pools once memory is gone, and the plan's levers 1 and 2 (follow-ups built from parts, many opener wordings per thing) are what lower it -- each read on the CPU with `floor` on a fresh-drawn build, before any run.

**Consequence, as pre-registered (amended before any run):** *The repeated wording is the recall* -- fresh draws are how a deck should be trained, but only once the pools are wide enough that 25 draws do not hold them. Levers 1 and 2 first, read on the CPU.

## What it does not settle

One generator, one seed of it, two seeds a run; the sheet's seeds sit 4 apart in the fresh arm. The fresh arm trains 0.5% more tokens. The redraw keeps each line's scene, so a line's 22 replies share their situation; a fresh draw of the scene too is not read here. Absolute recitation is read against a training text that grew 16-fold in distinct replies, so said by heart is not comparable across the arms and the excess over each arm's own floor is the measure. The control's labels were read twice by one reader who remembered them.

**Cost:** 2026-12-05, from the owner's "Yes" at ~17:57 to 18:55 by the shell clock (~58 min; the estimate was ~45): the builder option and guard 47 ~15 min; a two-pass check build 13 min; the 25-pass build as twelve parts 27 min of wall clock (CPU), with the pre-registration and the floor count beside it; two runs 120 s on the 3080; decode ~3 min; `recite` 35 s and `never2` ~30 s; the blind sheet of 300 replies ~2 min; the write-up ~6 min. A one-process build would have taken ~45 min for the redraw alone.
