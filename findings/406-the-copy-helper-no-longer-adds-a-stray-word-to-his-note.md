# The copy helper no longer adds a stray word to his note

**Full result:** The second finger (finding 402) finishes a word of the user's line once he starts copying it, and
since 065a810a it is the talk tool's default. On runs whose note names who and what, a review of that default found
three faults in raw output: after finishing the word it forced a second word he never chose ("cottage helped", "bend
paperwork"); a note could end before the reply began, leaving no reply; and in a reply a copy could be glued onto a
contraction ("how'sourdough"). The fix is three small rules in the talk tool's own subclass. **On 373 labelled
stranger messages and the four who / what runs: the 'what' is right 52.1% with the fixed finger against 48.3% with it
off -- the old finger's whole gain -- and notes with two or more words in the 'what' fall from 507 candidates to 259,
below the 362 he writes with no finger at all. All three rows hold.**

Registered as FINGERREAD_DOC in `scripts/probe_wordfirst_fingerread.py` (a15c3055) with the fix, before any decode
under it. Decode-only: no run trained. Sets R + Q, shiftw/1-4, best of five, finger off / old / fixed.

| row | bar | off | old finger | fixed finger | holds? |
|---|---|---|---|---|---|
| R1 'what' right on the pick, four-run mean | fixed not below off by more than 1 | 48.3 | 52.1 | **52.1** (55.5 / 48.8 / 50.7 / 53.6): +3.8 | yes |
| R2 picks whose note never reaches the reply | 0 on every run | 0 | 0 | 0 / 0 / 0 / 0 | yes |
| R2 the same over all six candidates, by run | no more than off | 2 / 0 / 0 / 1 | 3 / 2 / 0 / 2 | 2 / 0 / 0 / 0 | yes |
| R3 empty replies on picks | no higher than off | 0 | 0 | 0 | yes |
| reported: candidates with a 2+ word 'what' (of 8,952) | -- | 362 | 507 | **259** | -- |

**What the fix is** (`TalkFinger` in `scripts/wordfirst_talk.py`; the registered `Finger` in
`scripts/wordfirst_finger.py` is untouched):
- Once the copied word is whole, the old finger forbade every letter piece that would glue onto it and renormalised
  over what was left. His own next token was usually one of those pieces -- the finger's spelling was not the one he
  was on, so he thought the word went on -- and with them gone a word he never chose won. Now the probability he gave
  those pieces goes to the newline that ends the 'what': "he wanted the word to go on" is read as "the what ends
  here". A second word he chooses himself at his own odds is still allowed.
- In the 'what' it does not fire a second time on the word it has just finished.
- A bare letter chunk starts a copied word only after a marker or white space, not after an apostrophe or a comma.

**By hand.** 40 of the 1,492 picks differ between the old and the fixed finger, 32 of them in the note. Of 22 read:
in 18 the stray word is gone and the first word stays ("bend paperwork" to "bend", "swap deadlineled" to "swap",
"tooth looking" to "tooth", "coaster old couch" to "coaster"); in 2 a second word stays because he chose it himself
("post today", "third know"); in 2 only the reply's draw changed. The 'what right' column is the same to the decimal
on every run because the scorer counts the first word, which the fix does not touch: the row says nothing was lost,
and the 2+ word count is where the fix shows. The replies after a corrected note are a different draw, not better
ones: most of these lines are ones where the copied word is not the thing ("rose", "third", "hundred").

**Before registration, on the CPU** (the fixing agent's counts, probe only): 320 decodes -- 11 stray second words
with the old finger, 0 with the fixed; a 360-decode raw sample -- bad notes 6 to 0, empty replies 2 to 0, glued
apostrophes 8 to 0; `--no-finger` output byte-identical before and after.

**Not fixed.** In the reply a forced word can still follow a finished one ("Can't place swap grade"): that is the
behaviour finding 402 scored, and changing it needs a choice of what the end of a word means in a reply.

**Call.** The fixed finger stays the talk tool's default on who / what runs. One of the two things the held who /
what adoption waited on is done; the other (the 'something' / plain cause of finding 403) has a lead in finding 404
and no test yet.

Registered: FINGERREAD_DOC in `scripts/probe_wordfirst_fingerread.py` (a15c3055). Fix: `scripts/wordfirst_talk.py`
(`TalkFinger`, `_finger_generate`). Score: `evals/results/fingerread/fingerread__score.txt`; decodes
`evals/results/fingerread/off|old|fixed/`.

**Cost:** 2026-12-14 08:42 to 09:41, about 45 min of work and 448 s of card: one agent reproduced, traced and fixed the three faults on the CPU in 32 min; the 24 decodes through the lock; scoring, a 22-line hand read and this finding. Estimate given: about 8 min of card.
