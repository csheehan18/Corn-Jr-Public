# Two-part replies: he builds new pairs, but they land less

**Full result:** Finding 387's parts deck with one change: every family reply is "reaction, question", drawn from
27,735 pairs over 20 kinds. A quarter of the pairs never train, and each finished reply appears at most once a pass
(its most used reply 46 times in the build against 250). Trained 44,815 iterations, three seeds, against finding
388's long/1-3 at the same length. Results:
- **He composes.** Among his two-slot replies to pheld + Q, **23.1%** are pairs he never trained on (208 of 899;
  20.9 / 25.9 / 22.7 by seed). That is close to the quarter that building freely would give, and well past the bar
  of 10% (K1 holds).
- **He recites much less.** Replies to N + O that are deck lines word for word: **25.1%** against long's 75.8
  (K3 holds, against odds of 35%). Recited on pheld: 69.5 against 92.7 (K4 holds).
- **Reading is kept and slightly better.** H2 82.5 against 78.1 (P3, right kind, 67.7 against 47.5); set Q right
  among signed picks 71.3 against 71.9 (K5 holds).
- **What fails is sense (K2).** Read blind, never-trained-pair replies are on the page and sendable 22 of 40;
  trained-pair replies 31 of 40. That is 22.5 points apart against a bar of 10.

Of the 18 failures, about 10 are the wrong side, which is a reading miss and not a join, and about 5 are a
question that does not fit the event ("how long has it been like that?" after a ruined stew). The registered call
is "he builds, but the joins do not hold up": the next fix is the questions, not the form. Nothing is adopted.

Registered before the deck was built, any row read or any model trained: `SLOTS_DOC` in
`scripts/probe_wordfirst_voice.py` (commit 269c88b5). The build facts were committed before any model row was read
(57463e3a). Deck `partsslots_p25` = parts_p25's recipe plus `WF_PARTS_SLOTS=1`; configs
`configs/nano1m_wordfirst_partsslots_8x128*.py`; tokenizer `wordfirst_parts` unchanged. Result files:
- `evals/results/wordfirst_slots__comp.txt` (K1, K4);
- `wordfirst_slots__score_slots.txt` and `wordfirst_slots__score_long.txt` (387's `parts-score --slots`, one per
  arm).

## Why

Finding 388 left a reader that recites: 75.8% of his replies to N + O are deck lines. The cause was in the generator.
The family's whole-reply cap (`Voice.finish`, ten a pass) resets every pass, so "Well, that's good." stands 250 times
in the build, and storing such a line is cheaper than building it (Varma et al. 2023; Wang et al. 2024, the ratio of
combinations to pieces). Finding 354 found two slots compose at about 30 phrases each and store as a table at 3 or
10. Finding 358 found clause, comma, clause composes best. So the family's replies were rebuilt as two clause slots:
- the reaction slot draws from the kind's own reactions and acknowledgements plus 30 reactions shared by its side
  (`parts_records/shared_reactions.json`, every word whole for him);
- the question slot draws from the kind's questions that hold no comma;
- each kind has 22-68 reactions and 18-24 questions;
- a seeded hash holds a quarter of every kind's pairs out of training, so a held pair in his output is one he built.

## The deck (CPU, before training)

- Every non-family block of the deck is byte-identical to parts_p25's (1,322,365 against 1,322,365, differing 0),
  and the family's 250,000 person lines are identical in order. His replies are the one change.
- Family replies: 65,921 distinct against 64,100. No reply is used 50+ times (against 24.3% of rows in parts_p25);
  12.5% of rows carry a reply used 25+ times, against 27.3%. Held pairs in training: 0.
- The once-a-pass cap binds loosely: up to 5 a pass where a line names no thing and few pieces fit.
- G1 (spelling): 16.2% of slot replies hold a word he spells, against 17.7% for 387's forms. Holds. The first bar
  (1%) was amended before commit, because 387's own forms could not meet it.
- G2 (blind, one fresh reader, 40 + 40 shuffled): could send 29 of 40 against 29 of 40; same page 39 against 38.
  Holds.
- The mix is 1.2% more tokens (two pieces a reply), so in 44,815 iterations the slots deck gets slightly fewer
  passes.
- Guard 57r found sealed owner line o016 to be a person line already in the base deck. That is not this arm's doing;
  it is marked in `situations_owner.jsonl`.

## The registered rows (three-seed means of last.pt; read with `--slots` for both arms)

| row | measure | slots | long | bar | odds | read |
|---|---|---|---|---|---|---|
| K1 | never-trained pairs among two-slot replies, pheld + Q | 23.1% (208 of 899) | -- | 10%+ | 50% | holds |
| K2 | blind on page and sendable: never-trained against trained | 22 / 40 against 31 / 40 | -- | within 10 | 55% | **fails** (-22.5) |
| K3 | by heart over N + O (P4) | 25.1 (25.8 / 29.8 / 19.8) | 75.8 | 5+ under | 35% | holds (-50.7) |
| K4 | recited on pheld | 69.5 | 92.7 | 15+ under | 60% | holds (-23.2) |
| K5 | H2 all picks / set Q right among signed | 82.5 / 71.3 | 78.1 / 71.9 | 74+ / 68+ | 55% | holds |

Beside them, from 387's own scorer:
- P1 (H1 signed): 92.8 against 92.6.
- P3 (H2 right kind): 67.7 against 47.5. The bar of 50 now passes for the first time.
- Q4 (admissions on set Q): 20.1 against 15.1. He gives up a little more.

Long read the same with and without `--slots` (H2 78.1; the committed long curve rewrites byte for byte without it).

## Read by hand

The two-slot replies to strangers read like a friend more often than long's did. They ask a question back where
long's often stopped at a stock remark. A few examples:
- "Kind of anxious about my review on Thursday." -> "That's hard. How long's it been like that?" (long: "That's a
  lot to carry. How ready do you feel for your review?")
- "Landlord still has not come to look at the heater." -> "That's hard, how's the rest of your day?"
- "Grateful I got the weekend off for once." -> "That's the stuff. How long have you had the weekend?"

Two weaknesses show plainly:
- **A few generic questions carry the slot.** "How's the rest of your day?" (47), "how long has it been like that?"
  (45) and "want to tell me about it?" (38) are the most used question halves out of 899. The second fits only an
  ongoing state and lands on one-off events.
- **Never-trained pairs land on harder lines.** Most of K2's never-trained failures are the wrong side: "I keep
  failing the physics exam." -> "Oh that's great news, how are you spending it?" The sheet does not match lines by
  difficulty. A model that is unsure of a line may drift off its trained pairs, so part of the 22.5 points is
  likely where the new pairs occur rather than how they join. That is a hypothesis; nothing here separates the two.

## What limits it

- **K2 is one reader on 40 + 40 rows**, unmatched for line difficulty. A paired read would tell join from reading:
  the same line, with a trained and a never-trained pair forced as candidates.
- **"Cross" pairs** (reaction and question from two different kinds, 33 of 899) count as never-trained. Some are a
  sensible join of two kinds and some are a misread.
- **The family is a sixth of the deck**, yet by heart fell by two thirds over N + O. Part of that is the old family
  lines no longer being there to recite. How much of the fall is building and how much is losing stock lines is not
  separated.
- **Decoding is one CPU draw**, the registered method. Finding 388 measured about 2 points of draw noise on H2.

## What it says

Breaking the reply into two slots, wide enough and not repeated whole, turned a reciting model into one that builds
about as many unseen pairs as free composition would. His reading did not suffer for it: it rose. What he builds is
less often right than what he has seen, mainly because the question slot has a few catch-all questions that do not
fit every event, and because new pairs show up on lines he reads wrongly. The next step the call names is the
questions: kind-fitting question pools, with "how long has it been like that?" kept to ongoing states. A paired
read would say how much of K2 is the join. Whether the two-slot form goes into the deck design is the owner's call.

**Cost:** 2026-12-10, go-ahead 08:06, registered about 08:13, deck built 08:14-08:33, three runs 08:35-08:59, scores and blind reads about 09:05 -- about an hour (estimate given: 2.5-3 h): design and registration ~10 min after the earlier design work, 19 min of CPU build, 1,442 s of card time (through the lock, uncontended), 200 s of CPU decodes in three processes, two blind reads by fresh readers (~15 s each), then scoring and the write-up.
