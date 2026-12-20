# He follows his own practice chats, not strangers' two-message chats

**Full result:** Before this arm he answered a second message as if it stood alone (the hand read of the two-turn
chats: half his replies were "I missed the first part"). The arm adds 147,169 two-message practice chats to the
who/what deck: the first message is one of the deck's exchanges, the second an update that leans on it ("I lost my
bike" then "still no sign of it"), and his note for the second message must still name the bike. Four runs against the
four who/what runs of finding 403, read on a sealed set of strangers' two-message chats written and labelled blind
before anything was built. **He learned the practice perfectly and the skill hardly at all: on his own kind of
chats his note names the first message's thing 99.0% of the time; on strangers' chats 22.4% (bar 40), and only 6.9%
are true carries. Two blind readers found his second-message replies no better than the control's. Nothing was lost
on single messages, and several of those reads rose.**

Registered as M3_DOC in `scripts/probe_wordfirst_m3.py` (bb489f20) before any run trained or any model decoded the
sealed set. Arm turn/1-4 (two draws, two seeds each) against shiftw/1-4; 73.6M train tokens against 64.1M, so 2.49
passes against 2.86.

| row | bar | control | arm (four runs) | holds? |
|---|---|---|---|---|
| T1 his note for message two names message one's thing, known words (144 leaning rows) | 40+ | 14.2 | **22.4** (21.5 / 26.4 / 23.6 / 18.1); without the lowest 23.8 | **no** |
| T1 the same, minus the same after a mismatched first message | 25+ | +0.5 | **+7.5** | **no** |
| T1 arm minus control | 25+ | -- | **+8.2** | **no** |
| T2 a self-contained second message borrows message one's thing (48 rows) | 15 or under | 0.0 | 0.0 | yes |
| T2 self-contained rows' mood, with message one minus alone | within 5 | -1.0 | -3.1 (55.2 against 58.3) | yes |
| T4 leaning rows' mood right, with message one minus alone | 10+ | -0.7 | +5.8 (62.5 against 56.7) | **no** |
| T5 his own held two-message chats, dropped + pronoun | 80+ | 5.4 | **99.0** (98.8 / 98.6 / 99.4 / 99.3); 0.3 after a mismatched first message | yes |
| T6 nothing lost on single messages (each within 3) | see below | see below | every part holds | yes |
| T7 second-message replies on the same page, two blind readers | arm 15+ over control | 54.6 | 55.9 (+1.3) | **no** |

Reported, no bar:
- **T3, first messages with two things** (24 rows): names the leaned thing 27.1 against 14.6; names the other thing
  on 2 of 96 run-rows.
- **Unseen words (set U)**: T1 13.0 against 10.2; own minus a mismatched first message +2.1.
- **By form** (known words, per run): thing dropped 21.1 / 27.8 / 22.2 / 13.3; a pronoun 22.2 / 24.1 / 25.9 / 25.9.
- **T6 in full** (arm against control): 'what' right on sets R + Q 50.4 against 48.3; who 85.5 against 84.7; set R
  read mood 62.2 against 60.9; set Q read mood 62.0 against 55.6; set T read whole 57.7 against 53.5 (known words 59.0
  against 58.6); held combinations 96.9 against 97.3; 'something' as the what on 12.1% of lines against 15.6;
  strangers' two-part lines, same mood 64.3 against 61.7, turned 56.5 against 51.1.
- **T7 in full** (768 replies, readers agree 96.1%): leaning rows 51.9 against 50.5, self-contained 67.7 against 66.7;
  6 of 768 marks found a reply that uses something only the first message says, all six the arm's.
- **Cheap probe** (72361e31): 4,000 more iterations from one who/what run read 98.9 on the held chats against 4.5 for
  the same continuation on the control's deck. It passed its stop rule and predicted nothing about strangers.

**The 22.4 flatters him.** T1 counts a 'what' as right when it is in the labellers' set, and the labellers often
named a word that sits in the second message itself: reading message two ALONE he is already "right" 15.5% of the
time, and so is the control (14.1). Sorting every leaning row's 'what' by where it came from (`misses`, counts only):

| where his 'what' came from, 576 run-rows | arm | control |
|---|---|---|
| right, a word of message one and not of message two -- a true carry | **6.9%** | 0.3% |
| right, but the word is in message two itself | 15.5% | 13.9% |
| wrong: a word of message two | 33.7% | 35.4% |
| 'something' | 21.9% | 29.0% |
| wrong: another word of message one | 1.6% | 0.2% |
| wrong: in neither message | 20.5% | 21.2% |

**The cause, counted and read.** The practice follow-ups were short updates in ten classes with no noun of their own
("still broken", "she got it fixed"), and the self-contained practice turns always had one. Strangers' follow-ups
bring details: on 68% of the leaning rows he names a thing when he reads message two alone.
- On those rows he carries 4% and writes a word of message two 67% of the time (46% wrong, 21% counted right). He
  took the rule the practice allowed: a noun in message two is its own thing; no noun means look back.
- On the other 32%, bare fragments to him, he carries 13% and writes 'something' 58%, usually with "I missed the first
  part": strangers' fragments use wording outside the ten classes.
- The first message is not the bottleneck: where his own note for message one named the gold thing (58% of rows) he
  still carried on only 10.4%; where it did not, 2.1%.
- By hand, 22 raw decodes of one run: where a stranger's follow-up happens to look like the practice ("it is leaking
  worse now somehow", "they keep falling off, he is sick of them") he carries; where it brings its own noun ("just
  needed air in the tire, all fixed") he names that noun; where it is a new kind of fragment ("totally burned black")
  he says he missed the first part.
- The replies did not move because the practice's second-turn replies are a small generic pool that names nothing
  from message one.

**What surprised me.** The single-message reads rose with a layer that was not about them, on fewer passes: set Q
read mood 62.0 against the who/what runs' 55.6 -- the row finding 403 missed -- and set T 57.7 against 53.5, with
'something' down from 15.6% to 12.1%. One arm, four runs (set Q by run 58.8 / 57.5 / 66.9 / 65.0, the two draws
apart), so it is a lead for the who/what read's open question, not a result.

**Instrument notes.**
- The registration's "unreadable if the control's own-minus-swap is within 10 of the arm's" is met on the strangers'
  set (+0.5 against +7.5). It was written for an instrument that cannot see history use; on his own held chats the
  same instrument reads +98.7 against +5.3, so it can. T1 is reported as a miss, with the true-carry count beside it.
- The scorer joined every run to draw A's held chats, so the two draw-B runs first read about 1 on T5. Fixed in
  228620fe with the U-known and probe score files re-written byte for byte; the four runs read 98.6-99.4.
- The control's held decode after a mismatched first message in the arm's format ran out of video memory at the
  registered batch of 2,048 and was decoded at 512 (a diagnostic column; no row stands on it). The gold-history
  diagnostic was decoded and is not scored here.
- The 'what' gold of the strangers' set includes words of the second message; a redesign's primary row should count
  true carries beside the registered T1.
- The two blind readers are the same model under one rule sheet: read their agreement as consistency.

**Call.** The mechanism is learnable at this size (99 on his own chats, and it is the history he uses: 0.3 after a
mismatched first message). The practice was a closed list and he learned the list. The next layer has to make the
cue what strangers use -- who or what the second message is about (a missing or pronoun subject), not whether it has
a noun -- in far wider wording, with replies that name what was carried, and its cheap probe has to be scored on
strangers' chats (the open set V, 5f88584e), not on the generator's own held chats. Nothing is adopted.

Registered: M3_DOC in `scripts/probe_wordfirst_m3.py` (bb489f20). Layer: `scripts/wfgen/turns.py`; decks
`data/wordfirst/partsevwhatshiftspaceturns_p25`, `partsevwhatshiftbspaceturns_p25`. Runs: turn/1-4 =
nano1m_wordfirst_turn_8x128, _seed2, nano1m_wordfirst_turnb_8x128_seed3, _seed4. Sealed set:
`scripts/probe_wordfirst_turns.py` (sets U and U-known, 0872b62f, 7835dcb3). Scores: `evals/results/m3/m3__score.txt`,
`m3__misses_uk.txt`, `m3__misses_u.txt`, `m3__page_read.txt` (sheet, key and both label files beside it),
`m3__score_probe.txt`; single messages: `evals/results/wordfirst_whatstd_shiftw-turn__score_c0ac.txt`,
`wordfirst_shifts__t_score_turn.txt`, `__tk_score_turn.txt`, `__lost_turn.txt`, `__held_score_turn.txt`,
`wordfirst_m1__score_turn.txt`. Decodes: `evals/results/m3/`, `evals/results/wordfirst_parts__replies_nano1m_wordfirst_turn*`.

**Cost:** 2026-12-13 16:40 to 2026-12-14 08:50 with a night's pause, about 6 h of work and 9,867 s of card: the layer in three agent rounds and its registration 16:40-17:55; the probe pair 555 s; four runs 2,962 s (the fourth slowed by other work on the processor); sealed-set and held decodes 5,097 s, ended by an out-of-memory error, then 1,253 s the next morning (the decodes reload the model on every call); two blind readers about 3 min each; scoring, the cause counts and this finding. Estimate given: 5 min of probe, 35 min of runs and 20 min of decodes on the card.
