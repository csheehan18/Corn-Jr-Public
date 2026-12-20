# The third two-turn layer carries on a fresh set and costs nothing

**Full result:** Finding 407's layer carried the first message's person or thing one time in four and paid for it on
single messages: its "nothing came before" rows taught him to tell strangers he had missed the start. The third layer
is the second with three changes, each from a count on the open practice set: those rows are gone; the details in a
follow-up are drawn from the deck's own word lists, so a noun in the second message stops being evidence that it is
the topic; and half the replies no longer name the carried thing. It was read on a sealed set written after the decks
were frozen, by three writers nobody on the design side had seen. **His note for the second message truly carries the
first message's person or thing 37.0% of the time on the fresh set (every run 34 to 39; bar 30), against 22.1 for the
second layer, 13.6 for the first and 0.4 with none; after a mismatched first message it carries 0.7%, so the
difference is +36.2 (bar 25). He asks 1.1% of strangers' ordinary single messages for the start (bar 1.5; second
layer 6.2, control 0.8), and every single-message read is within 3 points of the control or above it. Both halves of
the primary hold on all four runs. The replies did not follow: two blind readers put 53.6% of leaning replies on the
page against the second layer's 50.7 (bar +5).**

Registered as M3C_DOC in `scripts/probe_wordfirst_m3c.py` (40dce035) before any turn3 run trained, before the probe,
and before any model decoded set W. Owner, 2026-12-14: "Yes" to "write the fresh sealed set and then run the third
two-turn version, probe first". Arm turn3/1-4 (two draws, two seeds each) on `partsevwhatshift[b]spaceturns3_p25`,
73.75M train tokens, 2.489 passes; beside it turn2/1-4 (finding 407), turn/1-4 (finding 404) and shiftw/1-4 (the
who/what control, 64.1M, 2.86 passes). All sixteen runs were decoded on W-known and W through the ragged decoder, so
every row compares sides on one set through one path. Set W and W-known were sealed in 3386ab2f: 117 chats, 187
second messages, 140 leaning or two-thing; blind gold from two labellers who agree on every "needs the first message"
call. The registration names W-known as the ruler and U-known as the continuity row.

| row (fresh sealed W-known; U-known beside where said) | bar | control | first | second | third (four runs) | holds? |
|---|---|---|---|---|---|---|
| P-carry: true carry by who or what, 140 leaning rows (C2) | 30+ | 0.4 | 13.6 | 22.1 | **37.0** (38.6 / 39.3 / 34.3 / 35.7) | **yes** |
| P-carry: the same, minus after a mismatched first message | 25+ | +0.4 | +13.4 | +21.1 | **+36.2** (+37.9 / +39.3 / +32.9 / +35.0) | **yes** |
| the same two rows on U-known (continuity, 144 rows) | 30+ / 25+ | 0.2 / +0.2 | 15.1 / +14.1 | 26.2 / +24.7 | **34.5 / +34.0** (31.9 / 35.4 / 36.8 / 34.0) | yes |
| P-cost: replies to strangers' single messages asking for the start (sets R + Q, 1,492 picks) | 1.5% or under | 0.8 | 1.4 | 6.2 | **1.1** (1.9 / 0.3 / 0.8 / 1.3) | **yes** |
| P-cost: every single-message read within 3 of the control | all | | | one fell 5 | all within, most above (below) | **yes** |
| T-start: leaning replies asking for the start with message one present (560 run-rows) | 3.3% or under | 2.9 | 4.5 | 8.8 | **0.9**; U-known 0.7 against 3.3 | yes |
| T1n: rows where he names a thing reading message two alone -- true carry | 15+ | 1 | 5 | 6 | **25** (of 437 run-rows) | yes |
| T1n: the same rows -- a wrong word of message two | under 25 | 52 | 52 | 52 | **27** | **no, by 2** |
| T2: a self-contained second message borrows message one's thing (47 rows) | 15 or under | 0.0 | 1.1 | 0.0 | 2.7 (2.1 / 2.1 / 4.3 / 2.1); U-known 1.0 | yes |
| T5 his own held chats, dropped + pronoun (`held3`, the third layer's own held set for every column) | 80+ | 1.1 | -- | 84.4 | **93.1** (93.8 / 93.2 / 92.7 / 92.8); 0.4 after a mismatched first message | yes |
| T5 the same, sentence frames never trained | 60+ | 0.3 | -- | 71.7 | **79.0** (79.5 / 79.3 / 78.4 / 78.9) | yes |
| T5p held matched pairs: the leaning side names message one's thing | 60+ | 0.3 | -- | 81.9 | **88.3** (89.1 / 88.0 / 87.8 / 88.3) | yes |
| T5p the twin reads its own thing / names its partner's | 75+ / under 5 | 72.5 / 0.0 | -- | 88.6 / 0.2 | **88.6** / 0.2 | yes |
| T7 leaning replies on the same page, two blind readers, turn3/1-2 against turn2/1-2 | +5 over the second | -- | -- | 50.7 | 53.6 (+2.9) | **no** |
| T7 leaning replies that do not use message one, on the page | 50+ | -- | -- | 42.0 | 45.1 | **no** |

**Each change and its own row** (the registration: a change whose row does not move is not credited).
- *The "nothing came before" rows dropped* -> P-cost and T-start: 6.2 -> 1.1 on strangers' single messages and 8.8 ->
  0.9 with a first message present, both at or under the control. Credited. The CPU leak gate had said so before any
  card time: mean missing-start probability on the open set's 87 first messages 10.2 on the second deck, 0.0 on this.
- *Follow-up details drawn from the deck's word lists* -> T1n: on rows where he finds a thing in message two alone he
  now carries 25% of the time against 6, and writes a wrong word of message two 27% against 52. The row's second half
  misses its bar by 2 points, but this is the largest move in the table. Credited with the move.
- *Half the replies no longer name the carried thing* -> T7's replies that do not use message one: 45.1 on the page
  against 42.0, inside what two readers of one model can tell apart. Not credited.

**Single messages, in full** (the third layer against the control; the second layer in brackets). What on sets R + Q
49.3 against 48.3 (48.0); who 85.8 against 84.7 (85.5); set R read mood 62.6 (63.9 / 61.3 / 61.3 / 63.9) against
60.9 (55.9); set Q read mood 58.4 against 55.6 (53.3); set T read whole 56.8 against 53.5 (50.7), known words 61.0
against 58.6 (57.1); held combinations 96.5 against 97.3 (96.6); 'something' as the what 13.4% against 15.6 (19.1);
set T lines read 'plain' 6.0% against 10.2 (17.3); 'plain' picks on sets R + Q 12.8% against 15.5 (22.2). Nothing was
lost at 2.49 passes against 2.86, as with the first layer.

**Where the carry came from** (`misses`, 560 run-rows a group on W-known, counts only):

| where his 'what' came from | third | second | first | control |
|---|---|---|---|---|
| right, a word of message one and not of message two -- a true carry | **25.7%** | 13.4% | 5.9% | 0.4% |
| right, but the word is in message two itself | 7.3% | 11.6% | 10.0% | 12.0% |
| wrong: a word of message two | **22.9%** | 32.1% | 38.9% | 39.6% |
| 'something' | 14.5% | 24.3% | 25.7% | 27.7% |
| wrong: another word of message one | 6.6% | 3.6% | 1.8% | 0.4% |
| wrong: in neither message | 23.0% | 15.0% | 17.7% | 20.0% |

The new misses are the price of looking back more: a word of message one that is not the one leaned on (6.6%), and
a word in neither message (23.0%, up 8 on the second layer).

**Two limits the counts name.**
- *His note for message one is the ceiling.* When the note he wrote for message one names the gold thing (348
  run-rows) he carries it 40.2% of the time; when it does not (212) he carries 1.9%. Three in eight leaning rows are
  lost before the second message arrives. That is the single-message topic read (right 49.3% of the time on sets R + Q,
  above; finding 403), and it is what the topic-practice layer is designed against.
- *Two things in message one.* On the 24 two-thing rows he names the thing leaned on 24.0% of the time and the other
  thing 17.7% (U-known 28.1 against 9.4). He looks back; he does not yet choose.

**The replies.** 748 replies on W-known, turn3/1-2 and turn2/1-2, two blind readers who read only the sheet. Leaning
replies on the page: reader one 52.9 against 49.3, reader two 54.3 against 52.1, pooled 53.6 against 50.7; by run
57.9 and 49.3 against 52.1 and 49.3. Replies marked as using something only message one says: 30.7% against 28.9%,
and those are on the page 72.7% of the time against 45.1% for the rest. Self-contained rows 45.7 against 45.2. The
readers agree on the page mark on 94.3% of replies and on the uses mark on 98.3%, which is two runs of one reader and
not two opinions. So the note moved 15 points and the reply moved 3: a right note is not yet a right reply, and the
replies that do not use message one fail on mood or topic as single messages do.

Reported, no bar:
- **Beside the primary**: true carry by the what alone (C1) 25.7 against 13.4, 5.9 and 0.4; finding 404's registered
  T1, which counts a gold word sitting in message two, 33.0 against 25.0, 15.9 and 12.3; a what that is not
  'something' 85.5 against 75.7, 74.3 and 72.3.
- **T4 mood on leaning rows**, with message one against alone: 59.9 against 53.6 (+6.3); the second layer 55.1 against
  37.8. As registered, the difference shrank because alone rose 16 points once no row taught 'plain' after nothing.
  Self-contained rows' mood 47.2 with message one and 47.2 alone.
- **Unseen words**: set W 18.6 (control 0.0, second layer 10.5); set U 21.0 against 14.6. About half the known-word
  rate, as before: the carry needs the word.
- **The open set V-known**, which the designer read: 43.3 against 31.0. The gap to the sealed sets is 6 to 9 points:
  the brief flattered the layer by about that much, and it still clears the bar without it.
- **Cheap probe** (86f0e52f): 4,000 iterations from one who/what run read 49.0 on V-known against 35.6 for the second
  layer's probe; the four full runs read 43.3 there. It passed its stop rule and pointed the right way; its 3 of 35
  borrowed self rows came out as 2.7% on the sealed set.

**By hand** (26 raw decodes of turn3/2 on W-known, the orchestrator's read; no sealed line is quoted). The carries
are plain to see: an update with no subject after a first message about a relative, an appliance or a sore joint is
noted under that relative or thing and answered about it. The misses are the table's kinds: the right feeling with
'something'; a detail word of the second message written as the topic; once a person and a thing that are in neither
message. Several first-message notes carry the wrong mood (a breakdown read as good news), and the reply to the
second message then inherits nothing useful from them -- the ceiling above, seen from the mood side.

**What it changes.** A two-turn layer now holds its registered bar on strangers' chats with no single-message cost,
on a ruler it could not have been fitted to: the old sealed set and the fresh one agree within 3 points. The two
things that moved it were a dropped row class (found by a CPU gate) and wider detail slots. What
it does not yet buy is a better reply. Adoption is the owner's call and is not a single switch: the layer sits on the
who/what read, whose own adoption is held, and on practice words older than the standard deck's (finding 405).

**Not verified:** one sealed set per claim is still one set (W-known 140 rows; U-known 144); the swap to known words
softened the agreed mood on 13 of W's rows; T1n uses each arm's own split of rows, as registered, so its two sides
are not the same rows; the 'non-carrying replies' count is a scratch count of the committed marks, not a command; the
two readers are one model; the registration's T7 bars quote finding 407's page numbers, which were stale (corrected
there) -- the row is read as registered, against the second layer on this sheet; no run was made with one change at a
time, so each change's credit rests on its own row moving; `check_layering.py` fails on main from before this work.

Registered: M3C_DOC in `scripts/probe_wordfirst_m3c.py` (40dce035). Layer: `scripts/wfgen/turns3.py`, gates
`scripts/wfgen/turns3_gates.py`. Scores: `evals/results/m3/m3__score_m3c__ragged.txt`,
`m3__score_m3c_held__ragged.txt`, `m3__misses_wk__ragged.txt`, `m3__starts_m3c__ragged.txt`,
`m3__starts_m3c_uk__ragged.txt`, `m3__page_read_m3c.txt` (sheet, key and both readers' marks beside it); single
messages: `evals/results/wordfirst_whatstd_shiftw-turn-turn2-turn3__score_c0ac.txt`,
`wordfirst_shifts__t_score_turn3.txt`, `__tk_score_turn3.txt`, `__lost_turn3.txt`, `__held_score_turn3.txt`,
`wordfirst_m1__score_turn3.txt`.

**Cost:** 2026-12-14 11:50 to 14:15, about 2 h 25 min of wall and 5,287 s of card through the lock: registration and review 35 min, the fresh sealed set 47 min (three writers, one swapper, four labellers, off the card), the probe 65 s and its decodes 17 s, four runs 1,972 s, decodes of sixteen runs 3,233 s, two blind readers about 3 min each. Estimate given: runs 32 min, decodes 35 min.
