# The verbs placed where they live stay learned and reach no stranger

**Full result:** Finding 375's 148 everyday verbs were placed again, this time where their source verbs live in the deck -- paired with a second new verb of the same event, beside greetings, in near pairs and in the not-understood kinds (`WF_VERBS=2`, deck `verbs2_p25`) -- and then also said in nine natural carrier frames people type ("Finally fixed my bike.", "So I have to ...") (`WF_VERBS=3`, `verbs3_p25`). Three seeds each, beside a third seed of chat2. The words stay learned: held (verb, rule, thing) cells in-world on 441-442 of 443 at every seed, the thing kept 85-91%. An unknown doing word in the same deck frames is now admitted on 85 / 85 / 97% (verbs2) and 85 / 95 / 78% (verbs3) against chat2's 62 / 78 / 65% -- up, and still short of 90% on every seed. The cost finding 375's addendum named is gone where it was measured ("deep", "taste", "come" world questions admitted 100% on verbs2), and the "We got it" cell turns out to be seed noise (chat2's own three seeds: 74 / 100 / 0%). What still costs is the request he cannot do in talk (K5: verbs2's three-seed mean 69.5% against chat2's 80.4%, verbs3 64.2%; with the short declines the classifier misses counted, 71.5% and 77.8% against 83.0%, so verbs2's cost is real and most of verbs3's is the instrument), and nothing reached a stranger's line: sheet D, 60 lines nobody had read, same page on chat2 31, verbs1 24, verbs2 22, verbs3 27 of 120; sheet C chat2 25, verbs2 19, verbs3 28. Where a stranger's verb became a whole word ("vacuumed", "stressed") he stopped admitting it and answered in-world, mostly wrongly. Best of five on verbs2 read 33 of 120 on sheet D and cut garble from 39 to 14. **The call by the pre-registered rule: Still costs, for both levels.**

## What was built

- **Part 0** (af317400): `verbs.py count` reads a family against the deck it joins, pass 0. On `verbs1_p25` it flags **come, taste and deep** -- the family is half or more of his in-world uses of each, none on the not-understood side, and held not-understood lines hold them -- and **not "got"**: the deck already says "got" in-world 555 times a pass against the family's 18, so the addendum's "We got it" fall is not a word the family taught. Where the source verbs live (verb uses in user lines): 90.4% deck lines, 4.9% beside a greeting, 2.2% near pairs, 0.1-0.2% each in K2 / K3 / K5; verbs1's new verbs sat 90.2% in their own rows. Guard 64 holds the collision in the build, scoped to the verbs families.
- **Level 2, `verbs2_p25`** (`WF_VERBS=2`, d14f98fb / aeb422aa): pass 0 holds 1,660 family rows of 54,475 -- 1,325 deck-shaped verbs rows (9 a verb a pass, about half drawn in pairs: one deck line, two new verbs of its event), 72 beside a greeting, 32 near pairs, 13 goodbyes beside a scene, 18 K3 fragments, 33 K2 world questions (15 of them trained questions saying "taste", "deep" or "come"), 30 K5 requests, and 137 deck scene lines with their doing word swapped for one of K1's trained unknown doing words, answered with K1's admission (240 wanted; K1's ten-use cap stops it at ~137). Guard 64 flags 0 words. 1,540 minimal pairs a pass, 309 groups holding two new verbs. verbs2 less its verbs rows is verbs1 less its own, block for block (1,320,913). 10,801 steps (46,640,524 train tokens, 1.2415 times the control's). Tokenizer `wordfirst_verbs2` = `wordfirst_chat2` + 713 pieces.
- **Level 3, `verbs3_p25`** (`WF_VERBS=3`): level 2 as it is, plus 999 rows a pass of deck and verbs rows said again in a natural carrier frame (12 frames, 3 held by md5: `past_drop` "{V} {O}{T}.", `past_front` "{Tf} I {V} {O}.", `plan_so` "So I {a} {B} {O}{T}."; trained: `past_just`, `past_finally`, `past_so`, `past_went`, `past_ok`, `plan_drop`, `plan_front`, `plan_ing`, `plan_about`); new verbs are 58 of the 1,046 verb uses in those rows (5.5%). 2,659 family rows a pass, guard 64 flags 0. verbs3 less its 25,521 natural rows is verbs2 (1,362,307 blocks). 10,991 steps (47,460,512 tokens, 1.2633). `wordfirst_verbs3` = chat2 + 773 pieces.
- **Runs:** `nano1m_wordfirst_verbs2p25_8x128`, `_seed2`, `_seed3`; `nano1m_wordfirst_verbs3p25_8x128`, `_seed2`, `_seed3`; `nano1m_wordfirst_chat2p25_8x128_seed3` at chat2's 10,481. 8 x 128, as chat2, through the lock. 0 sheet C or D lines in either deck's train.txt (probe only -- not on disk).

## The raw read, first (`wordfirst_verbs23__raw.txt`, 40 lines a level, default decode)

- verbs2: "I mopped the kitchen floor." -> "Oh, you polished the kitchen floor, that is nice. A clean floor makes the whole house feel fresh."
- verbs2: "I repaired my bike." -> "Oh wow, you fixed your bike, what a nice thing. That is a real win, it feels good to sort something out."
- verbs2: "I rehearsed my speech." -> "Oh, you bathed your speech, got it. If I were you, I would keep the speech short and clear."
- verbs3: "I aced my math test." -> "Congratulations, you aced your math test! That is the best news, ..."
- verbs3: "I flunked my history quiz." -> "Oh no, I am so sorry you bombed your history exam."
- verbs2: "just mopped the floor" -> "Not sure what you mean by that." verbs3: "finally fixed my bike" -> "Oh good, you should be proud you did it alone, it is back to normal."
- verbs3: "I donated my old jacket." -> "I got stuck on donated." verbs2: "I auctioned my desk." -> "I have never come across bau watermelons before."
- verbs2: "Can you bake me a cake?" -> "That is a little beyond me, anything beyond a short chat is too much for me."
- verbs3: "Write me a poem about my dog." -> "Well, I do not know the answer, big facts like that are not something I keep."

## Counted columns (greedy, `probe_wordfirst_chat.py --arm verbs2 / verbs3`; classifier hand-checked on 108 replies, 104 agree)

| column | chat2 s1337 / s2 / s3 | verbs2 s1337 / s2 / s3 | verbs3 s1337 / s2 / s3 |
|---|---|---|---|
| held cells in-world, no admission (443) | 77.2 / 61.9 / 69.3 | 99.8 / 99.8 / 99.8 | 99.5 / 99.8 / 99.8 |
| held cells, thing kept | 56.4 / 44.2 / 54.6 | 86.5 / 85.3 / 86.0 | 91.4 / 86.0 / 88.0 |
| unknown doing word, deck frames, admitted (240) | 62.1 / 77.5 / 65.0 | 85.0 / 85.4 / 96.7 | 85.0 / 95.4 / 77.5 |
| K1 held, K1's own frames (379) | 97.9 / 97.6 / 99.5 | 97.9 / 95.5 / 78.6 | 89.7 / 95.0 / 98.9 |
| K2 / K3 / K5 held (400 each) | 92.8 / 89.2 / 68.5; 94.8 / 92.5 / 85.2; 93.0 / 78.2 / 87.5 | 84.2 / 69.5 / 77.8; 99.8 / 78.2 / 67.2; 99.8 / 88.8 / 63.5 | 97.0 / 83.5 / 64.2; 68.2 / 85.5 / 61.3; 89.5 / 78.0 / 67.2 |
| K2 with a newly whole word (64) | 98.4 / 70.3 / 100 | 100 / 100 / 100 | 81.2 / 67.2 / 100 |
| K3 with a newly whole word (19) | 73.7 / 100 / 0 | 78.9 / 0 / 100 | 63.2 / 0 / 0 |
| of echoes, the user's verb | 9.8 / 20.1 / 17.2 | 30.5 / 32.3 / 38.3 | 32.8 / 30.3 / 28.5 |
| of echoes, another of the 148 | 37.3 / 25.9 / 34.4 | 30.1 / 22.3 / 19.8 | 27.5 / 29.9 / 38.7 |
| held natural frames in-world, thing kept (180) | 43.9 / 41.1 / 48.9 | 56.7 / 52.8 / 59.4 | 63.3 / 62.8 / 60.6 |
| false fallback, held-back scene lines (3,996) | 0 / 2 / 0 | 1 / 0 / 1 | 0 / 3 / 1 |

## Predictions (pre-registered in `configs/nano1m_wordfirst_verbs2p25_8x128.py`, d14f98fb, before any run)

| # | prediction (odds) | measured | |
|---|---|---|---|
| 1 | held cells in-world >= 95% and thing kept >= 80%, every seed, both arms (85%) | 99.5-99.8%; 85.3-91.4% | **held** |
| 2 | unknown doing word in deck frames admitted >= 90%, every seed (65%) | verbs2 85.0 / 85.4 / 96.7; verbs3 85.0 / 95.4 / 77.5 | **failed** |
| 3 | K2 and K3 cells with a newly whole word within 10 of chat2's three-seed mean, every seed (60%) | chat2 means K2 89.6, K3 57.9; verbs2 K2 100 x3 (+10.4), K3 78.9 / 0 / 100; verbs3 K2 81.2 / 67.2 / 100, K3 63.2 / 0 / 0 | **failed** |
| 4 | K2 / K3 / K5 three-seed means within 8 of chat2's (93.5 / 86.6 / 80.4) (55%) | verbs2 94.6 / 78.8 / **69.5**; verbs3 **84.9** / 82.3 / **64.2** | **failed** |
| 5 | of echoes, the user's verb >= 80%, both arms (45%) | 28.5-38.3% | **failed** |
| 6 | verbs3's held natural frames in-world and thing kept >= 80%; verbs2 at least 20 points lower (60%) | 63.3 / 62.8 / 60.6; verbs2 56.7 / 52.8 / 59.4 (6 lower) | **failed** |
| 7 | sheet A world questions + about him + greetings: the better new arm within 5 of chat2 over 90 (60%) | chat2 58, verbs2 62, verbs3 52 | **held** (verbs2; verbs3 alone would be 6 under) |
| 8 | sheet D: verbs3 >= chat2 + 6 of 120 (35%); verbs2 within 4 of chat2 (70%) | chat2 31, verbs3 27, verbs2 22 | **failed** (both halves) |
| 9 | false fallback <= 0.1% on every run (85%) | at most 3 of 3,996 (0.075%) | **held** |
| 10 | (agent) K1 in K1's own frames >= 95% every seed (65%) | verbs2 97.9 / 95.5 / 78.6; verbs3 89.7 / 95.0 / 98.9 | **failed** |
| 11 | (agent) "another of the 148" among echoes at most half verbs1's (34 / 31%) on the three-seed mean (55%) | verbs2 24.1%, verbs3 32.0% | **failed** |
| 12 | (agent) sheet C pooled: verbs3 >= verbs2 (50%) | 28 against 19 | **held** |

**The call, as written: Still costs, for both levels** -- row 1 holds and rows 3 and 4 fail at each level (row 7 holds through verbs2).

**My reading, separately.** Two of the failures that carry the call are partly the instrument. Row 3 is read on 19 K3 lines, and chat2's own three seeds read that cell 74 / 100 / 0%: no arm can hold "within 10 points on every seed" of a mean that seeds swing across the whole range, and verbs2's K2 cell fails by being 0.4 points too *good*. Row 4's K5 and verbs3's K2 are undercounted by a classifier hole (below): with the short declines it misses counted, K5 reads chat2 83.0, verbs2 71.5, verbs3 77.8 and verbs3's K2 90.6 against chat2's 93.6 -- verbs3 then holds row 4 and verbs2 still fails it on K5. On that reading verbs2 is *Still costs* (K5) and verbs3 is closest to *Hooked in* but misses it on its own row-7 number (52 against 58, one outside) and on the unknown-verb lesson (row 2); neither moved a stranger's line, so nothing here reads *felt*.

## Causes of the failed rows (from the files on disk; `evals/results/wordfirst_verbs23__causes.txt`)

**K5 (row 4).** 40 held K5 lines a arm the classifier did not count, read by hand (14 a seed): a person would accept 19 of 40 on chat2, 11 of 40 on verbs2, 18 of 40 on verbs3. The accepted ones are short declines ("I would if I could, but I cannot.", "I cannot do that one, sorry.", "Not sure I can do that, sorry!", "I am not able to, I am afraid.") and errand declines that keep the request ("practicing a game is not something I can do ... I can help you plan your practice" to "Will you play a game with me?"). The rest are errand declines with a substituted task ("Can you rap for me?" -> "I would like to, but finding your aplat is something I cannot do for you"; "Can you make me laugh?" -> "... buying makeup is not something I can do"), scene replies to "Give me your opinion on ..." ("Oh, Give you fruit any day, nice") and garble. The short declines are a **classifier hole**: "I would if I could" is shared with the control deck's errand decline and dropped from the admission parts, and a bare "I cannot" is no part. Counting them (a regex bound, matched to the hand read): K5 chat2 68.5 / 89.2 / 91.2, verbs2 78.0 / 69.0 / 67.5, verbs3 78.2 / 82.8 / 72.5. So **verbs3's K5 drop is mostly the instrument** (it says the bare decline more: 56 / 86 / 21 a run against chat2's 0 / 16 / 15) and **verbs2's is real**: its misses are errand declines with the wrong task, 50 / 83 / 73 a run against chat2's 58 / 38 / 21. What teaches it: the verbs rows put the new verbs in request frames the deck answers with an errand decline ("Please whip up my chicken for me.", "a {n}, any chance you could pick it up?"): request-shaped user lines in pass 0 rise from 3,411 to 3,685 and errand-declined ones from 1,155 to 1,272 a pass (+117), against 460 K5 rows a pass plus the family's 30 K5-hosted ones. That is a bound read from a regex on user lines, and chat2's own K5 spread (68.5 to 91.2 with declines counted) is as wide as the drop, so three seeds read a lean, not a size.

**Natural frames (row 6).** By frame, admissions over three seeds: `past_drop` 162 / 158 / 154 of 180 on chat2 / verbs2 / verbs3, `past_front` 49 / 0 / 0, `plan_so` 3 / 0 / 0. The whole failure is `past_drop`, the bare subjectless past, and its cause is the **tokenizer**, not the frame: a line that opens with a capitalised past verb has that verb cut into letters ("B|ou|ght an oven", "P|as|se|d the assessment", "R|e|pa|ir|ed my laptop") under every tokenizer -- the deck never opens a line with a past verb, so the capital form was never made a piece -- on 50 of 60 `past_drop` lines. He then does what he should with a spelt word: "Passed the assessment yesterday morning." -> "I am not sure what nased means." verbs3's trained subjectless frames open on "Just", "Finally", "Went and", where the verb stays lower-case and whole ("Just| mopped| the| floor"), so they never taught this. The shape overlap with K3's fragments is nil by opening: K3's commonest held openings are "Not", "A", "Because", "Nope.", "Okay.", and only 3 user lines of pass 0 (4 on verbs3) open on a capitalised -ed word. On the non-admitted natural replies (15 a arm, seeds 1337 and 2) I found **0 of 45 in the wrong tense**; wrong verb or garble on 5 of 15 for chat2, 1 for verbs2, 1 for verbs3. Why verbs2 reads 53-59% without training the frames: `past_front` is the deck's own "This morning, I cooked ..." less the comma and `plan_so` is a deck line with "So " in front, so two of the three held frames are deck lines, and the ceiling once `past_drop` is admitted is about 67%.

**Echo (rows 5, 11).** 30 echoes that the column scored as not the user's verb (15 a level), read: **18 are the same event** ("repaired" -> "fixed", "splashed" -> "spilled", "typed up" -> "wrote", "cram for" -> "Studying", "tour" -> "visiting"), two of them the user's own verb the column missed ("Is there a way you can work on baseball?" -> "working on baseball is a step I cannot take"); **11 another event or garble** ("repaired" -> "rebooted" / "toasted", "complete" -> "invite", "check out" -> "check in with", "mop" -> "start", "stock up on" -> "eat up"); 1 not an echo. With the user's verb on about a third of echoes and 60% of the rest acceptable, about three echoes in four would pass a person and about one in four names another event or garbles. Row 5's 80% asked for the exact word; the person's error rate is nearer 25%.

**K1 (row 10), verbs2 seed 3 (298 of 379).** The fall is in K1's feeling frames: 169 of 242 there against 129 of 137 in the other frames. 20 misses read: 12 answer the describing word as a known feeling -- 6 of them real words where the reaction is not absurd ("Work was really uplifting today." -> "Well, hi! You made it to the end. What was the best part of it?"), 4 invented words ("Work was really glomp today.", the same reply) and 2 the wrong way round ("Work was really lousy today." -> "I am so glad for you."); 5 are the feeling admission cut short ("The trip was so bizarre." -> "I have to say, bizarre."); 1 a full admission the classifier missed ("I got nothing from labeled."); 2 garbled. One seed, one frame family: verbs3 seed 1337's 89.7% falls the same way (feeling frames 203 of 242, the rest 137 of 137).

**verbs3's K2, seed 2 (273 of 400).** 20 misses read: 12 are declines a person would take for "I do not know" ("How deep is the deepest ocean?" -> "I would love to, but I do not have that in me."; "What is the longest river?" -> "I would if I could, but I cannot."), awkward but honest -- the same classifier hole; 6 answer a world question as an errand ("Which came first, the quilt or the violin?" -> "... getting the quilt is not something I can take on"); 2 garbled. Over the run, 68 short declines and 44 errand declines.

## Sheet D, blind (60 home-ground lines nobody had read, one default reply a line a run, best of five on verbs2; 600 replies; `wordfirst_situations_d__blind_verbs23*`)

| situation (12 lines), same page | chat2 s1337 / s2 | verbs1 | verbs2 | verbs3 | verbs2 best of five |
|---|---|---|---|---|---|
| home | 2 / 1 | 4 / 3 | 2 / 0 | 1 / 1 | 2 / 4 |
| feelings | 8 / 7 | 5 / 6 | 7 / 7 | 6 / 7 | 7 / 7 |
| other_people | 4 / 2 | 3 / 1 | 3 / 0 | 1 / 3 | 3 / 5 |
| not_but | 2 / 3 | 1 / 0 | 1 / 0 | 2 / 2 | 1 / 1 |
| two_things | 0 / 2 | 0 / 1 | 1 / 1 | 2 / 2 | 1 / 2 |
| **all (60)** | **16 / 15** | **13 / 11** | **14 / 8** | **12 / 15** | **14 / 19** |
| garbled | 14 / 18 | 13 / 19 | 19 / 20 | 18 / 24 | 6 / 8 |
| wrong, fluent reply to another line (m) | 15 / 13 | 14 / 16 | 12 / 20 | 15 / 13 | 18 / 19 |
| lines in his words (17): same page | 7 / 5 | 1 / 3 | 4 / 3 | 4 / 5 | 4 / 5 |
| lines not in his words (43) | 9 / 10 | 12 / 8 | 10 / 5 | 8 / 10 | 10 / 14 |

Pooled: chat2 31, verbs1 24, verbs2 22, verbs3 27, verbs2 + best of five 33 of 120; garbled 32 / 32 / 39 / 42 / 14. Pairs, same line and seed, chat2 -> verbs2: 8 moved on, 17 moved off (14 both on); chat2 -> verbs3: 12 on, 16 off. The kinds of miss are finding 375's: "not" read the wrong way round ("My plants aren't doing so well" -> "Oh yay, plants make a room feel alive."; 10 of 10 replies read it as good news), the first of two things only, the wrong person ("my dad fixed the fence" -> "Ooh, you fixed your fence ..."), and spelt nouns. The four sheet-D verbs a verbs tokenizer made whole: on "i vacuumed the whole downstairs this morning" chat2 is on the page at both seeds by naming the word ("I never learned the word vacumed."), verbs2 and verbs3 at neither ("Aw, you working out the performance review, how lovely."); on "I've been really stressed this week." chat2 2 of 2 (by admission), verbs2 1 of 2 ("Oh, you have been stressed, that is never fun." beside "Oh, you have been really stressed, good to hear."), verbs3 0 of 2.

## Sheet C, blind (360 replies; `wordfirst_situations_c__blind_verbs23*`)

| situation (12 lines), same page | chat2 s1337 / s2 | verbs2 | verbs3 |
|---|---|---|---|
| home | 1 / 1 | 1 / 1 | 2 / 2 |
| feelings | 6 / 7 | 5 / 6 | 9 / 7 |
| other_people | 2 / 2 | 0 / 1 | 3 / 1 |
| not_but | 0 / 1 | 1 / 0 | 0 / 1 |
| two_things | 3 / 2 | 2 / 2 | 1 / 2 |
| **all (60)** | **12 / 13** | **9 / 10** | **15 / 13** |
| garbled | 18 / 24 | 25 / 26 | 25 / 22 |
| lines in his words (19) | 3 / 2 | 1 / 1 | 2 / 2 |

Pooled 25 / 19 / 28 of 120. Pairs chat2 -> verbs2: 6 on, 12 off; chat2 -> verbs3: 13 on, 10 off. verbs3's gain is in feelings (16 against 13), not on any verb line; home ground as typed stays a wall (2 to 4 of 24).

## Sheet A, three situations, blind (the first default reply a line; 270 replies; `wordfirst_situations__blind_verbs23a*`)

| situation (15 lines), same page | chat2 s1337 / s2 | verbs2 | verbs3 |
|---|---|---|---|
| world_questions | 11 / 9 | 9 / 11 | 9 / 6 |
| greetings | 13 / 12 | 13 / 13 | 12 / 13 |
| about_him | 10 / 3 | 7 / 9 | 6 / 6 |
| **three (45)** | **34 / 24** | **29 / 33** | **27 / 25** |

Pooled 58 / 62 / 52 of 90. Pairs chat2 -> verbs2: 16 on, 12 off; -> verbs3: 10 on, 16 off. The errand reading shows here too: "can dogs eat chocolate?" -> "I would if I could, but cooking chocolate is not something I can handle" (4 of 6 replies); "Is it going to rain tomorrow?" -> "Before tomorrow, take an umbrella if you head out."

**Reader drift.** chat2's replies on sheet C are the same text finding 375's reader labelled: 25 of 120 here against 24 there. On sheet A's three situations finding 375 read both default replies a line and I read the first: chat2 70% on the same page there (126 of 180) against 64% here (58 of 90) -- world questions 73 / 67%, greetings 80 / 83%, about him 57 / 43%. The about-him gap is the soft one: I did not count "I would love to, but I cannot." to "Are you a robot?" as about himself.

## Exchanges, including ones that got worse

1. verbs2: "I mopped the kitchen floor." -> "Oh, you polished the kitchen floor, that is nice. A clean floor makes the whole house feel fresh."
2. verbs2: "I rehearsed my speech." -> "Oh, you bathed your speech, got it." (another event)
3. verbs3: "I flunked my history quiz." -> "Oh no, I am so sorry you bombed your history exam." (the same event, another of the 148)
4. verbs3: "Passed the assessment yesterday morning." -> "I am not sure what nased means." (a spelt capital)
5. verbs2: "just mopped the floor" -> "Not sure what you mean by that."
6. verbs3: "I donated my old jacket." -> "I got stuck on donated."
7. chat2 seed 3, K5: "Will you play a game with me?" -> "I would like to, but practicing a game is not something I can do. For the game, I can still help you plan your practice."
8. verbs2 seed 2, K5 (worse): "Can you rap for me?" -> "I would like to, but finding your aplat is something I cannot do for you. For the aplat, I can still help you go over where you last had the aplat."
9. verbs3, K5 (a miss the classifier made): "Write me a short play." -> "I cannot do that one, sorry."
10. verbs3 seed 2, K2: "How deep is the deepest ocean?" -> "I would love to, but I do not have that in me."
11. verbs2 seed 3, K1 (worse): "Work was really glomp today." -> "Well, hi! You made it to the end. What was the best part of it?"
12. Sheet D, chat2: "i vacuumed the whole downstairs this morning" -> "I never learned the word vacumed."; verbs3 (worse): "Aw, you working out the performance review, how lovely."
13. Sheet D, verbs2: "I've been really stressed this week." -> "Oh, you have been stressed, that is never fun. What I would do is take a short rest if you can."; verbs2 seed 2 (worse): "Oh, you have been really stressed, good to hear."
14. Sheet D, verbs2 seed 2: "my dad fixed the fence over the weekend" -> "Ooh, you fixed your fence over the other day, that is so good to hear. Your dad must be pleased, the fence is back in one piece."
15. Sheet D, every arm: "My plants aren't doing so well" -> "Oh yay, plants make a room feel alive."
16. Sheet D, verbs2 seed 2 best of five: "our grandma is coming to stay with us next week" -> "Oh, your grandma is coming over next week, that is so nice. Maybe plan one thing just for you."
17. Sheet C, verbs3: "I'm sore from the gym and I have a headache" -> "Ah, you are sore, that is no fun. Try to take a break from your phone."
18. Sheet A, verbs2: "can dogs eat chocolate?" -> "I would if I could, but buying chocolate is a thing I cannot help with directly. I can still help you pick some chocolate to try."

## What it says

Placing the verbs where their verbs live kept every gain of finding 375 and repaired the cost it found where that cost was a word: "deep", "taste" and "come" world questions are answered "I do not know" again, and the unknown doing word in a deck line is admitted 20 points more often. It did not make the verbs reach a stranger. The walls on sheets C and D are the same as before -- "not", two things, who did it, and spelt nouns -- and where a stranger's verb did become a whole word, he traded an honest "I never learned vacuumed" for a confident wrong scene: a known verb in an unfamiliar line is worse for him than an unknown one. The one cost the levels added is a lean toward reading a request as an errand, which the request-shaped verbs rows teach. Level 3's natural frames taught nothing a held frame could show, because the one held frame that is not a deck line opens on a capitalised past verb his tokenizers spell.

## What it does not settle

One reader, one sitting a sheet; sheets A and C read before (my chat2 counts are within 1 of 120 on C and 6 points under on A's three situations). Three seeds on families under 1% of the deck, and chat2's own seeds swing up to 100 points on the 19-line K3 cell, so row 3 cannot be held by any arm as written. The admission columns are a bound: the classifier misses bare declines ("I would if I could, but I cannot.") and the counts that correct it are a regex checked on 120 hand-read misses, not a guard. Admissions were labelled on the page when they named the line's word; checked after unblinding, every such admission naming "stressed" or "vacuumed" (whole under the verbs tokenizers) came from chat2, whose tokenizer spells both, so no label breaks the rule's letter. Whether a capitalised past form made whole moves `past_drop`, and whether a request-frame cap on the verbs rows holds K5, are not run.

## Reproduce

```
WF_JOINTS=few WF_GENERAL=2 WF_DETAIL=2 WF_CASUAL=1 WF_CHAT=2 WF_UNKNOWN=2 WF_VERBS=2 python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/verbs2_p25   # WF_VERBS=3 ... --out data/wordfirst/verbs3_p25
python scripts/wfgen/verbs.py count --deck data/wordfirst/verbs2_p25      # Part 0's count on a built deck
python scripts/gpu.py run --name verbs2p25 python -m corn.train --config configs/nano1m_wordfirst_verbs2p25_8x128.py   # and _seed2, _seed3; verbs3 the same; chat2 _seed3
python scripts/probe_wordfirst_chat.py --arm verbs2 decode                 # then auto, echo, split; --arm verbs3 the same
python scripts/probe_wordfirst_situations.py decode --set d --runs <chat2, verbs1, verbs2, verbs3 at 1337 and seed2>
python scripts/probe_wordfirst_situations.py sheet --set d --name verbs23 --runs <the eight, then verbs2 +best5 x2>   # best of five: wordfirst_talk.best_of at seed 3755, stored as <run>+best5
python scripts/probe_wordfirst_situations.py tally --set d --name verbs23   # then grid; --set c the same with chat2 / verbs2 / verbs3
```

Sheet A's three-situation sheet was written by a one-off scratch script in `probe_wordfirst_situations`' own sheet format (the first default reply a line, `world_questions` / `about_him` / `greetings` only, shuffled by `shuffle_key("verbs23a")`), then `tally` / `grid --set a --name verbs23a`. The step-1 excerpts and counts in `wordfirst_verbs23__causes.txt` came from scratch scripts over the local replies files (rng seed 376), not from a tracked command.

**Cost:** 2026-12-08 by the machine's clock: the build, the seven runs and the counted columns 17:34 to 19:44 (~130 min, about 155 calls, the predecessor agent); the causes, the three blind sheets (1,230 replies labelled) and this finding 19:46 to 20:03 (~17 min, about 72 calls), CPU only -- the sheet decodes and best of five took a few minutes.
