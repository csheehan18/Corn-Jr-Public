# A deck twice as wide lets the larger model pay

**Full result:** The grown book's first read (owner 2026-12-02: "Yes let to train first", before growing the list further). Finding 337: at 4 x 128 the model learns finding 337's 5,844 exchanges almost word for word and reads no better than 4 x 64. Batch 1 of the list growth (commit 1505557, PLAN-WORD-FIRST 3.8) doubled the deck -- 196 words, 10,948 trained exchanges, 13,953 distinct reply sentences against 7,789, ring things practised twice as often. Trained at 4 x 64 and 4 x 128, two seeds each, 100 passes, against 337's ring-on-top cells. **Blind hand read of 50 shared lines, the four cells pooled: grown 4 x 128 37/1/12 clean/awkward/wrong, 337's 4 x 128 21/3/26; grown 4 x 64 27/7/16, 337's 4 x 64 16/7/27.** On the 24 blind lines drawn from 337's own build -- home ground for the older runs -- the grown 4 x 128 still reads 17 clean against 11, while the two 4 x 64 runs tie at 10. Ring things named back at tier A: 82/100 at 4 x 128 and 79/100 at 4 x 64 (337: 34/58, 33/58). The larger model memorises less (own-trained reply loss 0.094 against 0.066). Two counts did *not* move on neutral ground: on lines from 337's build the thing swaps are level (29.5 against 27.5 at 4 x 128), and held-back reply loss still favours 4 x 64 over 4 x 128 on every set. Pre-registered call, by its rows: *less memory, same copy*; the blind read says more than the counts, and it is the read this repository takes as the verdict.
**The runs** (`configs/nano1m_wordfirst_grow1_p100.py` holds the pre-registration). Data `data/wordfirst/grow1/` (the generator at 1505557, default build; 10,948 trained, 1,069 held back; 348,234 tokens a pass; tokenizer `wordfirst_grow1`, 1,786 ids), mix `configs/mix_wordfirst_grow1.py`. 4 x 64 and 4 x 128, seeds 1337 and 2, 100 passes (8,502 iters -- twice 337's steps, since passes are held), lr 3e-3, block 128, batch 32, compile on. 295 s on the 3080 for four (18:18:21-18:23:16). The other four cells are finding 337's `ringtop` runs, on disk.

**What the variable is.** The deck as a whole: 94 more counted words, 40 reply rows widened, three slip classes fixed, and a ring whose quota grows with the words (tier A median 8 uses a build, 337's 4). Which piece carries the gain is not separable here.

## The counts (`scripts/probe_wordfirst_ring.py decode --arms grow`)

Shared lines: 1,115 held-back lines of either build that neither trained on and both tokenizers encode -- so only old words; the new ones are not in 337's tokenizer (629 from the grown build, 486 from 337's). All eight runs at 0.7, seed 5101. Reply loss in nats a reply token. Swaps are 335's pinned `kept_swapped`, a bound.

| cell | seed | own trained | shared held back | thing lines (516): kept | swap |
|---|---|---|---|---|---|
| 337 ringtop 4 x 64 | 1337 / 2 | 0.220 / 0.239 | 1.231 / 1.353 | 295 / 266 | 138 / 162 |
| grown 4 x 64 | 1337 / 2 | 0.279 / 0.260 | **0.853 / 0.803** | 321 / 316 | 105 / 96 |
| 337 ringtop 4 x 128 | 1337 / 2 | 0.062 / 0.069 | 1.558 / 1.551 | 269 / 318 | 149 / 125 |
| grown 4 x 128 | 1337 / 2 | **0.095 / 0.093** | 1.163 / 1.212 | 333 / 340 | 94 / 92 |

**Home ground.** The grown build's held-back lines carry its new wording -- user lines with its draws and phrasings -- which the 337 runs never trained on; a split by where the line came from (a scratch read, probe only -- not on disk):

| cell | lines from 337's build: loss | thing swaps (of 177) | lines from the grown build: loss | thing swaps (of 339) |
|---|---|---|---|---|
| 337 ringtop 4 x 64 | 0.994 / 1.076 | 31 / 53 | 1.441 / 1.599 | 107 / 109 |
| grown 4 x 64 | 0.908 / 0.864 | 35 / 28 | 0.805 / 0.749 | 70 / 68 |
| 337 ringtop 4 x 128 | 1.296 / 1.273 | 31 / 24 | 1.790 / 1.799 | 118 / 101 |
| grown 4 x 128 | 1.234 / 1.272 | 30 / 29 | 1.099 / 1.159 | 64 / 63 |

On the older runs' own ground the grown runs fit unseen replies a little better (4 x 64 0.89 against 1.04) or level (4 x 128 1.25 against 1.28), and swap the thing as often. Most of the third fewer swaps on all shared lines is the grown build's lines, where the older runs read messages phrased in ways they never saw. So the copy of the thing, counted mechanically, has not moved.

**The ring's own copy** (each build's held-back ring lines and ring test: right / other thing / neither; the grown build drew its own, 50/40/26 by tier):

| set | grown 4 x 64 | grown 4 x 128 | 337 ringtop 4 x 64 | 337 ringtop 4 x 128 |
|---|---|---|---|---|
| tier A | 37, 42 of 50 | 43, 39 of 50 | 17, 16 of 29 | 15, 19 of 29 |
| tier B | 29, 34 of 40 | 29, 33 of 40 | 17, 11 of 30 | 15, 18 of 30 |
| tier C | 14, 15 of 26 | 19, 16 of 26 | 4, 4 of 18 | 6, 8 of 18 |
| carry | 14, 20 of 42 | 23, 12 of 42 | 14, 10 of 43 | 15, 13 of 43 |
| never-seen | 0 of 23 | 0 of 23 | 0 of 23 | 0 of 23 |

Practice moves the copy of a ring thing: tier A 79-82% here at a median of 8 uses, 53-59% in 337 at 4; tier C 56-67% against 22-39%. Never-seen things are still never named.

## Read by hand

**The blind read** (`evals/results/wordfirst_grow1__blind.txt`, four replies an item, seed 1337 of each cell, shuffled, labelled with no run beside them and joined only by `tally --arms grow`):

| cell | clean | awkward | wrong | on 337's lines (24) | on the grown build's (26) |
|---|---|---|---|---|---|
| 337 ringtop 4 x 64 | 16 | 7 | 27 | 10 / 3 / 11 | 6 / 4 / 16 |
| grown 4 x 64 | 27 | 7 | 16 | 10 / 5 / 9 | 17 / 2 / 7 |
| 337 ringtop 4 x 128 | 21 | 3 | 26 | 11 / 2 / 11 | 10 / 1 / 15 |
| grown 4 x 128 | **37** | 1 | 12 | **17 / 1 / 6** | 20 / 0 / 6 |

The grown 4 x 128's wrongs are fewer garbled runs: 337's 4 x 128 wrote "Nice, you drove your family car. car. car very new car a new car." and "Sadly, buying a cup my tights is not something I can do from a chat. For the phone, ..."; the grown 4 x 128 gave "Nice, you drove your family car. Also, how old is the family car?" and "Finding your hat is one thing I cannot do myself. But I can help you think about where the hat might be." Lines every run got wrong are outside the scenes built: "Why is my pavlova really cold?", "This sorbet is hot.", "My silver ring is new." (ring things in describing-word scenes), and "I forgot my lunch." (lunch money, school book, the next bus). **Caveat, said plainly:** the widened rows' new sentences ("Good choice.", "That sounds really good.") can be recognised as the grown deck's, so this read is less blind than 337's.

**Loss and the read disagree about size, and the read is the verdict.** Held-back reply loss puts 4 x 64 ahead of 4 x 128 on every set; the blind read puts 4 x 128 ahead on both decks (37 against 27 grown, 21 against 16 for 337's). Loss scores the gold reply's exact wording; a larger model commits to one good wording and is charged for every other. Read as a bound on wording, not on whether the reply is right.

## Predictions, by row

Written in `configs/nano1m_wordfirst_grow1_p100.py` before any run.

| row | predicted | got | |
|---|---|---|---|
| 4 x 128 own-trained loss 0.10+ (odds 60%) | 0.10+ | 0.095 / 0.093 (337: 0.066) | missed, narrowly; rose |
| 4 x 128 shared held-back loss under 337's 1.26 (odds 60%) | under | 1.19 on all; 1.25 vs 1.28 on 337's own lines | as predicted on all; level away |
| 4 x 128 held-back loss at or below 4 x 64's (odds 35%) | at or below | 1.19 vs 0.83 | missed |
| thing swaps under 2/3 of 337's 4 x 128 (odds 30%) | under 91 | 93 vs 137 (68%); away 29.5 vs 27.5 | missed |
| ring tier A at 4 x 128 60%+ (odds 40%) | 60%+ | 82/100 | as predicted |
| blind clean 3+ above 337's 4 x 128 (odds 40%) | +3 | +16 (37 vs 21); away +6 | as predicted |
| call | | *less memory, same copy* by the rows; the blind read is better than any row asked | |

**What it says.** A deck twice as wide makes the 1M usable: it memorises less, writes far fewer garbled runs, and reads cleanest of the four cells -- the first time in this line that the larger model reads better than the smaller one by enough to matter. What it does not do is fix the thing swap on old lines, counted mechanically. Practice per ring thing is the cleanest lever found for the copy of a thing (tier ladder in both findings); width of the deck is the lever for fluency.

**What it does not say.** Which part of the deck carries it (words, rows, ring practice); twice the steps came with twice the deck; one draw a build; my own labels, less blind than before; the swap count's holes from 335.

**Next.** Batch 2 of the list (places, the foods that fell short), then the same two sizes again; the copy question wants its own arm -- practice per thing for counted nouns, as the ring's tiers did for ring things.

## Reproduce

- `python scripts/gen_wordfirst.py build --out data/wordfirst/grow1` at 1505557; `vocab --out data/wordfirst/grow1 --tok wordfirst_grow1`; `python scripts/prepare_mix.py --mix configs/mix_wordfirst_grow1.py --tokenizer wordfirst_grow1`.
- `python scripts/gpu.py run --name wordfirst_grow1 python -u data/run_wordfirst_grow1.py`.
- `python scripts/probe_wordfirst_ring.py decode --arms grow --per-line` (the flag is this finding's own sample; the batched default since finding 340 draws another); fill `evals/results/wordfirst_grow1__blind_labels.txt` blind; `tally --arms grow`.

**Cost:** 2026-12-02, 18:17 to ~18:50 by the shell clock (~33 min, estimate ~45): tokenizer, configs and pre-registration ~2 min, four runs 295 s on the 3080, probe's third set written while they ran, decode 14 min 29 s CPU (eight runs, 1,115 lines each), origin split ~2 min, blind read of 200 replies and write-up ~10 min.
