# The voice sounds human and keeps his page rate; reading caps it

**Full result:** The owner read the 1M word-first friend and said he "still sounds like a robot", then approved a
voice (`docs/VOICE-WORD-FIRST.md`, his marks in `docs/VOICE-WORD-FIRST-SAMPLES.md`). Before any deck is built in it,
this sizes the lever against the ruler: counts from disk, then a blind sheet of 1,305 replies read by two readers with
a new second column, `h` (a person could send it) or `r` (robot). On set O's 180 lines, oracle replies in the voice
read **good (on the page and `h`, both readers) on 179 (t4, free), 133 (t3, reaction plus a frame filled from the
line), 163 (t2, reaction plus a generic question) and 53 (t1, a bare reaction)**: by the pre-registered rule the call
is **Composable**. But a reviewer's objection -- the oracle does the reading for him -- was built in before any reply
was read: m2 and m3 are the same voice composed from what **his own pick** shows he read. Those land on the page on
**28 (m2) and 14 (m3) of 180**, against **13 for his own best-of-five pick on the same sheet**; human on 167 and 163
against his 1. So the voice's surface is a large gain on `h` and no loss on the page (m3 +1, m2 +15), and it moves
understanding not at all: on the 65 lines where his pick is an admission, all three are on the page on 2. Row 8
fails low (m3 14, under the registered 18%), which by its own rule reads **"Voice only, with a cost"** -- but the 18%
was finding 381's rate, and on this sheet's rules his own picks read 13 of 180, not 31: most of the gap is the
reading rule, not the voice (below). The deck's own gold replies read `h` on 8 of 60.

## The counts from disk (Part A, `evals/results/wordfirst_voice__counts.txt`, committed)

| text | n | mean words | 4-14 words | ends on ? | contraction | echo 3+ words | 2+ sentences | opens "Oh" |
|---|---|---|---|---|---|---|---|---|
| deck gold, `chat2_p25` (20,000 sampled, seed 3820) | 20,000 | 15.8 | 48.6% | 18.8% | 0.0% | 23.3% | 48.6% | 14.5% |
| his best-of-five picks, set O, two runs | 360 | 15.9 | 39.2% | 6.4% | 0.0% | 4.2% | 30.6% | 37.2% |
| samples the owner ticked | 30 | 6.6 | 86.7% | 73.3% | 36.7% | 0.0% | 83.3% | 0.0% |
| samples he did not tick | 30 | 8.0 | 96.7% | 63.3% | 43.3% | 0.0% | 93.3% | 0.0% |

- **Contractions:** `tidy` writes every contraction of the person's line out (`scripts/wordfirst_typed.py` WHOLE,
  BARE, ENDINGS, lines 78-88) and drops any apostrophe left (line 119). Tokenizer `wordfirst_chat2` already splits
  apostrophes and holds 32 apostrophe pieces (I'm, it's, can't, didn't, don't, there's, we're ...); his side is held
  apostrophe-free by guard 57 (`scripts/wfgen/talk.py` line 810), and REACT / QUESTIONS hold 0 of 3,078 / 0 of
  2,551 phrases with one. The voice uses 28 distinct contractions; 10 are whole pieces (What's, That's, Where'd,
  You've, How's are not).
- **Vocabulary:** 350 distinct words in the guide's examples and the 60 sample replies: 271 whole, 9 only lower
  case, 70 spelt (Congrats, Yeah, tbh, Damn, Classy, awful, sucks, stuff, raise, promotion ... and 14 contractions).
- **The world:** 646 noun senses in 63 kinds; flags owned 322, costs 283, scheduled 85; mods (a "what kind") on 251;
  no duration, amount or destination anywhere. The item layer has a per-situation question list for 518 of 594 things.
- **Slot widths:** REACT's 24 tone/size slots are mostly wide (7 under 20); QUESTIONS has 248 slots, 2,196 phrases,
  median width 3, 10 slots at 20+. A voice pool on the samples' 10 situations needs 200-300 reactions and 180-270
  generic questions.
- **Selector bound:** of his best-of-five picks, labels from findings 379 and 381: on lines with every word whole,
  41-51% are a misread (`n m`, or `n c` / `n a` with no `u`) -- the share a reaction list cannot fix.
- **Count 7:** of the owner-ticked replies that end on a question, 7 of 22 reuse a content word of the line anywhere,
  4 of 22 in the question sentence itself (the reviewer counted 3).

## The reviewer's objections (why m2 and m3 exist)

Read-only, before any tier reply was read (probe only -- not on disk):
1. **The oracle does the reading for him.** Tiers t1-t4 are written from the line; he does not read the line. Became
   m2 / m3 and row 8.
2. The owner's ticked questions rarely copy the line's words (count 7: 4 of 22 in the question sentence), so t3's
   copied-word frames are not the voice he ticked.
3. His 18% is misreading and garble, which a voice does not touch.
4. Per-thing questions get said for the neighbour (finding 363).
5. A closed reaction-plus-question list is all stock (`corn.meter.stock_gate`, ceiling 0.25).
6. He drops the question at decode: 6.4% of his picks end on one, against the deck's 18.8%.
7. A few thousand written lines over 25 passes is a list (the deck has 344,447 distinct user lines).
8. Its proposed fourth design: rewrite his side of the existing deck mechanically -- contractions, drop the echo and
   the second sentence, cap at 14 words, one question per rule that is true of everything the rule covers -- judged
   as a no-loss change (page held, human up).

## The rows (pre-registered in `scripts/probe_wordfirst_voice.py`'s header, commit abfe5ff3; odds the coordinator's)

"Pass" = both readers: a count of replies both readers label so (each reader beside it).

| # | row | measured | |
|---|---|---|---|
| 1 | ticked `h` >= 27 of 30; gold `h` <= 6 of 60 (80%) | ticked 30 (30, 30); gold 8 (8, 10) | **failed** (gold half) |
| 2 | his picks `h` <= 27 of 180 (75%) | 1 (1, 6) | held |
| 3 | t4 good >= 144 (80%) | 179 (180, 179) | held |
| 4 | t3 good >= 108 (50%) | 133 (135, 142) | held |
| 5 | t2 good >= 81 (50%) | 163 (164, 170) | held |
| 6 | t1 good <= 63 (60%) | 53 (55, 57) | held -- by rule 6, not by reading (below) |
| 7 | deck echo >= 40%, ticked <= 5% (70%) | deck 23.3%, ticked 0.0% | **failed** (deck half, on the counts) |
| 8 | m3 on the page 33-63 of 180 (70%) | 14 (15, 21) | **failed** low |

**Call: Composable** (t3 73.9%; t2 90.6%, t4 99.4%). Row 8 under 18% reads **"Voice only, with a cost"**, and with
t3 Composable and m3 under 35% the voice is to be judged as a no-loss change: on the page held within noise, human
up. Measured on the same 180 lines, that judgment reads: page 13 (his) against 14 (m3) and 28 (m2), human 1 against
163 and 167. The "cost" of row 8 is against 381's 18%, which this sheet's rules do not reproduce for his own picks.

## The grids (both readers; reader one / reader two in brackets)

| source | n | on the page | `h` | good |
|---|---|---|---|---|
| t1 bare reaction | 180 | 53 (55 / 57) | 180 | 53 |
| t2 reaction + generic question | 180 | 164 (165 / 171) | 179 | 163 |
| t3 reaction + frame from the line | 180 | 134 (135 / 150) | 170 (180 / 170) | 133 |
| t4 free, in voice | 180 | 179 (180 / 179) | 180 | 179 |
| m2 generic, from his read | 180 | 28 (30 / 33) | 167 (168 / 179) | 28 |
| m3 frame, from his read | 180 | 14 (15 / 21) | 163 (164 / 175) | 14 |
| his best-of-five pick | 180 | 13 (14 / 17) | 1 (1 / 6) | 0 (0 / 2) |
| deck gold | 60 | 54 (54 / 56) | 8 (8 / 10) | 6 |
| samples, ticked | 30 | 30 | 30 | 30 |
| samples, not ticked | 30 | 29 (30 / 29) | 25 | 25 |

**By what his pick read** (writer two's `read`), on the page, both readers:

| his pick read as | n | his pick | m2 | m3 | t2 | t3 |
|---|---|---|---|---|---|---|
| admission | 65 | 2 | 2 | 2 | 58 | 50 |
| mood + thing | 64 | 4 | 16 | 7 | 58 | 48 |
| mood | 34 | 7 | 10 | 5 | 31 | 23 |
| none | 12 | 0 | 0 | 0 | 12 | 10 |
| decline | 5 | 0 | 0 | 0 | 5 | 3 |
| not an admission | 115 | 11 | 26 | 12 | -- | 84 |

**By situation**, good, both readers (of 36): t3 home 36, feelings 17, other_people 32, not_but 31, two_things 17;
t2 35, 31, 34, 35, 28; m2 4, 9, 7, 5, 3; m3 1, 4, 4, 4, 1; his pick 0 on all five (on the page: 0, 8, 1, 2, 2).

**Writer one's "nothing fits" marks:** t3 good on 104 of the 117 lines it marked as fitting, 29 of the 63 it marked
as not (mostly feelings lines with no noun); t2 153 of 163 and 10 of 17; t1 53 of 171 and 0 of 9.

## His 180 picks: finding 381's labels against this sheet's

Finding 381's readers had his picks on the page on 31 of 180 (both); here 13. Per reader: one 31 -> 14, two 35 -> 17.
Of 381's 12 on-page admissions (`y` with `u`) per reader, **10 are `n` here, 7 of them `k`**: this sheet shows no "he
spells" line, so both readers put an admission of an everyday word off the page and one of an uncommon word on it.
That is 10 of reader one's net 17 and 10 of reader two's net 18. The other 9-10 picks that moved from `y` to `n` are
fluent replies read stricter beside the voice replies (rule 6's "mood alone" applied to his "Oh, that is so good"
kind); 3 and 1 moved the other way. So a little over half the gap (10 of 17, 10 of 18) is the admission rule, the rest the stricter page.

## Agreement and the third look

Page 95.8% (kappa 0.915), `h`/`r` 97.6% (0.923), good 96.6% (0.931), over 1,305 replies. 55 page disagreements; 40
(seed 3822) got a third look from the builder, labelled before mapping
(`wordfirst_voice__blind_labels_third.txt`): it sided with reader one 24 times, reader two 16. By source: t3 15
disagreements (third y 8, n 7), t1 5 (n 5), t2 5 (n 5), m2 5 (y 2), m3 4 (y 1), his pick 3 (y 3), gold 2 (y 2). No
row turns on them: t3 good lies between 133 (both) and 142 (reader two), m3's page between 14 and 21.

## Raw exchanges (labels reader one / reader two)

1. "i painted my nails and watched a movie with my sister" -- t3 "Nice. What kind of movie?" `yh/yh`; m3 "Nice. What
   happened with the big sister?" `nh/nh`; his "Oh wow, you must have learned a lot from the big sister." `nr/nr`.
2. "finished my science project and then fell asleep on the couch" -- t4 "Nice, you earned the nap. What was it on?"
   `yh/yh`; t2 "Nice. What was it?" `nh/nh`; m2 "You lost me a bit there. What happened?" `nh/nh`; his "Oh, I do not
   know that one, all I know is the everyday stuff." `nr/nr`.
3. "i'm so annoyed i could scream" -- t2 "Ugh. What happened?" `yh/yh`; t3 "Ugh. What's up with the scream?" `nh/nh`;
   his "Ah, I do not know that one, that word was not in my training." `nr/nr`.
4. "my knee isn't as bad as i thought" -- his "Ah, your knee is one of my favorite places, I am so glad. Your knee
   sounds like a lovely place to be." `nr/nr`; m3 "Nice. How's your knee now?" `yh/yh`.
5. "My best friend is going through a rough divorce." -- his "Oh no, your best bet is to get to bed a little earlier
   tonight." `nr/nr`; m3 "Oh no. What happened with that?" `yh/yh`.
6. "band practice ran late. also i forgot my lunch at home" -- his "Forgetting your lunch is a bit of a pain, ugh. For
   the lunch, ask a family member to grab it for you." `yr/yr`; m2 "Ugh. What are you going to do?" `yh/yh`; m3 "Ugh.
   Where's your lunch?" `nh/nh`.
7. "i'm nervous for my driving test tomorrow" -- his "Ah, you are nervous, that is a lot. A good move would be to go
   over what you know one more time." `yr/yr`; m3 "That's rough. What happened with that?" `nh/nh`.
8. "landlord still hasn't come to look at the heater" -- t2 "Not cool. How long's that been going on?" `yh/yh`.
9. "Got a raise, but it's smaller than I hoped." -- t2 "Mixed bag. What's next?" `yh/yh`.
10. "Feeling really lonely lately with everyone so busy." -- t3 "That's rough. What's up with the everyone?" `nh/yr`;
    his "Alright, lonely can make everything harder. Maybe get to bed a little early." `nr/yr`.
11. "worked a twelve, then had to pick up the kids" -- t3 "That's rough. How'd the twelve go?" `nh/nh`.
12. "dropped my mom at the doctor, then went straight to work" -- t3 "Fair enough. How'd the doctor go?" `nh/nh`.
13. Deck gold: "I forgot my cartridge" -> "Oof, you forgot your cartridge, what a pain. For the cartridge, pick one spot
    for it, like on the table by the door, and put it there every evening." `yr/yr`.
14. Deck gold: "I worry every day about Halloween." -> "Ugh, you worry every day about Halloween, that is never fun.
    Before Halloween, talk it through with someone you trust." `yr/yr`.
15. Sample, not ticked: "My brother finally finished his degree" -> "Took him a while, huh? Bet your mom's thrilled."
    `yr/yr`.

## Causes, read by hand

- **t3 misses (46; 25 read):** the frame copies the wrong word. On feelings lines with no thing it copies a function
  or feeling word ("What's up with the lately?", "the everyone", "the myself", "the scream"); on two-thing lines it
  asks about the first half ("How'd the oil change go?", "How'd the doctor go?") -- rule 12 off; on not/but lines it
  asks after the thing the person did not do ("What's up with the gym?"). The reaction is rarely the miss.
- **t2 lands (163; 25 read):** a reaction narrower than mood ("Not cool.", "Mixed bag.", "Thrilling.") plus a question
  that fits any event of the kind ("What's the plan?", "Big job?", "How long's that been going on?"). Rule 6 counts
  the reaction, and the question cannot be wrong about a thing it never names.
- **m3 on, his pick off (9 of 9 read):** shortening removed what he got wrong. His picks keep the thing and then add a
  wrong second clause (advice for the wrong event, "one of my favorite places"); m3 keeps the reaction and the thing
  and stops.
- **His pick on, m3 off (8 of 8 read):** the frame asked after the wrong thing ("What happened with your cousin?",
  "Where's your lunch?") or after nothing ("What happened with that?" to boredom), where his reply's advice or
  feeling fit. m2's generic question landed on 3 of the 8.
- **`yr` by source:** his picks 14 / 15, deck gold 48 / 48, samples not ticked 5 / 4 (the teasing, the shared past,
  the guess), t3 0 / 8 (reader two's "What's up with the [word]?"), t2 1 / 1, the others 0. No owner-ticked reply was
  marked `r` or `n` by either reader.
- **t1:** both readers put a bare reaction off the page as mood alone (READING rule 6) unless it carries more than mood
  ("Not cool.", "Phew.", "Mixed bag.", "Thrilling."). Row 6 held by that rule, not by a reading of the lines.

## What this says about the builds

What is measured, per design; which to build is the owner's call.

- **V1, voice pools on the generator's worlds.** Supported: replies in the voice read human (m2 / m3 `h` 163-167 of
  180) and, built from his read, do not lose the page (14-28 against 13). The generic-question shape is the one that
  lands (m2 28 against m3 14; t2 163 against t3 133). Not supported: any gain in understanding -- on his 65 admission
  lines every shape is at 2. Today's QUESTIONS slots are 3 wide at the median; the voice needs 200-300 reactions and
  180-270 questions, contractions on his side (guard 57, ~18 new pieces), and the reviewer's objections 4-5 (the
  neighbour, the stock gate) are not tested here.
- **V2, written lines with composed replies.** Supported: a composed reaction plus generic question reads good on 91%
  of fresh lines when the reaction is picked right. Not settled: whether a model trained on them picks it right (count
  6: 41-51% of his picks on all-whole lines are a misread), and objection 7 (a few thousand lines is a list).
- **V3, written pairs.** t4 reads 179 of 180: the ceiling of the writer, not of a model.
- **The reviewer's fourth design (rewrite his side mechanically).** Supported in direction: what shortening does is
  m3's row -- page held (14 against 13), human up (163 against 1), and the 9 rows it turned were his wrong second
  clauses cut. Not measured: a mechanical rewrite of the deck itself, or a trained model on one.

## Also found

- **The tidier turns a possessive into "is":** `tidy("my sister's dog can't sleep")` = "My sister is dog cannot sleep."
  (`scripts/wordfirst_typed.py`, ENDINGS' `'s` -> " is"). Not fixed.
- The deck's own gold replies read `h` on 8 of 60 and on the page on 54: the deck's robot sound is in its gold, not
  only in his decode.

## What it does not settle

- **One model wrote and read everything:** both writers, the reviewer and both readers are the same model, and so is
  the third look; the owner's ticks are the only human reading here (30 of 30 `h`).
- **An oracle picked the reactions** in t1-t4; m2 / m3 bound the other end with a writer reading his pick, not a model.
- **No training was run.** Nothing here says a 1M model trained on the voice would read the line better or worse.
- Row 8's band was set against finding 381's 18%; the reading rules on this sheet put his own picks at 7%.

## Reproduce

    python scripts/probe_wordfirst_voice.py counts     # Part A from disk, about a minute
    python scripts/probe_wordfirst_voice.py sheet      # the blind sheet (refuses over filled labels)
    python scripts/probe_wordfirst_voice.py disagree   # 40 page disagreements, sources hidden, for the third look
    python scripts/probe_wordfirst_voice.py read       # agreement, grids, rows, the call, 381's labels beside

Files (committed): `evals/results/wordfirst_voice__counts.txt`, `__his_picks.json`, `__tiers.json`,
`__tiers_model.json`, `__lists.md`, `__nofit.json`, `__blind.txt`, `__blind_key.json`, `__blind_labels_one.txt`,
`__blind_labels_two.txt`, `__blind_labels_third.txt`, `__blind_disagree.txt`, `__blind_read.txt`, `__blind_read.json`.

**Cost:** 2026-12-08 by the machine's clock, CPU only, no training. The reviewer about 2 minutes; writer one about 5,
writer two about 3; counts and sheet 22:19 to 22:26 (7 minutes, about 45 calls); two readers about 4 minutes each;
this read, the third look and this finding 22:31 to 22:36 (about 5 minutes as the clock reads it, about 30 calls).
