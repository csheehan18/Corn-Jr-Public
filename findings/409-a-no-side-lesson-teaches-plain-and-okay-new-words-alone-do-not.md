# A no-side lesson teaches plain and okay; new words alone do not

**Full result:** One day on the 1M model's mood reading, four results. The deck taught him that everything that
happens is news: outside greeting and unknown-word rows it calls a stated happening plain on about 4% of rows, and
the shrug words strangers use (whatever, oh well, eh, it's fine, no big deal) are in none. A lesson of plain
happenings, lines to the listener and shrugged-off small things, each with a twin that has a real stake, at 10% of
the stream, fixed it. **On 286 open lines plain is read right 55.1% of the time against 19.6 (three runs a side:
50.0 / 60.9 / 54.3), okay 28.1 against 6.2, and the balanced score is 53.4 against 41.4; on the sealed sets the
balanced score is 58.1 against 56.1 and okay 47.5 against 37.5. It costs good news: sealed good-news recall 63.8
against 70.5. Read blind, his replies are no worse on 75 fresh sealed lines (clean 36 / awkward 19 / wrong 20 against
37 / 15 / 23) and better on 25 lines with no side (11 / 10 / 4 against 3 / 11 / 11).** The owner adopted it. A layer
of about 1,000 everyday words at the same share, built first, was learned (its held pairs 96.3 against 49.3) and did
not lift reading through its words: lines it newly covered read 48.0 against 47.8. And the ruler was wrong: set
accuracy on R and Q, which hold only good and bad lines and on Q two bad for each good, rewards saying bad more
often. Mood is steered by the mean of the per-mood recalls from here.

All of it is on the standard 8 x 128 run, 44,815 iterations, tokenizer `wordfirst_parts`, three seeds a side unless
said, every arm registered and committed before it trained. The control for the day is anc25/1-3: the standard deck
with the anchor layer re-read to 25% of the stream, adopted that morning on the owner's word (9a73500f; its runs
e8233e71, 23fb83a6).

## 1. What the misses were (counts, no training)

`scripts/probe_mood_misses.py` on eng/1-4 (5954fa40): 1,280 misses in 3,076 run-rows; a quarter of sided lines read
on the opposite side; 76% of misses on a line with no leaning word; lines with 0 / 1 / 2+ words outside the deck
read right 66.2 / 53.2 / 48.6. That last row made "he lacks everyday words" the first idea.
`scripts/probe_deck_wordgaps.py` (f2b9634d) counted the gap: the deck covers 46.3% of a frequency list's top 5,000
and no generator owns stance adverbs or concessives.

## 2. The everyday-words layer: learned, and not the cause (EVERYDAY_DOC, 530285d6)

`scripts/wfgen/everyday.py`: about 1,000 words in 284,044 blocks, 8,876,515 tokens, 10% of the stream
(`configs/mix_wordfirst_enganc25every10p25.py`), runs every10/1-3. A word counter trained on the deck with the layer
passed its CPU gate (+3.2 pooled, 90e6e557). Read in 86c364a0:

| row | bar | control | every10 | holds? |
|---|---|---|---|---|
| E1 set R mood | +3 | 66.1 | 66.0 | no |
| E2 set Q mood | +3 | 62.1 | 67.1 | yes -- and see section 3 |
| E3 set T mood | +3 | 58.2 | 58.9 | no |
| E4 opposite-side reads | -4 | 29.7 | 27.7 | no |
| E5 plain said to a sided line | no rise | 4.5 | 4.8 | no |
| E6 held pairs / whole held words | 85+ / 75+ | 49.3 / 51.8 | 96.3 / 63.8 | yes / no |
| E7 no harm (kind question, held combinations) | within 5 / 3 | 81.2 / 96.9 | 81.5 / 95.7 | yes |

The counted cause (`scripts/probe_everyday_cause.py`): sealed lines whose out-of-deck words the layer newly covers
read 48.0 against 47.8; lines whose words were all known already read 70.3 against 66.9; he says bad 47.8% of the
time against 41.9. So the words mark the hard lines and do not make them hard, and the layer's effect was a lean
toward bad. The CPU word counter predicted R up and Q down; the models did the reverse. Not adopted.

## 3. The ruler (4a266065)

`scripts/probe_mood_ruler.py` prints, per set, recall by gold mood, their mean (BALANCED), accuracy, and what share
of his answers each mood takes. Re-read on it, E2's +5.0 on Q is +1.9 (65.9 to 67.8): most of it was the lean
toward bad on a set that is two-thirds bad. On the standard, pooled over R, Q, T and T-known: good 70.5, bad 60.2,
okay 37.5, BALANCED 56.1. On the 286 stand-alone lines of the open sets X, X-known, V, V-known
(`scripts/probe_mood_hardlines.py`): good 78.7, bad 61.2, plain 19.6, okay 6.2, BALANCED 41.4.

## 4. Why plain did not carry

A hand sort of the 114 open lines missed by two or more of three runs (93a233a4): gold plain given a side 37, gold
okay 31, an event with no feeling word 22, cannot be read alone 9, a feeling word present 5, the rest 11.
`scripts/probe_plain_carry.py` (59c4b722): outside greeting and unknown-word rows the deck's stream calls a stated
happening plain about 3.8% of the time; plain errand statements are 4.2% of its plain rows; the shrug words are in
0 rows; the open plain lines mention the listener 43.5% of the time against the deck's 1.6. A registered check that
the anchor layer was the cause MISSES (a8277d39): plain recall is 16.8 with no layer, 19.6 at 25%, and 13.0 / 23.9 /
21.7 at 10 / 25 / 50% -- no run of any deck reads those lines above 24.

## 5. The no-side lesson (NOSIDE_DOC, 135840b9; read 0829d31c)

`scripts/wfgen/noside.py`, written by a sub agent barred from the sealed sets and from the open sets that judge it:
231,840 blocks, 8,675,557 tokens, once through at 10% (`configs/mix_wordfirst_enganc25noside10p25.py`). Plain
errands 27.3% of rows, schedule facts 13.2, lines to the listener 14.9, third-party news 11.7, a small bad thing
shrugged off 19.0, mild mixes 13.9; 67,375 of 155,156 groups carry a twin in the same frame with the same thing and
a real stake; a shrug word means okay 72% of the time and bad the rest. Runs noside10/1-3.

| row | bar | control | every10 beside | noside10 (three runs) | holds? |
|---|---|---|---|---|---|
| N1 open plain recall | 45+ | 19.6 | 34.1 | **55.1** (50.0 / 60.9 / 54.3) | **yes** |
| N2 open okay recall | 30+ | 6.2 | 5.2 | 28.1 (40.6 / 12.5 / 31.2) | no, by 1.9 on 32 lines |
| N3 open good / bad recall | 70.7+ / 53.2+ | 78.7 / 61.2 | 70.2 / 61.2 | 71.9 / 58.5 | yes |
| N4 open BALANCED | 50+ | 41.4 | 42.7 | **53.4** (56.5 / 49.0 / 54.6) | **yes** |
| N5 sealed BALANCED; T + T-known okay | 54.1+; 45+ | 56.1; 37.5 | 58.5; 42.5 | 58.1 (62.2 / 54.8 / 57.3); 47.5 | yes |
| N6 plain said to a sealed sided line | 9.5 or under | 4.5 | 4.8 | 7.5 | yes |
| N7 own held lines: plain / okay / good / bad | 90 / 85 / 80 / 80 | 13.3 / 4.5 / 72.5 / 61.1 | -- | 92.9 / 99.4 / 98.3 / 88.2 | yes |
| N8 kind question; held combinations | 76+; 94+ | 81.2; 96.9 | 81.5; 95.7 | 84.2; 95.3 | yes |

every10 has the same stream length with another tenth, so the gain is this lesson and not a diluted deck. **The
cost:** sealed good-news recall 63.8 against 70.5 (set R BALANCED 63.0 against 66.1); gold-good lines go plain 6.6%
(4.0) and okay 3.1 (1.1). Bad read as good falls to 24.5 from 34.2. N2's miss, counted in part: a missed open okay
line is now read bad 42.7% and good 24.0 (control: good 46.9) -- he reads the small bad event and not the shrug.
In a hand read of 12 sided open lines one run now calls plain or okay, six carry a giving-up reply and three a shrug
on real bad news: the twins' rule did not fully hold on strangers' lines.

## 6. The replies, read blind (a2ab5ab6), and where the wrong ones come from (d41ffb27)

`scripts/probe_blind100.py`: 75 fresh sealed lines and 25 open plain / okay lines, noside10/1 against anc25/1, labels
committed before the key was opened. Sealed: clean 36 / awkward 19 / wrong 20 against 37 / 15 / 23; by heart 53 and
53; new and clean 9 and 11. No-side lines: 11 / 10 / 4 against 3 / 11 / 11. That morning's read on other lines
(`scripts/probe_blind75.py`, 14a6efc6) had anc25/1 at 32 / 17 / 26.

`scripts/probe_blind_cause.py` joins those labels to his note: **18 of noside10/1's 20 wrong replies sit on a line
read on the opposite side; a line read right gets clean 33 / awkward 10 / wrong 1 of 44, a line read opposite
0 / 1 / 18 of 19** (anc25/1: 21 of 23; 33 / 10 / 0 of 43). The wrong replies are a reading fault and not a
reply-pool one.

## What this does not show

- The open sets were hand-read before the lesson was described, so they are a development set for it. The sealed
  sets hold no plain line; a fresh read of plain needs set W, unspent.
- Three seeds; okay on 32 open lines and plain on 46; one seed read 4 of 32 okay lines.
- The blind reads are one run a side and one reader.
- The lesson's replies are stock on two classes (41% on lines to the listener, 52% on third-party news), about one
  row in eight reads oddly, and neither adopted layer has a `check_all` guard.
- A lead, not a result: all 19 of noside10/1's opposite reads on the blind lines carry a chain note and none a
  one-word note. `scripts/probe_mood_noteshape.py` (14a6efc6) read the chain gap as selection on the eng runs; it
  has not been re-read on this standard.

## What it changes

- The standard 1M mix is deck 65% + anchor layer 25% + the no-side lesson 10% (70f5772c); noside10/1-3 are the
  control.
- A lesson forms at a tenth of the stream when its lines differ from their twins in the one thing that matters;
  a thousand words in template sentences at the same share do not carry to strangers' sentences.
- Mood arms are read on BALANCED with the answer shares beside it.
- Next is reading events that carry no feeling word, as a reading lesson.

**Cost:** 2026-12-16, one sitting of about nine hours with the owner on his phone. Card through the lock: anc25/1-3 and their reads about 40 min, every10/1-3 and reads about 40 min, noside10/1-3 and reads 2,487.5 s, the open-line decodes and the plain-layer check under 2 min. Off the card: two build agents (everyday layer about 45 min, no-side lesson 61 min), two literature checks, two blind reads of 150 and 200 replies by the orchestrator. Estimates given: everyday layer 3 h (took 1 h 45), no-side arm 1.5 h (took 1 h 50).
