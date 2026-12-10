# A lookup of the training pairs predicts where the chat 5Ms fail

**Full result:** For each of the 100 exam messages, the stand-in learner takes the reply to the most similar
message in a model's own training pairs (TF-IDF over words and word pairs, cosine, top 1). It needs no GPU and
no model. Read blind, the stand-in passes about as often as the 5Ms (35 and 37 of 100, against 39 and 39), and
**the 5M passes far more often on the items where the stand-in passes**: 66% against 25% on finding 219's
chat-only (gap +41), 51% against 32% on finding 284's filtered arm (+20). That meets the pre-registered row R
(at least 20 points on both arms), the second arm exactly on the line, against my guess of R0. Two controls
separate the arms. **On 219's chat-only the signal survives both**: +29 points within kinds of message, and
+40 and +37 within the low and high cosine halves. **On the filtered arm it is half there**: +13 within kinds,
+24 in the high cosine half, and none in the low half (27% against 28%). Where nothing in training is close, the
filtered arm's passes do not follow the lookup's. The cosine of the nearest training message is itself a free
predictor on both arms (the 5M passes 14 of the 50 least similar items, 25 of the 50 most similar). Per item,
the chat-only 5M agrees with its lookup on 72 of 100 (kappa 0.40), the filtered arm on 62 (kappa 0.19). One
reader labelled every reply and had read the 5Ms' replies before, so a shared sense of which messages are
answerable can inflate every gap here. A second reader on the blind file would bound that.

**Cost:** 2026-11-30, 15:38 to ~15:50 by the clock. Retrieval 84 s and 50 s on one CPU core (3.0M and 1.9M
pairs); the blind read of 200 retrieved replies ~5 min; no GPU.

**The question** (owner, 2026-11-30: "Ideally the tool tells us what we will go wrong given the training data",
then "Let's try 2"). Finding 285 showed the 5Ms' failures cannot be seen in the data as counts, because the model
composes them. Does the model fail where the cheapest learner of its data fails? If it does, running that
learner on a test set predicts the failures item by item, before any GPU time.

## Pre-registered (before any retrieval ran)

    R   the 5M passes at least 20 points more often on items its stand-in passes than on items it fails, on
        both arms -> the stand-in predicts failures item by item; it goes to the meter as a test-set read
    R0  under 10 points on both arms -> the 5M does not fail where retrieval fails
    between -> a lead; one more learner tried before anything is built
    Guess: R0 or between ("the 5M composes; a lookup does not").

## Results (blind: both arms' retrieved replies shuffled per item; key opened after all 200 verdicts)

    arm (its own pairs)          stand-in  5M   5M pass rate where the stand-in    gap   within kinds  kappa
                                 passes         passes        fails
    219's chat-only (3.0M)          35     39   66% (23/35)   25% (16/65)          +41       +29         0.40
    filtered arm (1.9M)             37     39   51% (19/37)   32% (20/63)          +20       +13         0.19

    within cosine halves         5M pass rate where the stand-in passes / fails
                                 low half (cosine <= 0.48)        high half
    219's chat-only              7/12 against 7/38                16/23 against 9/27
    filtered arm                 3/11 against 11/39               16/26 against 9/24

    by kind (stand-in / 5M)      good  bad  small  him  advice  feel  plans  opin  short  odd
    219's chat-only               4/6  7/4   5/4   5/2   1/1    6/8   5/8   1/3   1/2   0/1
    filtered arm                  5/4  8/4   5/4   4/2   1/2    6/8   5/6   1/3   2/2   0/4

R holds by its letter. The controls say it holds fully on one arm only.

## Read beside

- **Where the lookup beats the 5M: bad news (7-8 against 4) and questions to him (4-5 against 2).** A training
  reply to "My grandad passed away" is a whole, fitting reply, while the 5M's frame-and-fill drifts. **Where the
  5M beats the lookup: feelings, plans and odd events.** A lookup's reply comes out of someone else's scene
  ("Why?" to "I'm going to paint the fence"), and the 5M's general frames fit better.
- **Many retrieved replies are the same in both files** (the filtered file keeps a subset of the same
  dialogues). Most of the per-arm difference is the 5Ms', not the lookups'.
- **Cosine predicts more here than in finding 284** (14 against 25 of 50 at the median, against 35-37% and 45% at
  the meter's 0.5 line on its letter-triple measure). The two measures and splits differ, so both stand as read.

## What it means

1. **A model this small partly behaves like a lookup of its data**: strongly for 219's chat-only (kappa 0.40, the
   gap surviving every control), weakly for the filtered arm. So the tool can say "these test items will likely
   fail", item by item, from the data alone, with a reader labelling a hundred lookup replies (about 5 minutes)
   instead of a GPU run. **It is a prediction for this size and this family, calibrated on one exam.**
2. **The deployable part needs no reader**: the cosine to the nearest training message, already in the meter as
   coverage, predicts at about 22 points at the median. The stand-in's labelled replies add about 20 more on
   219's arm and little on the filtered one.
3. **Before the meter carries it**: a second reader on `standin_exam2__blind.txt` (shared-judge inflation),
   and one more labelled set (the 148 of `probe_reply.py`, or another size), to show it is not this exam's
   alone.

## Files

`scripts/probe_standin.py` (retrieval, blind file, `--read`); `evals/results/standin_exam2__{blind.txt,
blind_key.json, labels.txt, retrieved.json}`; the 5Ms' labels are finding 284's `reply_chatsc__*`.
