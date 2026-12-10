# A model four times larger copies the user's thing no better

**Full result:** The word-first size step (owner 2026-12-02: "Yes" to "Should I run the size step?"). Finding 333 left the copy of the user's thing as the commonest miss at ~274k and 100 passes; the same data and length at ~560k (4 x 96) and ~940k (4 x 128) do not fix it. Another book word put in place of the user's: 49, 46, 41 of 506 held-back replies; the user's word kept 89%, 88%, 91%; held-back loss on the word he says back 0.702, 0.804, 0.756 (no better with size). Blind hand read of the same 50 lines, the three sizes pooled and shuffled: 26/5/19, 29/7/14, 27/10/13 clean/awkward/wrong -- larger models turn some wrong replies awkward but add no clean ones beyond noise. The pre-registered call is *not size*: the copy failure is not capacity at this scale, and the next read is the decode (greedy against sampling at 0.7) before any generator change. The 250k's replies, read blind a second time under a new shuffle, got the same 26/5/19 as in finding 333.
**The runs** (`configs/nano1m_wordfirst_v2_p100.py` holds the pre-registration; `nano500k_wordfirst_v2_p100.py` differs only in width). Data `configs/mix_wordfirst_v2.py` (generator at 8b17117), 100 passes (4,509 iters), seed 1337, the settings of findings 332-333; the 250k row is finding 333's `nano250k_wordfirst_v2_p100`, on disk. Run times 68 and 65 s on the 3080.

## The gap in two columns (`scripts/probe_wordfirst_pilot.py gap --set size`)

Mean loss a token, nats; clean = 340 held-back exchanges sharing under 80% of their user line's words with any trained line.

| size | reply: trained | clean | the word: trained | clean | the rest: trained | clean |
|---|---|---|---|---|---|---|
| ~274k | 0.164 | 0.785 | 0.116 | 0.702 | 0.166 | 0.789 |
| ~560k | 0.074 | 0.910 | 0.060 | 0.804 | 0.074 | 0.916 |
| ~940k | 0.047 | 0.933 | 0.048 | 0.756 | 0.047 | 0.941 |

## Decoded (`decode --set size`, 1 sample at 0.7, 506 held-back lines)

| size | user's word kept | another book word in its place | ran on past `<|end|>` | his later sentences carrying a user word | physical offers |
|---|---|---|---|---|---|
| ~274k | 451 (89%) | 49 | 1 | 38% | 0 |
| ~560k | 446 (88%) | 46 | 3 | 46% | 0 |
| ~940k | 458 (91%) | 41 | 4 | 42% | 0 |

Physical offers by the corrected pattern: the first count flagged 2 and 1 replies here (and 2 in finding 333's 300-pass run), every one "I can walk you through a simple recipe" -- help in words. The pattern now excludes "walk you through" (`PHYSICAL` in the probe); recounted, 0 in all six runs of findings 333-334 but for one garbled 300-pass line ("I can get a good night of sleep").

## The blind hand read (`tally --set size`)

The same 50 clean held-back lines as finding 333 (same seed), the three sizes' replies pooled and shuffled (`evals/results/wordfirst_size__blind.txt`), labelled with no run beside them, joined to the key only by `tally`.

| size | clean | awkward | wrong |
|---|---|---|---|
| ~274k | 26 | 5 | 19 |
| ~560k | 29 | 7 | 14 |
| ~940k | 27 | 10 | 13 |

The 250k replies are byte for byte finding 333's (same seed, CPU decode); relabelled blind among new neighbours they scored 26/5/19 again, the same totals -- a check on the labels' steadiness, not on the model. Wrong at 1M, by kind: the user's thing swapped (the lake -> the zoo, rice -> boxes, drive in the snow -> drive to the beach, a science exam -> a history exam) and garbled runs ("Fixing your expensive car is a hard, and I am."); the same kinds as at 250k, fewer of them.

## Fill the blank (`blank --set size`)

Held-back top-1 at 274k / 560k / 940k: nouns 44% / 45% / 45% (chance 2%), adjectives 27% / 37% / 29% (6%), verbs 73% / 73% / 68% (4%). Flat with size.

## Predictions, by row

Written in `configs/nano1m_wordfirst_v2_p100.py` before either run.

| row | predicted | got | |
|---|---|---|---|
| swaps at 1M | under 35 (250k: 49) | 41 | missed |
| word kept rises with size | rises | 89%, 88%, 91% | missed: flat |
| word column at 1M | 0.1+ under 0.702 | 0.756 | missed: higher |
| rest column rises with size | rises | 0.789, 0.916, 0.941 | held |
| blind: 1M beats 250k | by 4+ clean | by 1 | missed |
| blind: 500k between or level with one | between | 29, above both | missed (within noise) |
| call | -- | *not size*: 1M within 2 clean of 250k and swaps 41+ | as registered |

**The call: not size.** Four times the parameters leave the copy where it was: swaps 49 -> 41, word kept flat, the word column no better, clean replies level within the read's noise. What size does buy is fewer wrong replies (19 -> 13), most of them becoming awkward rather than clean -- smoother wrong answers, not right ones. So the capacity to hold a copy is not what fails at this scale; what remains is the data or the decode. The registered next step is the decode: sampling at 0.7 lets a single unlikely token (one wrong noun) through, and a copied noun is exactly one token, so greedy decoding of the same checkpoints can say whether the swaps are the sampler or the weights.

**Where this sits.** Finding 333 ("the copy is the bottleneck") narrowed: not a capacity bottleneck between 274k and 940k. The text worlds' copy findings (330; the one-copy-pointer question) were at 1M and copying held there when it was the only route; here a swapped neighbour scores well under a loss that rewards "a thing of the right kind", and the blank (nouns 44-45% top-1 at every size, sensible rivals first) says he has the kind and not always the item.

**What it does not say.** One seed a size, my own blind labels, generator-made items only; nothing here is the stranger set.

## Reproduce

- Data as finding 333 (`configs/mix_wordfirst_v2.py`).
- `python scripts/gpu.py run --name wordfirst_size --detach python -u data/run_wordfirst_size.py`.
- `python scripts/probe_wordfirst_pilot.py gap --set size`, `blank --set size`, `decode --set size`; fill `evals/results/wordfirst_size__blind_labels.txt` blind; `tally --set size`.

**Cost:** 2026-12-02, 11:03 to 11:11 by the shell clock (~8 min, estimate ~20): two configs ~2 min, two runs 133 s on the 3080 (11:04-11:06), reads ~2 min CPU, blind read of 150 replies and write-up ~4 min.
