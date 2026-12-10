# Five times the steps: the operator flip arrives late

**Full result:** Finding 387's parts deck, unchanged, trained five times longer (44,815 iterations against the
passes rule's 8,963, the cosine over the whole length, three seeds) reads the operator forms held out whole (H2) at
**78.1%** right side over all picks against 387's 65.3 and the bar of 70 -- each side 75.0 / 81.0, every seed 76.8 or
more. "Is not" and "has not", under a coin in 387 (46.7 / 45.8), read 76.7 / 62.5 (70.4 pooled), and the flips (a
held form whose mood is the opposite of its base's) rise from 58.9 to 73.4. The gain is late: the snapshot at 8,960
reads 56.6, then 64.0, 73.1, 76.1 and 78.1 -- still climbing at the end, with validation loss still falling. On 179
fresh stranger lines (set Q), among replies that take a side, he is right 71.9% against 387's 65.6 and a
word-counter's 66.7, and gives up no more (15.1 against 16.4). The price is recitation: 75.8% of his replies to N + O
are deck lines verbatim against 387's 69.0. All four registered model rows L1-L4 hold; L5 (by heart) does not.
Nothing is adopted: whether word-first decks train longer is the owner's call.

Registered before any long run trained or was scored: `LONG_DOC` in `scripts/probe_wordfirst_voice.py` (commit
0999304f). The deck, tokenizer and shape are 387's (`parts_p25`, `wordfirst_parts`, 8 x 128); the configs are
`configs/nano1m_wordfirst_partsp25long_8x128*.py`. Files: `evals/results/wordfirst_long__score.txt` (387's own
`parts-score`, `--parts-arms long/1,long/2,long/3`), `wordfirst_long__curve.txt` (the registered curve),
`wordfirst_long__curve_cuda.txt` (a second, independent draw).

## Why

Murty, Sharma, Andreas and Manning (ACL 2023, arXiv:2305.18741) find that transformers learn a structural rule long
after in-domain accuracy has saturated -- "structural grokking". 387 stopped at the passes rule, and its operator flip
was learned for "did not" and "almost" and not for "is not" or "has not". The question was whether that was the
deck or the stopping point. This arm changes only the number of steps.

## The registered rows (three-seed means of last.pt; 387 = parts/1-3 at 8,963)

| row | bar | long | 387 | odds given | |
|---|---|---|---|---|---|
| **L1 H2 right side, all picks** | 70, each side 60+ | **78.1** (79.8 / 77.8 / 76.8; glad 75.0, sorry 81.0) | 65.3 | 30% | holds |
| L2 is not + has not, pooled | 60 | 70.4 (is 76.7 of 30, has 62.5 of 24) | 46.3 | 30% | holds |
| L3 late gain, 44,815 minus 8,960 | +5 | +21.5 (56.6 -> 78.1) | -- | 50% | holds |
| L4 H1 signed right / set Q giving up | 85+ / 20 or under | 92.6 / 15.1 | 88.3 / 16.4 | 60% | holds |
| L5 by heart over N + O | within 5 of 387 | 75.8 (77.7 / 80.0 / 69.8) | 69.0 | 40% | does not hold (+6.8) |

387's own rows on the long runs (same file): P1 92.6 PASS (387 FAIL at 88.3); P2 78.1 PASS (387 FAIL); P3 right kind
of 20 47.5 against a bar of 50 (387 35.7), still FAIL; P5 good-news N + O lines answered from the sorry side 25.8
against 387's 19.5 (worse); Q4 PASS. By operator, pooled: still 96.3, cannot / keeps / no one 83.3, did not 81.5, too
81.0, never 77.8 (3 forms), is not 76.7, stopped 70.8, almost 70.4, will not 70.0, has not 62.5. The four cells
(base side x form side): 86.1 / 77.1 / 69.8 / 84.6 -- a sorry base turned glad is still the hardest.

## The curve (`long-curve`; H2 over all picks, three seeds a row)

| iteration | H2 all | flips | is / has not | H1 signed |
|---|---|---|---|---|
| 387 at 8,963 (lr decayed) | 65.3 | 58.9 | 46.3 | 88.3 |
| 8,960 (lr still high) | 56.6 | 50.5 | 38.9 | 83.7 |
| 17,920 | 64.0 | 56.8 | 51.9 | 90.7 |
| 26,880 | 73.1 | 66.1 | 63.0 | 90.7 |
| 35,840 | 76.1 | 70.3 | 68.5 | 92.7 |
| 44,815 | 78.1 | 73.4 | 70.4 | 92.6 |

The snapshot at 8,960 is not 387's endpoint -- its learning rate has not decayed, so it reads lower; the end-against-
end row is the comparison, as registered. Validation loss: 387's last.pt 1.0027, the long run's 0.9386 (seed 1337);
the best checkpoint fell at 42,112-44,800 on every seed, so no seed had begun to overfit.

## The instrument: one draw moves H2 by about two points

The registered rows decode on the CPU with 387's random stream. A second draw (`arm-decode --device cuda`, new: the
same batched best of five on the card, about 6 s a decode against 25 s) re-decoded 387 at **63.3** against its
committed 65.3, sharing a third of the picks; the long runs at 78.5 on that draw, 55.2 -> 78.5 along the curve. The
gain is about six times the draw-to-draw difference and survives both draws; a 2-point change on H2 is inside the
instrument.

## Read by hand

Ten held "is not" / "has not" lines drawn at random, side only, read before writing: the long run right on 7, 387 on
4 ("My roommate is not worried about the trip." -> 387 "Oh, that's no good." / long "Oh, thank goodness."; "I have
not been nervous at all." -> "Oh, that's no good. That stress sounds real." / "Sounds like you're in a good spot.").
Both miss "I am not excited about the tryout." The long run's replies still wander off the thing ("Not being able to
relax is rough." to a lost phone): the gain is in which side, not in what is said.

## What limits it

- **One deck.** Whether longer training helps decks without level parts -- voice2, the working deck -- is untested.
- **By heart +6.8.** Five times the passes recite more; the family's bare reactions were already its weak point (387).
- **Still climbing.** The curve has not flattened at 44,815, so 5x is not the ceiling; nothing here says where it is.
- **Sorry side on good news worse** (P5 25.8 against 19.5): committing more often costs some misreads of good news.
- **H2 is 99 forms**; an operator is 21-30 picks pooled, so single-operator figures move by several points a pick.
- The blind verdict rows (387's Q1-Q3) were not read for either arm.

## What it says

387's deck already held the operator rule; the passes rule stopped training before he found it. Given five times
the steps he composes the flip he could not -- including "is not" and "has not" -- and when he commits to a side on a
stranger's line he is right more often than a word-counter for the first time on this line of work. Stopping by the
passes rule hid it: a deck judged at 8,963 iterations was judged before it had finished teaching. The research map
still names a targeted dose (arm B) for what is left -- "has not" at 62.5, a sorry base turned glad at 69.8 -- and
depth at the same size (arm C); both now start from the long length.

**Cost:** 2026-12-09, go-ahead about 22:20, registered 22:44, scores about 23:15 -- about an hour (estimate given: about an hour): setup and registration ~25 min, 1,463 s of card time for the three runs (through the lock, uncontended), 325 s of CPU decodes in three parallel processes and 117 s for the GPU draw, then scoring, the hand read and the write-up.
