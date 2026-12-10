# The widened deck recites less, but its narrow slots are tables

**Full result:** The widening plan's mid read (PLAN-WORD-FIRST-WIDEN section 7, Mid; owner 2026-12-07, "lets do the mid read"): the deck after batches A and B -- the shared lists, the 50 heaviest base rows and the shared questions widened, 201 slot entries -- against finding 353's runs on the 737 deck, the same two shapes, two seeds, one tokenizer and the same compute, read on 3,907 lines held back by either build and trained in neither. **The pre-registered call is *width moved nothing*.** Blind, the new 8 x 128 reads **66 clean of 100 against the old 71** (inside the line of 10), with more garbled runs (17 against 11). Held-out slot pairs come out **about ten times rarer than trained ones -- pooled seam ratio 0.087-0.112** at both shapes and seeds, control 0.89-0.99 -- the table finding 326 found, not finding 354's composition (0.56). What did move is recitation: **the new 8 x 128 writes 32% of its sentences from its own training text against the old's 51%** (whole replies 14% against 25%), and twice as many of its clean replies hold no training sentence (28 of 100 against 14). **Why the slots are tables: they are narrow.** Split by the narrower slot of each pair, the ratio climbs with width -- 0.06 at seven phrases or fewer (68 of 98 reads), 0.23 at 8-11, 0.44 at the one 25 x 25 entry -- while splitting by how often a pair was seen shows nothing (0.07-0.14 from under 40 sightings to over 160). Finding 354 guessed the variable was sightings a pair; on this deck it is the number of options a slot offers. Four of nine predictions held.
**The decks.** Old: `deckfresh737_p25` (finding 353's build) and its four runs, unchanged. New: `batchB_p25` -- the deck merged at 440fcd96, plus two batch A frames reworded because the spelt tokenizer has no colon ("Here is what I can do: ..." -> "Something I can do is ...", "Here is what I would do: ..." -> "What I would do is ...") and one word ("folks") dropped when that rebuild left it at two uses. Finding 353's flags (`--invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid` inv677's and inv677_s5's held-out words `--provenance`). 43,445 trained, 4,020 held back, 0 failures, 475 s. Counted before any run: the generator's own floor 48.5% (old 63.9% by finding 353's count), G2 20.4%, G3 60.4%, G4 median run 12. The decks differ in more than slots -- wave 3's fixes since 055afafb, batch A's frames and leads, batch B's lists -- so the read is "the M2 deck against finding 353's", as the plan asked.

**The runs** (pre-registration `configs/nano1m_wordfirst_batchBp25_8x128.py`, committed before any run in 581f9d56). Tokenizer `wordfirst_deckfresh737` (spelt) for both; mix `configs/mix_wordfirst_batchBp25.py`, 40,230,624 tokens (old 35,636,641). 4 x 128 and 8 x 128, four heads, block 128, batch 32, lr 3e-3 to 3e-4, warmup 50, **8,700 iterations -- finding 353's compute**, so the new runs saw about 89% of their file; compile on, seeds 1337 and 2. Through the lock (`data/run_wordfirst_mid.py`), 360 s for all four, the card free. Val 0.8255 / 0.8404 (8 x 128) and 0.9030 / 0.8884 (4 x 128), against the old 0.7689 / 0.7658 and 0.8035 / 0.8236 -- higher on a wider text, as expected; none diverged.

## The counts (`probe_wordfirst_ring.py decode --arms mid`, `recite --arms mid`)

Sampled at 0.7, seed 5101, 3,907 shared lines (2,237 held back by the old build, 1,670 by the new; 3,083 thing lines). Printouts: `evals/results/wordfirst_mid__replies.json`, the decode log (below), `wordfirst_mid__blind*`.

| | old 8 x 128 | **new 8 x 128** | old 4 x 128 | new 4 x 128 |
|---|---|---|---|---|
| thing lines kept (1337 / 2) | 82.3% / 82.7% | **81.3% / 78.5%** | 81.6% / 81.4% | 80.2% / 79.4% |
| sentences recited from own training text (`recite`) | 50.4% / 51.3% | **32.9% / 31.8%** | 46.7% / 44.1% | 25.0% / 25.6% |
| whole reply trained | 25.9% / 23.1% | 13.9% / 13.7% | 21.6% / 22.0% | 9.8% / 10.7% |
| the generator's own gold on these lines, recited | 46.7% (against the old text) | 49.0% (against the new) | | |
| reply loss, shared held back | 1.786 / 1.795 | 0.687 / 0.700 | 1.801 / 1.788 | 0.798 / 0.791 |
| ... on the old build's lines | 0.487 / 0.500 | 0.775 / 0.788 | 0.562 / 0.560 | 0.909 / 0.904 |
| ... on the new build's lines | 3.202 / 3.207 | 0.590 / 0.604 | 3.151 / 3.126 | 0.677 / 0.667 |
| invented never-seen said back right, of 120 | | 87 / 100 | | 82 / 93 |

**Recitation fell below the data's own floor.** The old 8 x 128 recites a little more than its generator does on the same lines (51% against 47%); the new one recites well under its generator (32% against 49%). He is writing more sentences of his own. The loss rows show each model reading its own build's lines far better than the other's (finding 340's home ground) -- the old runs' 3.2 on the new lines is the slot text they never saw -- so the pooled loss row decides nothing.

## The blind sheet

50 clean shared lines, 25 from each build's held-back lines, the four 8 x 128 replies of each shuffled, labelled by me with the key unread (wrong replies by kind), then `tally --arms mid`.

| run | clean / awkward / wrong of 50 | garbled | another thing | wrong fact | does not fit | on old lines | on new lines |
|---|---|---|---|---|---|---|---|
| old 8 x 128, 1337 | 40 / 7 / 3 | 2 | 0 | 1 | 0 | 19 / 3 / 3 | 21 / 4 / 0 |
| old 8 x 128, 2 | 31 / 7 / 12 | 9 | 1 | 0 | 2 | 16 / 5 / 4 | 15 / 2 / 8 |
| new 8 x 128, 1337 | 35 / 5 / 10 | 7 | 0 | 1 | 2 | 15 / 2 / 8 | 20 / 3 / 2 |
| new 8 x 128, 2 | 31 / 4 / 15 | 10 | 1 | 2 | 2 | 14 / 3 / 8 | 17 / 1 / 7 |
| **cell of 100** | **old 71 / 14 / 15**, **new 66 / 9 / 25** | 11 / 17 | | | | old 35, new 29 | old 36, new 37 |

The seed spread inside the old cell (40 against 31) is as large as the gap between the decks. Clean and holding no sentence of its run's training text: old 6 + 8 = **14**, new 11 + 17 = **28**. The new runs' garble is the old kind -- a run of words that stops making sense mid-clause ("Nice, the boat will hear you making so much nicer."; "With the bath tub so old, have someone look at it a bigger pot.") -- and it sits more on the old build's lines (16 wrong of 50 against 7), where the gold's frames are the ones the new deck thinned.

## The held-pair meter (`probe_wordfirst_ladder.py slots --build batchB_p25`)

Finding 354's seam ratio for every adjacent slot pair of every entry the build drew, up to 40 held-back lines a pair whose gold held the entry. **One instrument hole, fixed mid-read:** the meter scores every phrase of both slot lists, and some lists hold another placeholder ("of {M}"), which cannot be scored as text; the first run stopped on it. Such a pair is now skipped and counted (205 skip lines over five runs), never filled in -- the fix refuses only pairs the meter could not score. Pooled over pairs read on 5 or more lines (49 pairs) and on 10 or more (28):

| run | pooled ratio, 5+ / 10+ lines | control, 5+ / 10+ |
|---|---|---|
| new 8 x 128, 1337 | **0.098 / 0.112** | 0.942 / 0.985 |
| new 8 x 128, 2 | **0.087 / 0.100** | 0.893 / 0.964 |
| new 4 x 128, 1337 | 0.092 / 0.093 | 0.920 / 0.914 |
| new 4 x 128, 2 | 0.102 / 0.111 | 0.915 / 0.961 |
| old 8 x 128 (never saw a slot) | 0.144 / 0.149 | 0.399 / 0.374 -- unreadable, as expected |

Readable (control 0.67-1.5) and an order of magnitude under 0.5. **Split two ways** (8 x 128, both seeds, pairs on 5+ lines):

| by the narrower slot's phrases | reads | ratio | control | | by median sightings of the entry's combinations | reads | ratio | control |
|---|---|---|---|---|---|---|---|---|
| 7 or fewer | 68 | **0.060** | 0.899 | | under 40 | 32 | 0.095 | 0.861 |
| 8-11 | 28 | **0.234** | 0.953 | | 40-80 | 26 | 0.085 | 0.841 |
| 12-19 | 0 | | | | 80-160 | 18 | 0.138 | 1.061 |
| 20 or more | 2 (react_cannot, 25 x 25) | **0.436** | 1.055 | | over 160 | 22 | 0.069 | 0.987 |

Sightings: a drawn combination of the read entries was trained a median 79 times (mean 145) over the 25 passes -- above the ladder's 56, but entries seen under 40 times read no better than the rest. Width orders the ratio; sightings do not.

## Predictions, by row

| prediction (odds) | predicted | came | |
|---|---|---|---|
| 1. blind clean, new 8 x 128 within 10 of 100 of the old (50%) | within | 66 against 71 | as predicted |
| 2. new 8 x 128 10+ above the old (25%) | +10 | -5 | missed |
| 3. said by heart, new 8 x 128 at least 5 points under (70%) | -5 | 32.4% against 50.8% (decode's count 13% against 24%) | as predicted |
| 4. pooled seam ratio, new 8 x 128, 0.5+ and readable (45%) | 0.5 | 0.087-0.112 | missed |
| 5. thing lines kept within 2 points at each shape (65%) | within | 8 x 128 -2.6, 4 x 128 -1.7 | missed at 8 x 128 |
| 6. reply loss on shared held-back lines higher for the new, 8 x 128 (75%) | higher | 0.69 against 1.79 (the old runs fail on the new lines) | missed |
| 7. garbled on the sheet, new at or under old (50%) | at or under | 17 against 11 | missed |
| 8. clean and not in training, new 10+ above old (60%) | +10 | 28 against 14 | as predicted |
| 9. no run diverges (90%) | none | none | as predicted |
| call | | clean -5, ratio 0.10 | *Width moved nothing* |

Four of nine.

## What it says

1. **Batches A and B did not teach composition.** The slot pairs he never saw get a tenth of a seen pair's chance, at both sizes -- he stores the slot entries as tables, as finding 326's pieces were stored.
2. **Recitation fell anyway, and the room went to garble as much as to sense.** He writes a third fewer training sentences, below what his own data recites; twice as many of his clean replies are new text; but blind he reads no better and garbles more. Wider lists took away what he could recite without giving him a rule to build from.
3. **Width, not rarity, is what the slots lacked.** Most of batch B's slots offer seven phrases or fewer (the briefs sized entries by total combinations -- "two slots of 12-25 phrases each, or three of 6-11" -- and three narrow slots multiply fast); those read 0.06, the 8-11 slots 0.23, the one 25 x 25 entry 0.44 -- the ladder's own 3 -> 10 -> 30 climb (0.005, 0.05, 0.56), on the deck. Rare pairs from narrow lists are still tables. Finding 354's consequence -- size lists so a pair is seen at most ~60 times -- named the wrong knob: the knob is phrases per slot, about 20-30.

**Consequence, as pre-registered:** *Width moved nothing* -- batches C and D are not written as batch B was, and the owner decides between stopping the widening and size. Point 3 adds a third road the pre-registration did not name: rewrite slot entries with 20-30 phrases in every slot (the ladder's width) and read the meter on those alone before any more writing.

## What it does not settle

The width split rests on 98 pair-reads from one deck and only two at 20 or more phrases (one entry), so "20-30" is the ladder's number, not this read's. One sheet reader, 50 lines a cell pair: the old cell's own seed spread (40 against 31) equals the gap. The decks differ in more than slots. The new runs saw 89% of their file at equal compute. Whole-reply excess loss is not read.

## Reproduce

- `python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/batchB_p25` at 581f9d56; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_batchBp25.py --tokenizer wordfirst_deckfresh737`.
- `cmd /c "python scripts/gpu.py run --name wordfirst_mid --detach python -u data/run_wordfirst_mid.py"`.
- `python scripts/probe_wordfirst_ring.py decode --arms mid` (through the lock), label `evals/results/wordfirst_mid__blind_labels.txt` blind, `tally --arms mid`, `recite --arms mid`.
- `python scripts/probe_wordfirst_ladder.py slots --build batchB_p25 --runs` the four new runs and the old 8 x 128 (through the lock); pooled and split from `evals/results/wordfirst_slots__meter.json` and `provenance.jsonl`.

**Cost:** 2026-12-07, from the owner's "lets do the mid read" (~08:05 by the shell clock) to the write-up at ~09:05 (~60 min; the plan's estimate was ~2 h): set and configs ~15 min; the colon rebuild and the "folks" rebuild 475 s each; mix 26 s; four runs 360 s on the 3080; decode 426 s; recite ~4 min (CPU); meter 9 s (stopped on the hole) and 262 s; labelling 200 replies ~10 min; splits and write-up ~15 min.
