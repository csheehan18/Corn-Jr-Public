# The second two-turn layer carries one in four and costs single messages

**Full result:** Finding 404's layer taught him his own practice chats and not strangers': he took the rule "a noun in
the second message is its own topic; no noun means look back". The second layer was built against that counted cause:
leaning follow-ups composed from frames that carry nouns of their own ("needs a whole new part"), and for a third of
them a twin that differs only in naming its subject ("my dryer needs a whole new part"), so the subject and not the
presence of a noun says whether to look back. Four runs against the first layer's four and the who/what control's
four, read on the same sealed set of strangers' two-message chats. **His note for the second message truly carries
the first message's person or thing 26.2% of the time, against 15.1 for the first layer and 0.2 with no layer; the bar
was 30, so the primary row misses, narrowly. His replies now use the first message a third of the time (first layer
3%). But the layer's "nothing came before" rows leak: he tells 5.4% of strangers' ordinary first messages that he
missed the start (control 0.7), and one single-message mood read fell 5 points. Not adoptable as built.**

Registered as M3B_DOC in `scripts/probe_wordfirst_m3b.py` (3d2026fd) before any turn2 run trained or decoded the
sealed set. Arm turn2/1-4 (two draws, two seeds each) on `partsevwhatshift[b]spaceturns2_p25`, 74.7M train tokens,
2.46 passes; beside it turn/1-4 (finding 404's layer, 73.6M, 2.49 passes) and shiftw/1-4 (64.1M, 2.86 passes). All
twelve runs were decoded through the ragged decoder (9954d090), as the registration's decode-path paragraph says, so
every row compares sides decoded one way; the first layer under it reads C2 15.1 and T1 21.9 against finding 404's
15.6 and 22.4, which is the decode-seed spread.

| row (sealed U-known unless said) | bar | control | first layer | second layer (four runs) | holds? |
|---|---|---|---|---|---|
| T1 true carry by who or what, 144 leaning rows (C2) | 30+ | 0.2 | 15.1 | **26.2** (31.2 / 29.2 / 24.3 / 20.1); without the lowest 28.2 | **no** |
| T1 the same, minus after a mismatched first message | 25+ | +0.2 | +14.1 | **+24.7** (+29.2 / +28.5 / +22.9 / +18.1) | **no** |
| T1n rows where he names a thing in message two alone: true carry | 12+ | 0 | 4 | 8 (of 277 run-rows) | **no** |
| T1n the same rows: a wrong word of message two | under 35 | 47 | 46 | 36 | **no** |
| T2 a self-contained second message borrows message one's thing (48 rows) | 15 or under | 0.0 | 0.0 | 0.0 | yes |
| T2 self-contained rows' mood, with message one minus alone | within 5 | -1.5 | -0.5 | -3.1 (54.7 against 57.8) | yes |
| T4 leaning rows' mood right, with message one minus alone | 10+ | -0.3 | +5.3 | **+19.6** (63.3 against 43.7) | yes |
| T5 his own held chats, dropped + pronoun (`held2`) | 80+ | 1.4 | 48.3 | **87.9** (87.9 / 83.6 / 85.5 / 94.6); 0.4 after a mismatched first message | yes |
| T5 the same, sentence frames never trained | 60+ | 0.3 | 39.8 | **72.2** (72.1 / 66.4 / 68.1 / 82.0) | yes |
| T5p held matched pairs: the leaning side names message one's thing | 60+ | 0.3 | 42.0 | **81.4** (79.4 / 76.8 / 76.8 / 92.3) | yes |
| T5p the twin reads its own thing / names its partner's | 75+ / under 5 | 69.8 / 0.2 | 68.8 / 0.1 | **88.4** / 0.2 | yes |
| T6 nothing lost on single messages (each within 3) | see below | | | set R's mood read -5.0 | **no** |
| T7 leaning replies on the same page, two blind readers | 8+ over the first layer | -- | 51.9 | 52.6 (+0.7) | **no** |
| T7 leaning replies that use something only message one says | 10%+ | -- | 3.1 - 3.8% | **32.3 - 33.7%** | yes (the row is an AND: it misses) |

Reported, no bar:
- **Beside T1**: true carry by the what alone (C1) 16.1 against 6.8 and 0.2 (expected 12-20); the registered T1 of
  finding 404, which counts a gold word sitting in message two, 30.2 against 21.9 and 14.4; a what that is not
  'something' (C3) 79.2 against 77.8 and 71.0.
- **T3, first messages with two things** (24 rows): names the leaned thing 31.3 against 28.1 and 15.6.
- **Unseen words (set U)**: true carry 14.6 (20.1 / 15.3 / 14.6 / 8.3) against 9.4 and 0.0; own minus a mismatched
  first message +14.1 against +8.7.
- **The open set V-known**, which the designer was allowed to read: 31.0 (42.3 / 27.9 / 25.0 / 28.8) against 11.8 and
  0.2. The gap to the sealed set is 4.8 points: the brief flattered the layer by about that much.
- **Cheap probe** (90acae95): 4,000 iterations from one who/what run read 35.6 on V-known against 20.2 for the first
  layer's probe and 1.0 with no layer. It passed its stop rule and this time it pointed the right way.
- **T6 in full** (second layer against control; the first layer in brackets): 'what' right on sets R + Q 48.0 against
  48.3 (50.4); who 85.5 against 84.7 (85.5); **set R read mood 55.9 (55.5 / 53.4 / 55.5 / 59.2) against 60.9
  (59.7 to 63.4 by run) (62.2)**; set Q read mood 53.3 against 55.6 (62.0); set T read whole 50.7 against 53.5 (57.7),
  known words 57.1 against 58.6; held combinations 96.6 against 97.3 (96.9); 'something' as the what 19.1% against
  15.6 (12.1); set T lines read 'plain' 17.3% against 10.2 (6.1).
- **T7 in full** (768 replies, turn2/1-2 and turn/1-2, both from the ragged decodes): the readers agree on the page
  mark on 97.9% of replies and on the uses mark on 99.2%. Leaning rows on the page: reader one 53.1 against 51.7,
  reader two 52.1 against 52.1; self-contained rows 62.5 against 68.8 pooled. The readers marked 97 and 93 of the
  second layer's 288 leaning replies as using the first message (the first layer 11 and 9), and 80.5% of those marks
  are on the page.
  One reply of the 768 ran past its end into a new exchange and both readers marked it garbled.

**The registration's "unreadable if" clause, and why this is read anyway.** It says: unreadable if T6 falls beyond the
run spread together with a T1 miss, because 2.46 passes against 2.86 would need a pass-matched control. Both happened:
all four runs' set R mood sit under every control run. The pass-matched control exists: the first layer's four runs
have 2.49 passes and lost nothing (set R 62.2, set Q 62.0, set T 57.7). So the loss is this layer's content, not its
length, and the count below names the content.

**Where the carry came from** (`misses`, 576 run-rows a group, counts only):

| where his 'what' came from | second layer | first layer | control |
|---|---|---|---|
| right, a word of message one and not of message two -- a true carry | **16.1%** | 6.8% | 0.2% |
| right, but the word is in message two itself | 14.1% | 15.1% | 14.2% |
| wrong: a word of message two | 24.8% | 33.0% | 35.2% |
| 'something' | 20.8% | 22.2% | 29.0% |
| wrong: another word of message one | 3.0% | 1.6% | 0.2% |
| wrong: in neither message | 21.2% | 21.4% | 21.2% |

- **The counted cause of finding 404 moved, and the registered row cannot show it cleanly.** T1n splits rows by the
  arm's own read of message two alone, and the layer changed that read: alone, the second layer names a thing on 48%
  of rows, the first layer on 67%. Probe only -- not on disk, a fixed split made after the read (the 92 rows where the
  control names a thing alone on 3+ of its 4 runs, the same rows for every group): true carry 12.5% against 5.4 and
  0.0, a wrong word of message two 29.1% against 38.6 and 43.5. The registered split is the verdict; the fixed one
  says the design did what it was built to do on those rows.
- **The first message is still not the bottleneck.** Where his own note for message one named the gold thing (344
  run-rows) he carried on 25.0% (first layer 10.4%); where it did not, 3.0%. Deciding to look back is the larger gap.

**The cost, counted.** The layer has 17,660 "alone" rows: a leaning line with nothing before it, read `plain. me,
something` and answered "I think I missed the start of that". Strangers' ordinary first messages often look like
those lines (a dropped subject, a bare opening). Probe only -- not on disk, counts over the picks:

| on strangers' single messages (sets R + Q, 1,492 picks) | second layer | first layer | control |
|---|---|---|---|
| reply asks for the start | **5.4%** | 1.4% | 0.7% |
| read mood 'plain' | 22.2% | 12.8% | 15.5% |
| read 'plain' with what 'something' | 13.0% | 4.8% | 5.6% |

The rise in 'plain' (6.7 points) covers the mood loss. It also reaches second messages that do have a first: on the
sealed leaning rows he asks for the start on 10.1% of replies (first layer 5.7, control 3.3), which is why a third of
replies using the first message did not lift the page rate: the replies that do not use it read worse than the first
layer's (38.9% on the page against 51.6%, pooled marks, a scratch count).

**By hand** (22 raw decodes of turn2/1 on the sealed set, the orchestrator's read): the carries are plain in the note
and the reply -- a mother's knee test then "needs surgery after all" reads `bad. my mom, knee` and "sorry to hear
about your mom"; a heater then "nobody can come until friday" reads `bad. me, heater`. The misses are a detail word
of message two as the what ("floor", "black", "tire", "pay"), a right carry with the wrong mood (a boss who "said yes
to the whole week" read as bad), and one plain follow-up answered "feels like I came in halfway there".

**What it changes.** Minimal pairs and noun-carrying frames move the skill onto strangers and onto frames never
trained (72 against 40), where ten classes of bare updates did not. The "nothing came before" rows are the wrong way
to teach the alone case: they teach that a line of a certain shape means a missing start, and strangers open chats
with lines of that shape. A third version would drop or reshape those rows (the minimal-pair twins already teach
when not to look back) and would be registered as its own arm. The mood lead for the held who/what adoption (finding
404: the first layer raised set Q's mood read to 62.0) did not repeat: 53.3.

**Not verified:** the fixed-split and leak counts are scratch counts of committed decodes, not commands; the readers
are one model under one sheet and agree on the page mark 97.9% of the time (finding 404's readers 96.1%), which
is two runs of one reader and not two opinions, so T7's +0.7 is a bound; one seed pair a draw; no third layer was built, so the claim
that the alone rows cause the cost rests on the counts and on the first layer not showing it.

Registered: M3B_DOC in `scripts/probe_wordfirst_m3b.py` (3d2026fd). Layer: `scripts/wfgen/turns2.py`, gates
`scripts/wfgen/turns2_gates.py`. Scores: `evals/results/m3/m3__score_m3b__ragged.txt`,
`m3__score_m3b_held__ragged.txt`, `m3__misses_uk__ragged.txt`, `m3__page_read_m3b.txt` (sheet, key and both readers'
marks beside it); single messages: `evals/results/wordfirst_whatstd_shiftw-turn-turn2__score_c0ac.txt`,
`wordfirst_shifts__t_score_turn2.txt`, `__tk_score_turn2.txt`, `__lost_turn2.txt`, `__held_score_turn2.txt`,
`wordfirst_m1__score_turn2.txt`.

**Corrected 2026-12-14 (with finding 408).** T7's page numbers first read 56.2 against 54.0 (+2.2), readers agreeing
on 67.4%: `page-read` had been run before reader two's file was final, and the stale output was committed beside the
final marks. The marks as committed (cae276fe, unchanged since) give the numbers now in this file through the same
command, and a second count of them agrees. The row missed its bar of +8 either way; the uses-the-first-message
shares were already from the final marks.

**Cost:** 2026-12-14 08:03 to 11:05, about 3 h of wall and 4,524 s of card through the lock: design and registration 87 min (three agent rounds), the probe 556 s, four runs 1,937 s, decodes of all twelve runs 2,031 s, two blind readers about 3 min each. Estimate given: runs 50 min, decodes 45 min on the slow path.
