# Finishing the word he starts names the thing five points more often

**Full result:** On a stranger's line he often starts the right word, then the letters run off into a word that
does not exist ("sourdough" comes out as "coeddough"). The second finger is a decode rule with no training. Once he
starts spelling a word the way a word of the user's line starts, the runtime lets him write only that word's
letters until it is whole, then lets him go. He picks the word, and the runtime holds the spelling. It runs in two
places, kept as separate switches: in his read's 'what' (space/1-3, the runs that write one), and in his reply
(space/1-3 and the standard shift/1-4). Registered as FINGER_DOC in `scripts/wordfirst_finger.py` (5b2d738e) before
any stranger line was decoded under it.

Everything was decoded on the card with arm-decode's settings and seeds: best of five draws plus greedy at min_p
0.3, sets R + Q, 373 lines that decode. The no-finger baseline was decoded again the same way, into c1/off. It
equals the stored caches entry for entry on every set and run: 20 of 20 files, dose_gpu for space and
evals/results for shift. So the old numbers stand as the baseline (W1 50.7, who 86.1, mood 60.5).

| row | bar | off | finger | holds? |
|---|---|---|---|---|
| F1 'what' right, R + Q | +2.4 or more over off, no seed falls | 50.7 (49.1 / 51.2 / 51.7) | **55.9** (52.3 / 56.8 / 58.4), +5.2 | **yes** |
| F2 near spellings made right | half or more, pooled | 42 near spellings | 24 made right (5 / 8 / 11) | yes |
| F3 right -> wrong on the pick | under 0.5 points | -- | 0 / 0 / 0 | yes |
| F3 who (W2) | within 0.5 | 86.1 | 86.1 (unchanged on every seed) | yes |
| F3 read mood (W3) | within 0.5 | 60.47 | 60.03 (60.1 / 62.7 / 57.3), -0.43 | yes, at the edge |
| F3 held events what / who | within 0.5 | 93.4 / 98.4 | 93.4 / 98.4 (the finger never fires there) | yes |
| F4 reply finger, made-up spelt words (rule a) | no higher, space and shift means | space 4.1, shift 1.95 | space 0.4, shift 0.35 | yes |
| F4 reply finger, W4 | no more than 0.5 under | space 36.0, shift 25.3 | space 41.5, shift 28.3 | yes |

F1's gain matches the count made beforehand on stored picks (+5.1). Even so, the fixed lines are mostly not the
ones counted, because the pick moves.

**Structure, separate from vocabulary** (what finger, per seed):
- Fires per seed: 486 / 503 / 507 candidate reads.
- Picks moved: 31 / 44 / 36.
- The pick's mood or who changed: 1 / 6 / 5 lines. This happens only when the pick moves; within a candidate,
  mood and who were equal on every pair, as asserted.
- Picks whose what changed: 39 / 52 / 50. Only 12 / 13 / 15 of them are the same candidate rewritten; the rest are
  the pick moving to another candidate.

**F5, by where the thing sits** (mean): first word 47.4 -> 51.9; after a determiner 58.0 -> 64.2; elsewhere
31.3 -> 34.3.

**F6, the reply after a what the finger changed** (141 picks across the three seeds):
- Made-up spelt words in the reply: 38 -> 19.
- Giving up: 4 -> 4.
- Replies naming a word of the line: 24 -> 52.
- Whats made wholly of words of the line: 0 -> 101.
- **Two-word whats: 13 -> 40.** When he finishes the forced word he often adds a stray second word: "parcel hotel",
  "bin snow", "exams debt", "loft smiling", "slot dailych". The C0 rule counts a what as right when a part is gold,
  so several of the "fixes" carry junk after the right word. Post & Vilar's warning, that what follows a forced
  word degrades, shows up here at the word level.

**By hand** (25 what-finger picks, 12 of them wrong -> another wrong; 16 reply-finger picks on shift/1-2;
`evals/results/c1/wordfirst_finger__handread.txt`):
- **Most "wrong -> another wrong" are spelling fixes the labels do not reward.** The finger turned a garbled word
  into the real line word, but the labellers wanted a different thing:
  - "My sister got the nursing job" -> 'noveng' became 'nursing' (gold: job).
  - "driving me round the bend" -> 'bepnd' became 'bend' (gold: tap).
  - "fixed the wobbly kitchen table" -> 'wodbly' became 'wobbly'.
  - "premium bond" -> 'premim' became 'premium'.
  - "intramural soccer final" -> 'inspectent' became 'intramural'.

  The scorer is right that these are not the thing. The text is plainly better: the whats that were wholly words of
  the line went from 0 to 101. Vocabulary and the thing are different columns.
- **Clean fixes:**
  - "Lady next door brought over a whole pan of brownies" -> 'broth' became 'brownies', and the reply followed:
    "Where'd you get the brownies from?"
  - "Our granddaughter is coming to stay" -> 'grandpareughter' became 'granddaughter'.
  - "Next door has put a hedge in" -> 'heard' became 'hedge'.
- **The reply sometimes ignores the fixed read.** "premium" in the read, but the reply still says "your premim"
  (the reply finger was off). "intramural" in the read, but the reply still says "the inspecte".
- **Worse:**
  - "fifty dollars in a birthday card": the read is right, 'dollars', but the reply decays: "How long did the few
    spots are you?"
  - A moved pick can bring a wrong mood: "Mice have got into the loft" went from 'bad. me, lofttions' to
    'good. me, loft smiling', and a cheerful reply.
- **The reply finger is mostly clean repair:**
  - "That's a win on the wobgly" -> "wobbly".
  - "is this the shottle you really wanted?" -> "shuttle".
  - "What got you started on the roadworkors?" -> "roadworks".
  - "I don't know the word driping" -> "dripping".
  - "I don't know the word unarmled" -> "unraveled".
- **The reply finger's failure is the same stray-word tail:**
  - "I don't know the word third coffee."
  - "Nice to have the cottage take to plan."
  - "your forty bag".
- **The reply finger can finish a word he knows into an admission.** "You'll have to fill me in on girl." Here
  "girl" is spelt only because of where it sits in the line.

**Call.** F1 and F3 hold. By the registration: "he starts right and the runtime can finish it". Whether the what
finger becomes a decode default is the owner's call. F4 holds, so the reply finger is the one form the shift runs
can carry. Two cautions go with it:
- The mood column sits 0.43 under, at the edge of its bar. The cause is the pick moving, never the finger inside a
  candidate.
- A forced word is often followed by a stray word. Releasing the hold at the end of the word lets him start a
  second one. A rule that ends the what after a forced word (`<|say|>` only) would be the obvious next probe; it
  was not run.

**The orchestrator's review** (the score re-run byte for byte; FINGER_DOC unchanged since 5b2d738e; the hand-read
file read).
- **How much of the gain is a right word with a stray word after it.** Under the strict rule, where his whole what
  must be a gold word (`what-score --space --whole-his` on c1/off and c1/what_piece; probe only -- not on disk), the
  finger reads 48.3 -> 51.9 (+3.6; by seed 46.1 -> 47.7, 49.1 -> 53.6, 49.9 -> 54.4). So about 1.6 of the 5.2 points
  are 'parcel hotel': the right word, then junk. The strict gain still clears the bar of 2.4 and no seed falls.
- **The read is fixed more often than the reply.** With the what finger alone the reply is free, and it often
  repeats its own garble ('premium' in the read, 'your premim' in the reply). Both fingers together give the same
  'what' (55.9) and replies that reuse a word of the line far more on the changed picks (F6, both: 10-22% -> 42-72%).
- **It needs a read that names a thing.** On the standard runs (shift/1-4) only the reply finger can run; the who/what
  read on the standard deck is WHATSTD_DOC's arm, training as this is written.

Nothing is adopted.

Registered: FINGER_DOC in `scripts/wordfirst_finger.py` (5b2d738e). Decodes: `evals/results/c1/{off,what_piece,
reply_piece,both_piece}/`. Scores: `evals/results/c1/wordfirst_finger__score_piece.txt`;
`evals/results/c1/{off,what_piece}/wordfirst_space__score_c0ac.txt` (`what-score --space`). Hand read:
`evals/results/c1/wordfirst_finger__handread.txt`. Ceiling and deck count from before the decode:
`evals/results/c1/wordfirst_finger__ceiling.txt`, `wordfirst_finger__deckcount.txt`.

**Cost:** 2026-12-13, about 50 min and 935 s of card: build, proof and registration 16:23-16:41; phase B 16:42-17:05, one job holding the card (c1-decode) for 935 s over five decodes of 49 run x set cells (about 12-33 s each); the orchestrator's re-run, strict column and filing to 17:12. Estimate given: about 1 h and 20-30 min of card.
