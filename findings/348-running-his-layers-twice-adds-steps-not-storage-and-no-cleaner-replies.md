# Running his layers twice adds steps, not storage, and no cleaner replies

**Full result:** The loop read (owner 2026-12-04: "Let's try the loop now building off it", after finding 347). Finding 347's fresh deck at 4 x 128 and 8 x 128, each plain and with its four or eight blocks run twice (`corn/wordloop.py`, `n_loops` 2: more steps, 256 more parameters), two seeds each; the plain 8 x 128 is finding 347's pair. **Blind hand read, 75 held-back lines, all eight runs on one sheet, 150 replies a cell: 4 x 128 105 / 10 / 35, 4 x 128 looped 96 / 14 / 40, 8 x 128 95 / 15 / 40, 8 x 128 looped 101 / 14 / 35** -- no difference passes the 10-of-150 line set before the runs (the widest, 4 x 128 over 8 x 128, sits on it, the other way from the one predicted), so the pre-registered call is *the sheet cannot separate them*: no architecture decision. **What looping does not add is storage.** Sentences said by heart over the generator's own floor (finding 343) follow the parameters and not the steps: +6 to +8 points for both 4 x 128 arms, +13 to +14 for both 8 x 128 arms. On the copy finding 347 opened, never-seen things said back right **29 of 76 plain and 21 looped at 4 x 128, 32 and 34 at 8 x 128** -- the small loop 8 down, exactly the line, so the copy call reads *loops cost the copy*, at one size and at the line; greedy it is 7 down, inside it. Blind, the small loop trades right answers for near copies (clean 20 -> 15, near 9 -> 21, garbled 42 -> 34 of 76) and the large one trades near copies for garbled spellings (near 19 -> 6, garbled 27 -> 44). With finding 204 (the 5M's six blocks twice, on web text: nothing measurable), looping has now been read twice at these sizes with nothing to show for its steps. And on this deck the plain 4 x 128 read 10 above the 8 x 128 -- at the line, the other way from finding 344's +11.
**The runs** (`configs/nano1m_wordfirst_fresh677_4x128x2_p100.py` holds the pre-registration, committed before any run in 879fca0d; the looped model's trainer call was fixed and its guard widened first, b04e27d6). `data/wordfirst/fresh677` (finding 347's draw 1: the base and thirteen sections, 677 counted words, plus 2,000 fresh invented lines a pass -- 200,000 distinct words, each seen about once), tokenizer `wordfirst_fresh677` (3,337 ids). Four heads, block 128, batch 32, lr 3e-3 to 3e-4, warmup 50, 32,147 iterations (the file once), compile on -- finding 347's settings. On the 3080 through the lock, uncontended, 2,067 s for the six new runs (`data/run_wordfirst_loop.py`); none diverged.

| cell | steps | parameters | seconds a run | final val (training text) |
|---|---|---|---|---|
| 4 x 128 | 4 | 1,231,104 | 220 / 208 | 0.601 / 0.592 |
| 4 x 128 looped | 8 | 1,231,360 | 314 / 300 | 0.605 / 0.585 |
| 8 x 128 (finding 347) | 8 | 2,018,560 | 334 / 343 | 0.433 / 0.427 |
| 8 x 128 looped | 16 | 2,018,816 | 521 / 505 | 0.425 / 0.412 |

A looped model has no cached decode, so the probe's `generate` re-reads the window each token: a looped run decodes in about 2.5 times the plain one's time.

## The counts (`scripts/probe_wordfirst_ring.py decode`, `never2` and `heart --arms loop`)

At 0.7, seed 5101; 3,688 shared held-back lines (2,871 thing lines). Reply loss in nats a reply token.

| cell | seed | own trained | held back | thing lines kept | tier A / B / C | carry | unused |
|---|---|---|---|---|---|---|---|
| 4 x 128 | 1337 / 2 | 0.256 / 0.242 | 0.823 / 0.831 | 2,225 / 2,187 | 129-130 / 135-136 / 60-61 | 62 / 62 | 18 / 20 |
| 4 x 128 looped | 1337 / 2 | 0.247 / 0.236 | **0.794 / 0.830** | 2,203 / 2,182 | 127-131 / 136-137 / 60-61 | 63 / 64 | 20 / 20 |
| 8 x 128 | 1337 / 2 | 0.173 / 0.166 | 0.913 / 0.917 | 2,195 / 2,197 | 129-132 / 134-137 / 59-60 | 64 / 64 | 17 / 20 |
| 8 x 128 looped | 1337 / 2 | **0.160 / 0.143** | 0.945 / 0.951 | 2,188 / 2,161 | 129-130 / 136-137 / 60-61 | 63 / 63 | 19 / 20 |

Tiers of 132, 139 and 61, carry of 64, unused of 22: every cell at the ceiling finding 347 left them.

**Greedy beside it** (`decode --greedy --no-write`, 1,189 s, finished after the write-up): thing lines kept 2,270 / 2,255 (4 x 128), 2,279 / 2,240 (looped), 2,236 / 2,242 (8 x 128), 2,205 / 2,207 (looped) of 2,871 -- 77-79% in every cell, one to two points over sampling; tiers and carry at or within 3 of the ceiling everywhere, held-out invented 109-115 of 120. Greedy moves no cell apart from another.

**Said by heart** (gold, the generator's own replies to the same lines: 24% of sentences, first 8%, later 49%):

| cell | sentences, seed 1337 / 2 | over gold | first sentence | later | whole replies |
|---|---|---|---|---|---|
| 4 x 128 | 30% / 32% | +6 / +8 | 21-24% | 44-46% | 448 / 551 |
| 4 x 128 looped | 32% / 32% | +8 / +8 | 23-24% | 46-48% | 522 / 570 |
| 8 x 128 | 37% / 37% | +13 | 28-29% | 51% | 679 / 659 |
| 8 x 128 looped | 37% / 38% | +13 / +14 | 29% | 52-54% | 717 / 700 |

**Never-seen and held-out invented** (`never2`: the 38 never-seen lines of finding 347 and `inv677`'s 120 held-out invented things):

| cell | seed | never-seen right | started right, ended as another word | other | greedy, right | invented held out right |
|---|---|---|---|---|---|---|
| 4 x 128 | 1337 / 2 | 17 / 12 | 16 / 23 | 5 / 3 | 19 / 15 | 111 / 111 |
| 4 x 128 looped | 1337 / 2 | 14 / 7 | 21 / 24 | 3 / 7 | 17 / 10 | 113 / 110 |
| 8 x 128 | 1337 / 2 | 14 / 18 | 16 / 13 | 8 / 7 | 15 / 19 | 109 / 117 |
| 8 x 128 looped | 1337 / 2 | 15 / 19 | 19 / 15 | 4 / 4 | 18 / 16 | 112 / 117 |

The 8 x 128's counts are finding 347's to the reply (14 / 18): the same checkpoints, lines, seed and batches draw the same replies.

## Read by hand

**Sheet 1** (`evals/results/wordfirst_loop677__blind.txt`): 75 clean held-back lines, eight replies an item -- both seeds of all four cells -- shuffled, labelled with no run beside them and a wrong reply marked by its kind, joined only afterwards by `tally --arms loop`.

| cell | seed 1337 | seed 2 | both | garbled | another thing | wrong fact | advice that does not fit |
|---|---|---|---|---|---|---|---|
| 4 x 128 | 56 / 2 / 17 | 49 / 8 / 18 | **105 / 10 / 35** | 24 | 4 | 1 | 6 |
| 4 x 128 looped | 50 / 7 / 18 | 46 / 7 / 22 | **96 / 14 / 40** | 27 | 3 | 0 | 10 |
| 8 x 128 | 44 / 11 / 20 | 51 / 4 / 20 | **95 / 15 / 40** | 26 | 6 | 1 | 7 |
| 8 x 128 looped | 49 / 7 / 19 | 52 / 7 / 16 | **101 / 14 / 35** | 24 | 4 | 1 | 6 |

The seeds of one cell sit up to 7 of 75 apart. No difference between cells passes the line of 10: the widest, 4 x 128 over 8 x 128, sits exactly on it, in the direction opposite to the pre-registered *P*. The loop's cost clause (a looped arm 10+ under its plain arm) is not met: the small loop is 9 under.

**Sheet 2** (`..._blind2.txt`, written by `never2` before any reply was printed): the 38 never-seen lines, all eight runs, 304 replies, labelled blind with finding 346's near-copy mark (**n**: the thing copied with one letter wrong, two in a word of 7+, or a near copy beside the right one -- counted with the wrongs). `tally --sheet2` reads the mark from this read on (`KINDS` gains it); it reproduces finding 347's scratch counts of its sheet 2 for all eight of that read's runs, so it misreads nothing finding 347 labelled.

| cell | seed 1337 | seed 2 | clean | near copy | garbled | another thing | advice that does not fit |
|---|---|---|---|---|---|---|---|
| 4 x 128 | 11 / 5 / 19 | 9 / 4 / 23 | 20 | 9 | 42 | 2 | 0 |
| 4 x 128 looped | 11 / 11 / 13 | 4 / 10 / 21 | 15 | **21** | 34 | 4 | 1 |
| 8 x 128 | 13 / 11 / 14 | 15 / 8 / 13 | 28 | 19 | 27 | 0 | 2 |
| 8 x 128 looped | 13 / 2 / 23 | 13 / 4 / 21 | 26 | **6** | **44** | 0 | 0 |

(Cells are clean / near / garbled.) **Two sittings, one draw:** the 8 x 128's never-seen replies here are the very replies finding 347 labelled; this sitting reads seed 1337 13 / 11 / 14 as finding 347 did, and seed 2 15 / 8 / 13 against its 15 / 6 / 15 -- two replies of 38 read near where it read garbled.

**What the loop changes on a word he has never seen.** The small loop gets closer and lands less: "I cooked some kolaches." -> "Yay, the kolawes sound like a good choice." and "... the kgeaches ..." where both plain seeds said kolaches; "I found my suspenders." -> "suspengers ... sugeenders". The large loop spells further and loses the thread: "I cooked some cornbread this morning." -> "The conbreadbre sounds like a good choice. How was the conbreaddand?" and "the con IThe conibread", where both plain 8 x 128 seeds wrote "corbread" -- a near copy -- and so did both small loops. On words with long chunks every cell lands: memorial and headlight read clean in nearly every reply of all four.

## Predictions, by row

Written in `configs/nano1m_wordfirst_fresh677_4x128x2_p100.py` before any run: eleven predictions, three of them two rows each.

| row | predicted | got | |
|---|---|---|---|
| sheet 1: 8 x 128 10+ above 4 x 128 (odds 45%) | 10+ above | 95 against 105 | missed: 10 below |
| sheet 1: 4 x 128 looped 10+ above 4 x 128 (35%) | 10+ above | 96 against 105 | missed |
| sheet 1: 4 x 128 looped within 10 of 8 x 128 (50%) | within | 96 against 95 | as predicted |
| sheet 1: 8 x 128 looped 10+ above 8 x 128 (20%) | 10+ above | 101 against 95 | missed |
| garbled: 4 x 128 looped fewer than 4 x 128 (60%) | fewer | 27 against 24 | missed |
| garbled: 8 x 128 looped fewer than 8 x 128 (50%) | fewer | 24 against 26 | as predicted |
| never-seen right: 4 x 128 8+ below 8 x 128 (45%) | 8+ below | 29 against 32 | missed |
| never-seen right: 4 x 128 looped 8+ above 4 x 128 (35%) | 8+ above | 21 against 29 | missed: 8 below |
| never-seen right: 8 x 128 looped 8+ above 8 x 128 (30%) | 8+ above | 34 against 32 | missed |
| said by heart: 4 x 128 looped within 3 points of 4 x 128 (50%) | within 3 | 32% against 31% | as predicted |
| said by heart: 4 x 128 looped 3+ under 8 x 128 (45%) | 3+ under | 32% against 37% | as predicted |
| own-trained loss: 8 x 128 below 4 x 128 looped at both seeds (70%) | below | 0.173 / 0.166 against 0.247 / 0.236 | as predicted |
| held-back loss: 4 x 128 looped below 4 x 128 at both seeds (60%) | below | 0.794 / 0.830 against 0.823 / 0.831 | as predicted, the second by 0.001 |
| no run diverges (80%) | none | none | as predicted |
| call, sheet 1 | | S: -9; P: -10 | *the sheet cannot separate them* |
| call, the copy | | 4 x 128 -8 (down, at the line), 8 x 128 +2 (level) | *loops cost the copy* |

Seven of fourteen. Every row that asked for a loop to gain missed; every row that asked about storage held.

## What it says

1. **A loop adds steps and not storage.** Running the blocks twice left what the model learns by heart where its parameters put it: both 4 x 128 cells +6 to +8 over the floor, both 8 x 128 cells +13 to +14, whole replies recited by the hundreds alike within a size. That is the published claim about looped models (quoted from memory, not checked) seen from the storing side. The loop did fit the training text a little closer at both sizes (own-trained loss 0.25 -> 0.24, 0.17 -> 0.15), and moved held-back loss in opposite directions (down a little at 4 x 128, up at 8 x 128) -- small next to what size does to either.
2. **The steps bought no cleaner reply at either size.** On the blind sheet every cell is inside the line, and the differences that come nearest run against the loop at 4 x 128 (-9) and for it at 8 x 128 (+6). Finding 344's depth gradient at one budget -- a little cleaner with each extra layer -- is not reproduced by extra *passes* through the same layers at this size; whatever the seven-layer model had there, it was not only steps.
3. **The copy is not a matter of steps either, and the loop moves where it fails.** The mechanical count meets *loops cost the copy* by its letter, at one size and exactly on the line (greedy: inside it). Read by hand, the small loop turns right answers into near copies, and the large one turns near copies into longer, broken spellings. Neither gains a word. Finding 347 put what is left of the copy on the spelling of short-chunk words; this read says more passes do not reach it.
4. **On this deck the size step did not read cleaner either.** The plain 4 x 128 read 105 against the 8 x 128's 95 -- exactly the line, the other direction from finding 344 (+11 for the 8 x 128 on wave 2's deck without copy practice) -- with the lower held-back loss (0.82-0.83 against 0.91-0.92) and less recited. One sheet and two seeds do not call it; the owner's preference for 8 x 128 (finding 344) now has a read that does not support it, and the next size read on the fresh deck should carry the 4 x 128 beside it.

**Consequence, as pre-registered:** no architecture decision from the sheet; the loop does not join the deck. With finding 204, looping at these sizes is read twice with nothing to show, so the loop line closes for word-first unless something new asks for it.

## What it does not settle

One deck, one corpus draw, two seeds a cell, and the sheet's line is 10 of 150 with seeds 7 of 75 apart. One loop count (two), and the loop as built adds a learned vector for each pass but does not re-add the input embedding before the second pass, which much of the looped-transformer work does; lr and warmup were held at the plain model's, and a looped stack may want a gentler start. The 8 x 128's sheet-1 replies were decoded again here and are read on a different 75 lines from finding 347's 50.

**Cost:** 2026-12-04, 17:34 (the owner's go-ahead) to 18:46 by the shell clock (~1 h 12; the pre-registration's ETA was ~2 h 30): the arms, six configs, the probe set and the pre-registration committed at 17:38; six runs 17:38-18:12, 34.5 min on the 3080; never2 63 s; decode 1,176 s on the CPU, 18:14-18:34; sheet 2 (304 replies) labelled 18:14-18:16 while it ran and sheet 1 (600) 18:34-18:36, by the label files' times; the tally's near-copy mark and its check against finding 347 ~2 min; checking every table against the probe's output and the write-up ~20 min. Greedy decode of the shared lines ran on, 18:35-18:55, and was added after the first commit. The looped model's check and fix before it (b04e27d6, 15:00) were ~35 min.
