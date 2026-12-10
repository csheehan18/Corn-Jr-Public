# The generator's own replies read clean, so the gap is his

**Full result:** The gold read (owner 2026-12-06, "Sure", to a blind read of the generator's own held-back replies). Every word-first read since finding 333 labels the model's replies and none since the generator's tightening passes of 2026-12-02 labels the generator's, so the model's ~100 of 150 clean (finding 351) could not say whether he sits far under his data or at it. On finding 351's 75 held-back lines, the generator's own reply read blind among two model replies is 66 clean, 9 awkward and 0 wrong; the two 4 x 128s on the same sheet read 41 and 45 clean with 19 wrong each. The data is not what caps him. The call is *the ceiling is high*: about 21-25 of 75 lines -- a third -- are lost between what he is trained to copy and what he writes, and two thirds of his wrong replies are garbled runs, which the generator never writes.
**The sheet** (pre-registration and instrument `scripts/wordfirst_gold_sheet.py`, committed before the sheet was read in f2e8bcdb). Finding 351's 75 held-back lines (drawn there by `probe_wordfirst_ring.py`'s `clean_lines`: a user line whose word overlap with every trained line is under `P.NEAR` -- novelty, not quality), three replies an item, shuffled per item with seed 5400 + item: the generator's held-back `reply` from `exchanges.jsonl` (held-back lines are never redrawn, so fresh677 and deckfresh677_p25 share it) and the seed-1337 reply of each of finding 351's arms, same wording (`nano1m_wordfirst_fresh677p25_4x128`) and fresh wording (`nano1m_wordfirst_deckfresh677p25_4x128`), from `evals/results/wordfirst_deckfresh677__replies.json`. Labelled `c` / `a` / wrong-by-kind (`g s f m`, the kinds sheets' marks) with the key unread, then joined by `tally`. The bar is finding 351's: a reply a friend could send that fits what the user said.

## The counts

| writer | clean | awkward | wrong | garbled run | another thing | wrong fact said back | does not fit |
|---|---|---|---|---|---|---|---|
| **generator (gold)** | **66** | 9 | **0** | 0 | 0 | 0 | 0 |
| same wording, seed 1337 | 41 | 15 | 19 | 13 | 1 | 0 | 5 |
| fresh wording, seed 1337 | 45 | 11 | 19 | 8 | 1 | 1 | 9 |
| *finding 351's labels of the same two runs* | *47 / 54* | *11 / 4* | *17 / 17* | | | | |

The gold's nine awkward replies are the template showing, never a misread: a bare generic remark that skips what was said ("My bananas are as good as everyone said." -> "Yay, a banana is a great snack on the go."), a time echoed whole ("Ah, you studied geography for hours a few hours ago."), advice a notch off ("The padlock is old." -> "take good care of it"), a question that does not follow ("I fixed my kitchen ceiling in ten minutes today." -> "... So, what is above that room?").

The model's wrong replies, by hand: garbled runs ("Ask their love to share while they are happy."; "ThoseThese pearl rolls are very cheap, nice."); a question carried in from another scene ("I ordered the spaghetti." -> "And what color did you get?"); a vet read as a pet ("have a vet take a look at your pet"); advice from another thing ("I accidentally broke my phone" -> "take the phone off the wall before you touch it"; "I forgot my tape at school." -> "look it over for cracks"); a stated fact asked back ("I fixed my kitchen ceiling in ten minutes" -> "How long did your kitchen ceiling take you?").

## Predictions, by row

Written in `scripts/wordfirst_gold_sheet.py`'s header before the sheet was read.

| row | predicted | got | |
|---|---|---|---|
| 1. gold clean 60+ of 75 (60%) | 60+ | 66 | as predicted |
| 2. gold wrong 8 or fewer (70%) | 8 or fewer | 0 | as predicted |
| 3. gold clean above each model run's by 10+ (75%) | 10+ | +25 / +21 | as predicted |
| 4. each model run's clean within 6 of its finding-351 label (70%) | within 6 | 41 against 47 (-6); 45 against 54 (-9) | missed on the fresh run |
| 5. gold's wrong replies mostly `m`, none `g` (80%) | | no wrong replies at all | none `g` holds; the rest had nothing to count |
| call | | 66 | *The ceiling is high* |

Four of five, the fifth half-empty.

## What it says

1. **The gap is the model's.** At 88% clean and none wrong, the generator's replies are what a clean model would write, and the 4 x 128 writes 55-60% clean on the same lines. Generator work that makes replies *cleaner* cannot close a gap the data is not causing; levers on the model -- size, passes, decoding (finding 341: greedy fixes a fifth of his wrong replies), the fresh wording, whose garbled runs read 8 here against 13, one seed -- are where it is.
2. **What the generator does lack is range, not sense.** Its misses are all of one kind, the template showing. That fits finding 351 (the generator's own floor 61% with fresh wording: it has run out of ways to say things) rather than a correctness problem.
3. **This reader is stricter than finding 351's reading of the same replies,** by 6 and 9 clean. Same reader, a day apart, the earlier labels unseen: a 150-reply blind sheet holds about a +/-5 swing in one reader's bar. The gap between arms read 7 there and 4 here; finding 351's C = +8 was already inside its 10-of-150 line, and this does not change its call.

## What it does not say

Whether the *training* lines are as clean: these are held-back lines only. A non-blind read of 40 training exchanges from fresh677 earlier the same day found about 33 clean, 4 awkward and 3 wrong (a debt read as a forgetting, "I forgot my rent" -> "ask if you can pay it in two parts"; a premise invented, "I am still waiting for my landlord" -> "make a list of everything that needs fixing"; finished news met as a start), so the generator's wrong rate is a few percent, not zero -- a bound, unblinded. Nothing about voice beyond fit: the deck has no contractions (1 reply in 43,794 holds an apostrophe; "let us" 1,002 times), and a reply in that voice was labelled clean here if it fit. One reader, one sample a run, seed 1337 only.

## Reproduce

`python scripts/wordfirst_gold_sheet.py sheet` (refuses to replace a labelled sheet), then `tally`. The sheet, key, labels and tally are `evals/results/wordfirst_gold677__blind*`. CPU only, a second each.

**Cost:** 2026-12-06, from the owner's "Sure" to the write-up ~40 min by the session's clock (estimate ~30): the sheet script and pre-registration ~10, reading and labelling 225 replies ~15, the tally and a check of what the line filter selects ~3, this write-up ~10. No card.
