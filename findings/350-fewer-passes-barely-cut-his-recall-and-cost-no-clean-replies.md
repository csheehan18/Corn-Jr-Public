# Fewer passes barely cut his recall and cost no clean replies

**Full result:** The passes read (owner 2026-12-05, "Yes" after finding 349). Finding 349 found that about four fifths of the openers a 4 x 128 recites over its data's floor are recall of the one exchange that held them, seen 100 times. Here the same deck trains at 100, 50 and 25 passes -- the first 50 and 25 passes of its file, every deck line exactly that many times -- 4 x 128, two seeds each, nothing else changed. **Recall barely follows passes: openers whose wording the deck holds once are 16.4% of his openers at 100 passes, 14.8% at 50 and 12.8% at 25, against the generator's own 4.7% -- an excess of 11.7, 10.1 and 8.1 points, so r = R50 / R100 = 0.87 and R25 / R100 = 0.70.** The pre-registered call is *Recall does not follow passes*: at this size, 25 exposures is already past where his verbatim recall saturates, the range Borec et al. 2024 put it at for a 125M. **Fewer passes cost no clean reply either: blind, 101, 101 and 96 of 150**, inside the 10-of-150 line at both steps. What passes do move is the loss: held-back reply loss falls 0.83 -> 0.74 -> 0.71 as passes fall and own-trained loss rises 0.25 -> 0.29 -> 0.37 -- the 100-pass model spent its last passes memorising -- but the better held-back loss does not show up as a cleaner reply. Said by heart falls only 31.0% -> 29.5% -> 25.9% against the 23.7% floor. 25 passes trains in a quarter of the steps (60 s against 214 s) and reads the same on every column but loss. Four of eight predictions held, and half of a fifth.
**The runs** (pre-registration `configs/nano1m_wordfirst_fresh677p50_4x128.py`, committed before any run in d4e23caa). The 50- and 25-pass files are fresh677's 100-pass `train.txt` cut after 50 and 25 passes (120,318 lines a pass; checked: every one of the 38,106 deck lines exactly 50 and 25 times, 2,000 fresh invented lines a pass); mixes `configs/mix_wordfirst_fresh677p50.py` and `...p25.py`, tokenizer `wordfirst_fresh677`. Every run 4 x 128, four heads, block 128, batch 32, lr 3e-3 to 3e-4, warmup 50, its file once, compile on, seeds 1337 and 2. The 100-pass cell is finding 348's two runs, decoded again. On the 3080 through the lock, uncontended (`data/run_wordfirst_passes.py`).

| passes | tokens | iterations | seconds (1337 / 2) | own-trained reply loss | held-back reply loss | thing lines kept, of 2,871 |
|---|---|---|---|---|---|---|
| 100 (finding 348) | 131,672,566 | 32,147 | 220 / 208 | 0.256 / 0.242 | 0.823 / 0.831 | 2,225 / 2,187 |
| 50 | 65,791,028 | 16,062 | 111 / 112 | 0.301 / 0.281 | 0.730 / 0.746 | 2,272 / 2,280 |
| 25 | 32,871,692 | 8,025 | 60 / 60 | 0.359 / 0.371 | 0.706 / 0.708 | 2,222 / 2,227 |

## The counts (`probe_wordfirst_ring.py decode`, `recite` and `never2 --no-write`, all `--arms passes`)

Sampled at 0.7, seed 5101, the 3,688 shared held-back lines of findings 348 and 349. The printouts are `evals/results/wordfirst_passes677__decode.txt`, `__recite.txt` and `__never2.txt`; the reply dump they were read from stays local (guard 117).

| passes | openers trained once (1337 / 2) | excess over 4.7%, mean | of R100 | openers trained 2-3 times | said by heart (floor 23.7%) | whole reply trained | new 12-word runs | never-seen said back right, of 76 |
|---|---|---|---|---|---|---|---|---|
| 100 | 15.5% / 17.2% | 11.65 | 1 | 3.7% / 4.5% | 29.7% / 32.3% | 12.1% / 14.9% | 74% / 73% | 29 (17 / 12) |
| 50 | 14.2% / 15.4% | 10.10 | **0.87** | 2.7% / 3.7% | 28.4% / 30.6% | 10.2% / 11.8% | 76% / 74% | 28 (14 / 14) |
| 25 | 13.6% / 12.0% | 8.10 | 0.70 | 3.3% / 3.0% | 26.4% / 25.4% | 9.8% / 9.2% | 80% / 78% | 26 (16 / 10) |
| generator, held back against the deck | 4.7% | | | 2.0% | 23.7% | 0% | 82% | |

Follow-ups trained once sit at or under the generator's 14.0% at every pass count (13.0-13.2%, 12.2-14.2%, 10.3-11.5%): they are the pools, held as wholes (finding 349), and passes do not change that.

## Read by hand

The blind sheet (`evals/results/wordfirst_passes677__blind.txt`): finding 348's 75 clean held-back lines, six replies an item -- both seeds of all three cells -- shuffled, labelled with no run beside them and a wrong reply marked by its kind, joined only afterwards by `tally --arms passes`.

| passes | seed 1337 | seed 2 | cell of 150: clean / awkward / wrong | garbled run | another thing | wrong fact said back | advice that does not fit |
|---|---|---|---|---|---|---|---|
| 100 | 53 / 6 / 16 | 48 / 7 / 20 | **101 / 13 / 36** | 23 | 4 | 2 | 7 |
| 50 | 49 / 13 / 13 | 52 / 5 / 18 | **101 / 18 / 31** | 26 | 1 | 1 | 3 |
| 25 | 47 / 11 / 17 | 49 / 7 / 19 | **96 / 18 / 36** | 25 | 2 | 1 | 8 |

C = clean(50) - clean(100) = 0; at 25 passes, -5. The wrongs are the same kinds at every pass count, garbled runs most of them ("Which geography problem are the maps?", "Good to know that must bring a checkup.").

**Two sittings of one sheet.** The 100-pass replies here are the same 150 finding 348 labelled -- the same lines, the same draw. This sitting gave 142 of them the same label, and all four that crossed between clean and not went from clean to awkward here (105 then, 101 now). The six runs of this read were labelled in one sitting; across sittings the sheet drifts by about 4 of 150, in one direction.

## Predictions, by row

Written in `configs/nano1m_wordfirst_fresh677p50_4x128.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| 1. R at 50 passes 7.8 points or under (55%); at 25, 3.9 or under (35%) | 7.8 / 3.9 | 10.1 / 8.1 | missed, both |
| 2. said by heart falls with passes, 25 under 50 under 100, mean of seeds (75%) | falls | 31.0% -> 29.5% -> 25.9% | as predicted |
| 3. clean of 150: 50 within 10 of 100 (60%); 25 10+ below 100 (50%) | within / 10+ below | 101 against 101; 96 against 101 | first half held, second missed |
| 4. held-back reply loss at 50 passes below 0.823 / 0.831 at both seeds (55%) | below | 0.730 / 0.746 | as predicted |
| 5. own-trained reply loss rises as passes fall, at both seeds (90%) | rises | 0.256 -> 0.301 -> 0.359; 0.242 -> 0.281 -> 0.371 | as predicted |
| 6. never-seen said back right at 25 passes 8+ below 100's 29 (40%) | 21 or under | 26 | missed |
| 7. thing lines kept at 25 passes below 2,225 / 2,187 at both seeds (60%) | below both | 2,222 / 2,227 | missed: seed 2 above |
| 8. no run diverges (90%) | none | none | as predicted |
| call, r = R50 / R100 and C = clean(50) - clean(100) | | r = 0.87, C = 0 | *Recall does not follow passes* |

Four of eight, and half of a fifth.

## What it says

1. **At this size his recall is set long before 100 passes.** Halving the exposures removes an eighth of the recall excess; quartering them removes 30%. Every exchange in this deck is seen at least 25 times, and by then he has its opener: the saturation Borec et al. 2024 found at 25 copies, where Kandpal et al. 2022's steep climb with copies runs from one copy to about ten. So the recitation plan's lever 3 as written -- fewer passes over the same lines -- does not lower recall at any pass count tried here. An exchange would have to be seen a handful of times for its wording to stay unlearned, and at the same compute that is a deck many times wider, which is the pools' job (levers 1 and 2), not the schedule's.
2. **Fewer passes cost nothing here, at a quarter of the compute.** At 25 passes the sheet reads within 5 of 100 (the line is 10, and two sittings of one sheet differ by 4), never-seen copy is within 3 of 76, the thing is kept as often, and held-back loss is better. The 100 passes every word-first run on this deck has used went on learning his own lines by heart: the 100-pass runs end at own-trained loss 0.25 against the 25-pass runs' 0.37, and at held-back loss 0.83 against 0.71. Finding 333 found 30 passes read worse than 100 on a smaller deck at 274k parameters; at 4 x 128 on 38,106 lines that does not hold.
3. **Held-back loss and the blind read disagree.** Loss on unseen lines improved by 0.12 between 100 and 25 passes and the sheet did not move. A lower loss there means probability spread more evenly across the pools' wordings; a sampled reply does not show that. At this size a held-back loss difference of this order is not a clean-reply difference -- read the sheet.

**Consequence, as pre-registered:** *Recall does not follow passes* -- many opener wordings per thing (lever 2) carry the recall alone. Beside it, not called: the next deck can train at 25 passes, a quarter of today's compute, for the same sheet, and spend the rest on more lines.

## What it does not settle

One deck, two seeds a cell; seeds sit 5 apart on the sheet (100 passes, 53 against 48 of 75) and 1.6 points apart on once-trained openers (25 passes). The schedule is per step, so the shorter runs also decay over fewer steps (finding 236's caution): passes and schedule length move together here. Nothing went below 25 passes, where a saturation curve would bend, so whether 10 or 5 passes still read clean is not asked. One reader labelled both sittings.

**Cost:** 2026-12-05, from the first command at 17:34 to 17:53 by the shell clock (~19 min; the pre-registration's estimate was ~45 min): the pre-registration committed before any run; four runs 17:35-17:41, 343 s on the 3080; decode of six runs 231 s, `recite` ~20 s and `never2` ~1 min on the CPU; the blind sheet of 450 replies ~3 min; the write-up ~4 min. Guard 117 caught finding 349's 4.6 MiB reply dump in the tree; taking it out and committing the small printouts in its place was ~2 min.
