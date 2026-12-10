# Everyday verbs are learned, and not felt on stranger lines

**Full result:** 148 everyday verbs ("mopped", "baked", "misplaced", "aced", "picked up" ...) were attached to the deck verb whose event they mean and the things they take, and trained as the deck's own lines with the verb said the new way -- the rule's own reply, an echo saying the user's verb (`WF_VERBS=1`, deck `verbs1_p25`, over chat2's stack). Two seeds at 10,748 steps beside finding 373's chat2 runs. On held-back lines in (verb, rule, thing) cells never trained, he answers in-world on 443 of 443 at both seeds (chat2: 77% and 62%) and keeps the user's thing on 84% (chat2: 56% and 44%) -- the words are learned. An unknown doing word in those same deck-shaped lines is admitted on only 68% and 54% (pre-registered at least 90%: failed; chat2 62% and 78%), so the call by the rule is **Not learned**. On stranger lines nothing moved: sheet C (60 lines as people type them) 23 of 120 on the same page against chat2's 24, sheet B 28 against chat2's 33 on the same sheet, sheet A's home ground 86 against 84 and its other seven situations 217 against 245; only 5 sheet lines had their one spelt word made whole, and verbs1 was on the same page on 0 of 10 replies to them. The vocabulary moved little -- sheet C lines all in whole words 24 to 27 of 60 -- because people's lines are spelt on nouns and feelings as much as on verbs. Best of five on sheet C (the coordinator's named extra) lifted verbs1 from 23 to 30 of 120 and halved garble (55 to 26).

## What was read

- **Deck** (commit 207a1f47): `scripts/wfgen/verbs.py`. Part A, pass 0 of `chat2_p25`: the deck's user lines say **59 doing verbs**, one a kind of event, each over 1-19 rules and 20-1,412 frames (`verbs.py table`); 148 new verbs attach to 37 of them (clean 15, cook 12, fix 11, eat 10, buy 9, finish 9, find 7, break 6, visit 6, plan 5, wash / see / watch / send / write 4, and 1-3 each for 22 more). 36,801 verb rows (1,471-1,473 a pass; 149-250 a verb, median 250), 2.7% of 1,357,714 blocks; `verbs1_p25` less its verb rows is `chat2_p25` less 745 K1 rows and 707 near pairs (the K1 rows that drew one of 12 adopted REAL_V words), block for block in order. Tokenizer `wordfirst_verbs1` = `wordfirst_chat2` + 686 pieces; every verb-form word train.txt holds is whole. 0 sheet A, B or C lines in train.txt. Guard 62's note: "wrapped" ("wrap up") and the invented stem "flunk" stay K1 words too (130 and 2 K1 rows) -- found after the build (probe only -- not on disk: the deck).
- **Mechanism, and why not the reply route.** A verbs row is a deck line of the same pass whose verb is the source verb and whose thing the new verb takes, every verb use of the source verb swapped for the new verb's same form in the user's line and his reply (nouns and adjectives left: "a clean kitchen"). `Facts.rule()` resolves a rule from the book's verb, so a verb outside the book has no rule, and adding verbs to the book would add scenes and move the deck. The swap keeps the scene, the rule and the composed reply.
- **Quick sheets before the build:** 90 read, 75 labelled 68 clean / 7 awkward / 0 wrong, fixes, 75 more 73 / 2 / 0 (`wordfirst_verbs1__quick*`, `wordfirst_verbs1b__quick*`). Dropped for meaning: "dent" (a dented van is not a van that will not drive), "chip" and "fumble" (the break and drop replies speak of pieces and a lost thing), "travel" on visit lines, "spot" asked of him; "fret" never as "what is fretting you".
- **Runs.** `nano1m_wordfirst_verbs1p25_8x128` and `_seed2`, 10,748 steps (the mix is 46,412,180 train tokens, 1.2354 times the control's, so a scene line gets the control's visits), pre-registered at 06d243b2; 136 s and 121 s of card through the lock, not contended; val 0.9076 and 0.9024 (another deck).
- **One reader**, blind, finding 373's rule (an admission that names the word he has to spell is on the same page, flagged `u`; for answers_both, the first thing alone is not on the same page).

## The raw read, first

Forty-one lines of the agent's own to `nano1m_wordfirst_verbs1p25_8x128` (`wordfirst_talk.py --run`, the default decode):

- "I mopped the kitchen floor." -> "Oh, you opening up! That is great to hear. A clean floor is such a nice place to sit." Beside it "I cleaned the kitchen floor." -> "Oh good, a clean floor makes the whole house look tidy."
- "I vacuumed my bedroom." -> "Ooh, nice, a clean bedroom makes the whole house feel bigger." "I swept the porch this morning." -> "Oh wow, a clean porch is such a nice happy thing to have."
- "I misplaced my keys again." -> "For the keys, check the floor of the car, it is worth one more look." (the lost-keys reply)
- "I aced my math test." -> "That is the best news, you aced your math test." "I flunked my history quiz." -> "Failing your history exam is really hard, and I am sorry." "I bombed the interview." -> "Failing the interview is the worst, I am so sorry."
- "I called off the party." -> "Oh yay, you called off the party, how lovely." (cancel's glad reply; the deck's own tone)
- "I tracked down my wallet." -> "Ooh, you breathe across your wallet, nice." "I repaired my bike." -> "Oh, you tuned your bike, how lovely." "I rehearsed my speech." -> "Oh, you scribble your speech, got it."
- "I zorbled my lamp." -> "Ah, I have not learned zorbled yet." "I donated my old jacket." -> "I could not tell you what donated means." "I scrubbed the bathtub." -> "Okay, I do not quite get batchtub." (the thing is spelt)

What the plain text says: the event is read -- every trained verb drew its rule's reply, the thing kept -- and when he echoes the action he often writes **another trained verb** ("tuned", "scribble", "breathe across"): the slot "you ___ your {thing}" now holds 148 verbs, and he picks among them loosely. Unknown verbs are still admitted when the line is short.

## Counted columns (greedy, `probe_wordfirst_chat.py --arm verbs1`)

The classifier's not-understood flag agreed with a hand read on 71 of 72 replies (`wordfirst_verbs1__handcheck.txt`; the miss: "I cannot do that one, sorry." to "Play a game with me." -- a decline, unflagged); floor 0 of 20,000 control replies and 0 of 36,801 trained verbs replies.

| column | chat2 s1337 | chat2 s2 | verbs1 s1337 | verbs1 s2 |
|---|---|---|---|---|
| trained verb, held cell: in-world, no admission (443) | 77.2% | 61.9% | **100.0%** | **100.0%** |
| trained verb, held cell: thing kept | 56.4% | 44.2% | 84.0% | 84.0% |
| trained verb, held cell: says the user's verb | 14.7% | 22.1% | 19.0% | 19.4% |
| unknown doing word, same deck frames: admitted (240) | 62.1% | 77.5% | 67.9% | 54.2% |
| K1 held (K1's own frames): not understood | 97.9% | 97.6% | 96.0% | 90.8% |
| K1 held real words / invented | 96.7 / 99.0% | 97.2 / 98.0% | 94.4 / 97.5% | 83.9 / 97.0% |
| K2 / K3 / K5 held not understood | 92.8 / 89.2 / 68.5% | 94.8 / 92.5 / 85.2% | 71.2 / 84.2 / 59.2% | 90.0 / 66.0 / 70.8% |
| FEEL trained word, held frame, in-world naming it | 98.5% | 97.0% | 100.0% | 99.0% |
| false fallback, 3,996 held-back scene lines | 0 | 2 | 0 | 2 |
| thing kept, held-back scene lines | 88.5% | 91.2% | 89.2% | 93.4% |
| chat held right family (90) | 77.8% | 82.2% | 85.6% | 84.4% |
| k3near admission (150) | 0 | 0 | 0 | 0 |

"Says the user's verb" counts any form of the verb in the reply, and chat2 scores 15-22% on verbs it never saw (it copies spelt words): the column does not separate the arms.

## Coverage (no model, `probe_wordfirst_situations.py coverage`)

Lines whose every word is a whole piece: sheet A (180) 104 / 124 / 126 under `wordfirst_casual1` / `wordfirst_chat2` / `wordfirst_verbs1`; sheet B (60) 40 / 40 / 41; sheet C (60) 19 / 24 / 27. Lines whose single spelt word under chat2 is whole under verbs1: 1 on A, 1 on B, 3 on C.

## Sheet C, blind (60 home-ground lines as people type them; 480 replies, one default reply a line a run, best of five as a seventh and eighth column; `evals/results/wordfirst_situations_c__blind_verbs1*`)

| situation (12 lines, replies on the same page) | control s1337 | control s2 | chat2 s1337 | chat2 s2 | verbs1 s1337 | verbs1 s2 | verbs1 + best of five s1337 | s2 |
|---|---|---|---|---|---|---|---|---|
| home | 0 | 0 | 1 | 1 | 1 | 1 | 2 | 4 |
| feelings | 1 | 1 | 6 | 6 | 6 | 7 | 7 | 7 |
| other_people | 3 | 2 | 2 | 2 | 2 | 1 | 1 | 1 |
| not_but | 1 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| two_things | 2 | 2 | 3 | 2 | 3 | 1 | 4 | 3 |
| **all (60)** | 7 | 6 | 12 | 12 | 13 | 10 | 15 | 15 |
| garbled | 24 | 30 | 21 | 24 | 29 | 26 | 14 | 12 |

Pooled pair: control 13, chat2 24, verbs1 23, verbs1 + best of five 30 of 120. Home ground as typed is a wall at every arm: 2 of 24 home replies on the same page for chat2 and verbs1 alike; the lines are spelt on words nobody chose for him ("garlic bread", "pantry", "heater", "toilet paper") and on shapes.

## Sheet B, blind (chat2 x2 beside verbs1 x2, 240 replies; `wordfirst_situations_b__blind_verbs1*`)

Same page of 60 a run: chat2 18 and 15, verbs1 14 and 14 -- 33 against 28 (finding 373 read chat2 at 38 on a sheet with the control and chat1 beside it; one reader, another sitting). By situation, pooled pair chat2 / verbs1: home 7 / 6, feelings 11 / 15, other_people 3 / 3, not_but 7 / 3, two_things 5 / 1. The one sheet B line made whole ("i mopped the floors after lunch") drew a garble at both verbs1 runs ("Ah, okay, you opening all day, how nice.").

## Sheet A, blind (chat2 x2 beside verbs1 x2, 1,408 replies; `wordfirst_situations__blind_verbs1*`)

| situation (15 lines, 60 replies a pair) | chat2 s1337 | chat2 s2 | verbs1 s1337 | verbs1 s2 |
|---|---|---|---|---|
| home | 11 | 8 | 13 | 13 |
| feelings | 15 | 16 | 17 | 17 |
| other_people | 6 | 7 | 8 | 4 |
| not_but | 7 | 1 | 4 | 5 |
| two_things | 7 | 6 | 3 | 2 |
| world_questions | 22 | 22 | 13 | 16 |
| greetings | 24 | 24 | 26 | 25 |
| about_him | 20 | 14 | 15 | 9 |
| short_answers | 14 | 15 | 11 | 14 |
| follow_ups | 22 | 11 | 19 | 14 |
| open_talk | 14 | 13 | 11 | 15 |
| odd_input | 16 | 14 | 17 | 12 |
| **all (352 a run)** | 178 | 151 | 157 | 146 |

Home ground (five situations, 300 a pair): chat2 84, verbs1 86 (finding 373 read chat2 at 98 on its own sitting). Other seven (420 a pair): chat2 245, verbs1 217 -- 28 under, most of it world questions (44 to 29) and about him (34 to 24). Admissions over the whole sheet (`u` flags, on or off the page): chat2 144 and 147, verbs1 137 and 111 of 352.

## Predictions (pre-registered in `configs/nano1m_wordfirst_verbs1p25_8x128.py`, committed at 06d243b2 before either run)

| # | prediction (odds) | measured | |
|---|---|---|---|
| 1 | trained verbs, held cells: in-world on at least 90%, thing kept on at least 80% (70%) | 100.0 / 100.0%; 84.0 / 84.0% | **held** |
| 2 | unknown doing words in the same frames admitted on at least 90% (70%) | 67.9 / 54.2% (K1's own frames 96.0 / 90.8%) | **failed** |
| 3 | sheet C all-whole lines up at least 10 points chat2 -> verbs1 (50%) | 24 -> 27 of 60 (+5) | **failed** |
| 4 | sheet C: verbs1 at least 8 more of 120 than chat2 (50%) | 23 against 24 | **failed** |
| 5 | sheet B: verbs1 at least 5 more of 120 than chat2 (45%) | 28 against 33 (same sheet) | **failed** |
| 6 | sheet A: home ground within 10 of chat2, other seven at most 15 under (65%) | 86 / 84; 217 / 245 (28 under) | **failed** |
| 7 | lines whose one spelt word became whole: on the same page on at least 40% (55%) | 0 of 10 (5 lines, A 1, B 1, C 3) | **failed** |
| 8 | false fallback on held-back lines at most 0.1% (80%) | 0 and 2 of 3,996 (0.05%) | **held** |
| 9 | (agent) says the user's verb on at least 40% of held-cell replies (60%) | 19.0 / 19.4% | **failed** |
| 10 | (agent) K1's held real doing words admitted less than invented (55%) | 94.4 < 97.5, 83.9 < 97.0 | **held** |
| 11 | (agent) sheet C under half on the same page for every arm (80%) | at most 15 of 60 | **held** |
| 12 | (coordinator's named extra, not in the call) best of five at least 6 more of 120 than verbs1 single and a third fewer garbled (50%) | 30 against 23; garbled 26 against 55 | **held** |

**The call: Not learned** -- row 1 held and row 2 failed, which the rule reads as "Not learned" (and neither row 4 nor row 5 held). Read with the columns, the words are learned on the deck's own shapes and do not reach a stranger's line.

**Causes for the failed rows.** Row 2: the 240 unknown-word lines are deck-shaped scene lines ("Yesterday, I pimkured my medical bill.") -- a shape K1 never trains (K1's own frames still read 96 / 91%), and chat2 admits there only 62 / 78% too; the column measures how far the not-understood lesson reaches past K1's short frames, and 148 verbs in those shapes pushed his read toward "a verb I know" (seed 2 fell most). Row 3: of sheet C's 33 lines with a spelt word under chat2, 30 stay spelt -- nouns, feelings, places and capitals (`coverage`'s count, not read word by word, by design). Rows 4-7: almost no stranger line had a verb as its only obstacle (5 lines in 300); where the verbs help, the line still fails on the second wall (another person, "not", two things) or on the thing; and on sheet A he admits world questions less (44 to 29 on the same page): 36,801 rows of "a doing word you know" thinned the not-understood lesson the way row 2 shows. Row 9: he echoes a verb, but from the 148, chosen loosely -- the raw read's "you tuned your bike".

## What it says

A new everyday verb attached to an existing rule is learned at this size, in under three weeks of the deck's own exchanges a verb: 250 uses and he answers it like the deck verb, thing and all, in cells he never saw. What it does not buy is the stranger: the walls on sheet C are things and shapes, not verbs, and the verb rows cost some of the "I do not know" lesson on lines that look like the deck. The verb echo is the soft spot -- one slot, 148 candidates, picked loosely.

## What it does not settle

One reader; one sitting each for A, B and C; sheets A and B read before, and chat2 relabelled here lower than finding 373 read it (sheet A home 84 against 98, sheet B 33 against 38) -- the comparisons above are within one sitting. The verbs were an agent's sense of everyday English, not a count of what the owner types. Whether a thing-noun round (the words sheet C is spelt on) would move sheet C is not read here.

## Addendum, the same day: where the loss outside his world sits

The owner asked why added lines would hurt. Split of the counted column above (the 1,979 held not-understood lines, greedy, the same classifier, so each rate is a bound and the contrast is the reading), by whether the user's line holds a word the verbs round made a whole piece in any capital form -- "got", "come", "taste", "deep" carry 108 of the 115 such K2 / K3 lines (probe only -- not on disk: recomputed from the local `wordfirst_verbs1__replies.json`):

| held lines, share answered "not understood" | chat2 s1337 | verbs1 s1337 | chat2 s2 | verbs1 s2 |
|---|---|---|---|---|
| K3 fragments holding such a word (21; "We got it on Monday.") | 76% | **24%** | 100% | **10%** |
| K3 fragments without one (379) | 90% | 88% | 92% | 69% |
| K2 world questions holding such a word (68; "Where does snow come from?", "How deep is the sea?") | 99% | **49%** | 72% | 56% |
| K2 world questions without one (332) | 92% | 76% | 99% | 97% |
| K5 requests without one (374) | 66% | 56% | 84% | 69% |
| K1 unknown words without one (371) | 98% | 96% | 98% | 91% |

Two things are in it. **A word-level cheap route:** the verbs rows say each new verb about 250 times, always in a line the deck answers; the same words sit in the not-understood frames, and there the admission falls by half or more on both seeds. The build's collision check compared whole lines, not the words a family teaches as "answer" against the words the not-understood frames hold. **A wobble that two seeds cannot separate from an effect:** on lines with no such word the rates still move 2-23 points, a different family on each seed, and chat2's own two seeds differ by up to 27 points on these cells (K5 66 / 84%, K2 with such a word 99 / 72%). Each not-understood kind is under 1% of the deck. The verbs were not new kinds of line: a verbs row is a deck line with one word swapped, so it adds a word and no sentence shape, which is also why the held cells read 100% and sheet C does not move. Finding 376 re-read the "got" cell on three chat2 seeds -- 74 / 100 / 0% -- so that cell is seed noise, while "deep", "taste" and "come" stand (Part 0's count flags those three and not "got").

## Reproduce

```
WF_JOINTS=few WF_GENERAL=2 WF_DETAIL=2 WF_CASUAL=1 WF_CHAT=2 WF_UNKNOWN=2 WF_VERBS=1 python scripts/gen_wordfirst.py build --invented 2000 --invented-fresh 100 --deck-fresh 25 --invented-block-openings --invented-avoid data/wordfirst/inv677/invented.json,data/wordfirst/inv677_s5/invented.json --provenance --out data/wordfirst/verbs1_p25
WF_JOINTS=few WF_GENERAL=2 WF_DETAIL=2 WF_CASUAL=1 WF_CHAT=2 WF_UNKNOWN=2 WF_VERBS=1 python scripts/gen_wordfirst.py vocab-extend --tok wordfirst_verbs1 --base wordfirst_chat2 --out data/wordfirst/verbs1_p25
python scripts/prepare_mix.py --mix configs/mix_wordfirst_verbs1p25.py --tokenizer wordfirst_verbs1
python scripts/gpu.py run --name verbs1p25 python -m corn.train --config configs/nano1m_wordfirst_verbs1p25_8x128.py   # and _seed2
python scripts/probe_wordfirst_chat.py --arm verbs1 decode    # then auto, handcheck
python scripts/probe_wordfirst_situations.py coverage --set c --tok wordfirst_casual1 --tok wordfirst_chat2 --tok wordfirst_verbs1
python scripts/probe_wordfirst_situations.py decode --set c --runs ...   # then sheet / tally / grid --set c --name verbs1; best of five added with wordfirst_talk.best_of at seed 3755
```

**Cost:** 2026-12-08, 15:43 to 17:00 by the machine's clock (~77 min against the coordinator's ~100): two builds (~12 min each; the first misspelt "enrolled"), 257 s of card, about 2,100 replies read blind.
