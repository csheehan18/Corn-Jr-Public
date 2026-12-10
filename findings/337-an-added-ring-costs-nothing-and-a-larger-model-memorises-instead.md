# An added ring costs nothing, and a larger model memorises instead

**Full result:** Finding 336's follow-up (owner 2026-12-02: "Ring on top but also is there a chance the model is too small? Like we need to also increase the model size for this"). 336's ring traded 744 counted-noun slots for its things and made him swap more. Here the same 744 ring exchanges are *added* to the no-ring build's 5,100, and both corpora train at 4 x 64 and 4 x 128, two seeds a cell, 100 passes. **The trade was 336's cost:** at 4 x 64 the ring on top swaps the user's thing about as often as no ring (46.5 against 39.5 of 221 thing lines, inside no-ring's own seed spread of 17), fits unseen replies a little *better* (held-back reply loss 1.01 against 1.07), and reads the same blind (22/9/19 against 22/8/20). Its ring things are named back 31 of 58 at tier A (53%, against 336's 36%). **Size does not help the copy at this data size:** at 4 x 128 tier A is 32 of 58 (55%), carry things 31% at both sizes, and the larger model fits its own lines nearly perfectly (reply loss 0.07 against 0.24) while fitting unseen ones worse (1.26-1.35 against 0.98-1.10) -- it learns the 5,000 exchanges by heart. With the ring on top at 4 x 128, swaps on all shared lines fall a quarter (97.5 against 128.5) and blind clean is 25 against 22: a small gain, short of every pre-registered bar. Pre-registered calls: *the trade*, yes; *width needs size*, no.
**The runs** (`configs/nano250k_wordfirst_ringtop_p100.py` holds the pre-registration). Data: `noring` is finding 336's build (`data/wordfirst/noring/`, 5,100 trained, 164,628 tokens a pass); `ringtop` is `scripts/build_wordfirst_ringtop.py` -- no-ring's 5,100 untouched plus 336's 744 trained ring exchanges, ordered by the generator's `spread` (5,844 trained, 583 held back with 77 ring lines, 190,255 tokens a pass; tokenizer `wordfirst_ringtop`, 1,656 ids). Sizes as finding 334: 4 x 64 (417k parameters with the word table) and 4 x 128 (1.16M / 1.23M). 100 passes: 4,019 iters (noring), 4,645 (ringtop -- the ring is extra text, so more steps). lr 3e-3, block 128, batch 32, compile on; seeds 1337 and 2. The 4 x 64 no-ring cells are 336's runs. Six new runs, 260 s on the 3080 (14:57:45-15:02:04). The trainer's val loss (0.51-0.52 at 4 x 64, 0.13-0.15 at 4 x 128) is read off the second copy of the training text and so measures memory, not generalisation; the held-back reply loss below is the generalisation read.

## The counts (`scripts/probe_wordfirst_ring.py decode --arms top`)

Shared lines: 518 held-back lines of either build that neither trained on and both tokenizers encode (221 thing lines), all eight runs at 0.7, seed 5101. Reply loss is nats a reply token on the 518, beside 300 of each run's own trained exchanges. `kept_swapped` is finding 335's pinned count, a bound.

| cell | seed | own trained | shared held back | thing lines: kept | swap | all 518: kept | swap |
|---|---|---|---|---|---|---|---|
| noring 4 x 64 | 1337 | 0.254 | 1.049 | 142 (64%) | 31 | 280 | 114 |
| | 2 | 0.240 | 1.100 | 137 (62%) | 48 | 287 | 126 |
| ringtop 4 x 64 | 1337 | 0.220 | **0.975** | 140 (63%) | 43 | 305 | 111 |
| | 2 | 0.239 | **1.048** | 130 (59%) | 50 | 263 | 136 |
| noring 4 x 128 | 1337 | 0.082 | 1.332 | 144 (65%) | 41 | 302 | 126 |
| | 2 | 0.072 | 1.346 | 146 (66%) | 44 | 296 | 131 |
| ringtop 4 x 128 | 1337 | 0.062 | 1.276 | 139 (63%) | 38 | 293 | 106 |
| | 2 | 0.069 | 1.253 | 141 (64%) | 35 | 314 | 89 |

The thing-line swap count is noisy at 221 lines: no-ring's two 4 x 64 seeds differ by 17. Finding 336's 317 thing lines came from two builds' held-back lines; these 221 from no-ring's and ringtop's, so the numbers are not comparable across the two findings, only within each.

The ring's own copy (77 held-back ring lines by tier, and `ring_test.jsonl`): right / other thing / neither.

| set | ringtop 4 x 64, 1337 | seed 2 | ringtop 4 x 128, 1337 | seed 2 | (336's ring arm, both seeds) |
|---|---|---|---|---|---|
| tier A (29) | 17 / 8 / 4 | 14 / 11 / 4 | 16 / 11 / 2 | 16 / 7 / 6 | 12, 9 right |
| tier B (30) | 20 / 8 / 2 | 13 / 11 / 6 | 14 / 11 / 5 | 17 / 8 / 5 | 12, 13 |
| tier C (18) | 3 / 13 / 2 | 4 / 11 / 3 | 7 / 9 / 2 | 5 / 10 / 3 | 1, 3 |
| carry (43) | 17 / 13 / 13 | 10 / 18 / 15 | 15 / 18 / 10 | 12 / 18 / 13 | 9, 7 |
| never-seen (23) | 0 / 12 / 11 | 0 / 20 / 3 | 0 / 14 / 9 | 0 / 16 / 7 | 0, 0 |
| unused (87) | 2 / 56 / 29 | 0 / 63 / 24 | 3 / 59 / 25 | 3 / 64 / 20 | 1, 1 |

## Read by hand

**The blind read** (`evals/results/wordfirst_ringtop__blind.txt`; the seed-1337 run of each cell, four replies an item, shuffled, labelled with no run beside them, joined only by `tally --arms top`):

| cell | clean | awkward | wrong |
|---|---|---|---|
| noring 4 x 64 | 22 | 8 | 20 |
| ringtop 4 x 64 | 22 | 9 | 19 |
| noring 4 x 128 | 22 | 7 | 21 |
| ringtop 4 x 128 | 25 | 8 | 17 |

The wrongs are the same three kinds in every cell: a swap ("I cooked chicken." -> "A happy cat is a great choice"; "My hot cake? I ate it." -> "you ate your hot breakfast"), a row for another situation ("I missed my math exam" -> "send a quick message to say sorry so you are not left out", the party row), and garbled runs. Four lines every cell got wrong -- "Please cook a fruit salad for me.", "I drove to the beach.", "My teacher explained this word two days ago." -- are messages a step outside the scenes built (a cook-for-me with a dish of two words, a drive to a place, explain in the past). Wrong *times* are common and read awkward ("On Sunday, more snow is coming." -> "Before Friday...", in all four). I could not tell the larger model's replies from the smaller's by their style.

**The larger model learns the lines by heart.** Its own-trained reply loss is 0.06-0.08 nats a token -- near-perfect recall of 5,000 exchanges -- and its held-back loss is a quarter worse than the small model's. Finding 334 saw the same with no ring (held-back loss on the word 0.702 at 274k, 0.756 at 940k). At 100 passes over a corpus this size, the added capacity goes to memory: a larger model is not short of room to copy, it has room to avoid copying.

## Predictions, by row

Written in `configs/nano250k_wordfirst_ringtop_p100.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| 4 x 64: ringtop swaps within 10 of noring (odds 55%) | within 10 | 46.5 vs 39.5 (+7) | as predicted |
| 4 x 64 ringtop, tier A right | 30-45% | 31/58 (53%) | missed: higher |
| 4 x 128 noring vs 4 x 64 noring swaps | within spread + 10 | 42.5 vs 39.5 | as predicted |
| 4 x 128 ringtop, tier A right (odds 35%) | 60%+ | 32/58 (55%) | missed |
| 4 x 128 ringtop swaps under 2/3 of noring (odds 25%) | under 28 | 36.5 vs 42.5 (86%); all lines 76% | missed |
| never-seen under 10% | under 10% | 0 of 92 | as predicted |
| carry rises with size (odds 50%) | rises | 27/86 both sizes | missed |
| blind: ringtop clean no fewer than noring - 3 | each size | 22 vs 22; 25 vs 22 | as predicted |
| calls | | *the trade*: yes. *Width needs size*: no | |

**The calls.** *The trade*: finding 336's cost was the slots the ring took, not the ring -- added on top it costs nothing on any read and lifts its own copy from 36% to 53% at tier A. *Width needs size*: no; tier A moved two points with four times the width and carry not at all.

**The owner's question: is the model too small?** Not for this data. The 4 x 128 model already holds the training set nearly verbatim; what it lacks is not room but a reason to learn the general move over the particular line. A larger model would pay only with a larger corpus -- more exchanges, not more passes -- which is the next variable this points at, and the one the text world had: finding 330's 1M model trained on a world of ~250M distinct tokens for about 2 passes, where this corpus is 190k tokens read 100 times -- over a thousand times less distinct text. The ring's own ladder says the same in small: tier A and B (4 and 2 uses a build) copy about half the time, tier C (1 use) about a fifth, never-seen never.

**What the generator keeps.** The ring stays; *on top* is how it should be read. The generator still builds it as a trade (`--ring-scale` fills existing slots); making the build add ring exchanges rather than swap them is a generator change the next arm would need, rather than `build_wordfirst_ringtop.py`'s splice of two builds.

**What it does not say.** One corpus draw a cell; my own blind labels; the swap count is a bound with 335's holes; the thing-line count is noisy at 221 lines. 100 passes was not varied: a larger model at fewer passes might memorise less (finding 333 read passes at 274k only).

## Reproduce

- Finding 336's two builds; then `python scripts/build_wordfirst_ringtop.py` (writes `data/wordfirst/ringtop/` and `tokenizers/wordfirst_ringtop.json`) and `python scripts/prepare_mix.py --mix configs/mix_wordfirst_ringtop.py --tokenizer wordfirst_ringtop`.
- `python scripts/gpu.py run --name wordfirst_ringtop python -u data/run_wordfirst_ringtop.py` (six configs in turn).
- `python scripts/probe_wordfirst_ring.py decode --arms top --per-line` (the flag is this finding's own sample; the batched default since finding 340 draws another); fill `evals/results/wordfirst_ringtop__blind_labels.txt` blind; `tally --arms top`.

**Cost:** 2026-12-02, 14:56 to ~15:15 by the shell clock (~19 min, estimate ~25): splice builder, configs and pre-registration ~6 min, six runs 260 s on the 3080, probe generalised to four cells while they ran, decode 6 min 29 s CPU, blind read of 200 replies and write-up ~8 min.
