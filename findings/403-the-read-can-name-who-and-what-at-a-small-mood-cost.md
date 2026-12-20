# The read can name who and what, at a small mood cost

**Full result:** The standard deck has him read only the mood of a line (`bad, but, good`) before he replies. An
older research arm made the read also say who the line is about and what (`bad, but, good. me, coupon`), but it was
never adopted and it predates the layer that teaches turns. The two-turn work needs a read that names a thing, so
this arm puts that read on today's standard deck and asks two things: does naming the thing still work there, and
is anything lost. Four runs (two draws, two seeds each) against the four standard runs. **Naming the thing works
about as well as on the older runs (48.3 against 50.7, bar 47.7), nothing is lost on turned lines, held
combinations or replies read blind, and mood on one of the two stranger sets is 4.7 points lower (bar 3).**

Registered as WHATSTD_DOC in `scripts/probe_wordfirst_voice.py` (d52cb887) before any run trained. One variable:
with every `. who, what` removed, each new deck equals the standard deck byte for byte. The longer read is 14.6% more
training text, so these runs get 2.86 passes over the deck where the control gets 3.28.

| row | bar | control | this arm (four runs) | holds? |
|---|---|---|---|---|
| X1 'what' right, sets R + Q (373 lines) | 47.7+ (space/1-3 read 50.7) | shift/1-4 write no what | **48.3** (51.2 / 46.9 / 45.3 / 49.9); without the lowest run 49.3 | yes, narrowly |
| X1 who right | 83.1+ (space/1-3 read 86.1) | -- | 84.7 (84.8 / 84.8 / 84.5 / 84.5) | yes |
| X2 set T, read whole right | within 3 of 52.2 | 52.2 | 53.5 (53.1 / 58.9 / 46.4 / 55.5) | yes |
| X2 held combinations, whole right | 93+ | 97.5 | 97.3 (96.8 / 98.0 / 96.8 / 97.5) | yes |
| X2 set R read mood | within 3 of 59.6 | 59.6 | 60.9 (60.7 / 59.7 / 59.7 / 63.4) | yes |
| X2 set Q read mood | within 3 of 60.3 | 60.3 (67.5 / 59.4 / 61.2 / 53.1) | **55.6** (56.2 / 55.0 / 53.1 / 58.1); without the lowest run 56.4 | **no** |
| X3 replies on the page, blind, set R | no more than 3 under | 47.1 (shift/1-2) | 46.2 (shiftw/1-2) | yes |

Reported, no bar:
- **Strangers' two-part lines** (finding 400's cell): same-mood lines whole right 61.7 against 65.2; turned lines
  51.1 against 51.1.
- **Set T with known words:** 58.6 against 58.9.
- **By where the thing sits** (what right): first word 45.8, after a determiner 54.6, elsewhere 31.3 (space/1-3:
  47.4 / 58.0 / 31.3).
- **Held events** (his own lines): what 93.6, who 98.6.
- **'something'**: he writes it as the what on 15.6% of lines, against 8.4% on space/1-3.
- **Whats that are not a word of the line**: 27.3% of written whats against 31.5% on space/1-3 (61.5% of wrong whats
  against 67.1%).
- **Replies**: recited from the deck 63.6% (control 62.5); reusing a content word of the line 28.9% (control 25.3);
  giving up 3.2% (control 2.2).
- **Blind page read** (two readers, 773 replies, agreement on page 96.2%): on the page and specific to the message
  12.1 against 10.5; names a wrong thing 2.9 against 3.6; names the thing 25.9 against 23.5.

**The miss, and a cause to test.** Mood on set Q falls 4.7. Dropping the lowest run does not rescue it (56.4 against a
bar of 57.3), so by the registered rule it is a miss, not unsettled. Two things sit behind the number:
- The control's own runs span 53.1 to 67.5 on this set, and one run (shift/1, 67.5) carries its mean; without it the
  control reads 57.9. The arm's runs span 53.1 to 58.1.
- When he cannot name the thing he writes 'something', and a 'something' read is 'plain' far more often than any
  other read: 39.0% against 10.4% on set Q (32.5 against 13.1 on set R). This arm writes 'something' on 16.5% of set
  Q's reads where space/1-3 wrote it on 9.9%, and it reads 'plain' on 15.1% of set Q where the control reads 10.8%.
  In the deck the 'something' label lives mostly on small-talk rows whose mood is plain, so the two words may have
  been learned together. That is a count, not a separation: an arm whose 'something' rows carry every mood would test
  it. Not run.
By the registration the arm is readable: X1 holds, so fewer passes and the read do not have to be told apart.

**By hand** (22 set Q lines, this arm beside the control and space/1, raw reads and replies):
- Where the older runs garbled the thing, this arm more often says 'something': "Finally fixed the wobbly kitchen
  table" reads `good. me, something` (space/1: 'wobbyo'); "Completely wiped out tonight" reads `plain. me, something`
  (space/1: 'wipedtely').
- The mood chain and the thing sit together without trouble: "Cleaned my room, then lost my keys in it" reads
  `good, then, bad. me, keys`; "No one remembered my birthday until dinner" reads `good, no one, bad. me, birthday`.
- The plain reads that cost mood: "Truck would not start this morning" reads `plain. me, truck` (control: `good,
  will not, bad`); "My brain is soup" reads `plain. me, soup`.
- Near spellings remain ("the nursing job" reads 'wurd'; "tutoring job" reads 'tut'): finding 402's finger is the
  tool for those, and it needs this read.

**Instrument notes.**
- X1 is scored as registered (what-score with C0's two fixes). The scorer's plural hole noted at registration
  ('noodles' against 'noodle') moves one or two lines in 373 on each run (about +0.3; 'pancake' / 'pancakes',
  'cookie' / 'cookies'; probe only -- not on disk). No verdict depends on it.
- Six set R lines hold digits and are not decoded by any arm; they are out of every denominator and show as six
  empty items on the blind sheet.
- The two blind readers are the same model under one rule sheet: read their agreement as consistency.

**Call.** The who/what read survives on the standard deck and costs nothing on turned lines, held combinations or
the page; it costs mood on one stranger set, with a named cause that has not been tested. It is the base the two-turn
arm (M3) is built on, with these four runs as that arm's control. Whether the who/what read joins the standard deck
is the owner's call. Nothing is adopted.

Registered: WHATSTD_DOC in `scripts/probe_wordfirst_voice.py` (d52cb887). Decks: `data/wordfirst/
partsevwhatshiftspace_p25`, `partsevwhatshiftbspace_p25`. Runs: shiftw/1-4 = nano1m_wordfirst_shiftw_8x128, _seed2,
nano1m_wordfirst_shiftwb_8x128_seed3, _seed4. Scores: `evals/results/wordfirst_whatstd_space-shift-shiftw__score_
c0ac.txt`, `wordfirst_shifts__t_score_shiftw.txt`, `__tk_score_shiftw.txt`, `__held_score_shiftw.txt`,
`__lost_shiftw.txt`, `wordfirst_m1__score_shiftw.txt`, `wordfirst_whatstd__read.txt` (sheet, key and both label
files beside it). Decodes: `evals/results/wordfirst_parts__replies_nano1m_wordfirst_shiftw*`, `wordfirst_shifts__
held_shiftw1-4.json`.

**Cost:** 2026-12-13, about 1 h 25 min and 2,777 s of card: build, gates and registration 16:39-17:05 (one Opus agent, then the orchestrator's checks); four runs 16:59-17:33 in one job (2,001 s, about 8.3 min a run); decodes of six sets and the held combinations 17:33-17:46 (776 s); scoring, the cause probe, two blind readers (about 2 min each) and this finding to 18:05. Estimate given: about 45 min of card.
