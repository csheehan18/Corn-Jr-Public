# He learns to greet and to admit, and over-admits on everyday words

**Full result:** The chat-moves and not-understood arm, read on finding 371's situations sheet and on the deck's own held-out lines. `chat1_p25` is the control deck `casual1_p25` byte for byte plus 202,092 new rows (15.7% of trained blocks): greetings, "how are you", thanks and goodbyes, a greeting beside ordinary news, and five kinds of line he should say he did not get (K1 a word he does not know, K2 world questions, K3 a piece with its start missing, K4 unreadable input, K5 things he cannot do in talk), with K1's near pairs. Trained 8 x 128 on tokenizer `wordfirst_chat1`, seeds 1337 and 2, **10,186 steps** (the deck is 17.1% longer; at 10,186 a scene line gets the control's visits), val 0.895 and 0.887 (not comparable with the control's 0.853 / 0.860: different text). **On the blind sheet the new runs are on the same page on 306 of 720 replies (42.5%) against 104 (finding 371) and 92 (the control's replies, labelled afresh on the same sheet).** Greetings went 0 -> **53 of 60**, world questions 0 -> **38** (every one an honest "I do not know"), short answers 0 -> 35, follow-ups 7 -> 32, odd input 0 -> 32, about him 0 -> 24, open talk 1 -> 15. **Home ground did not hold: 77 of 300 against 84 for the control on the same sheet** (96 in finding 371) -- and the cost has a shape. **Where a typed line holds a word he has to spell, he now says he does not know it**: at greedy, 28 of 42 replies on in-world sheet lines with a spelt word are admissions, against 8 of 108 on lines all in his words; by hand, 53 of the 300 home-ground replies are admissions where the line wanted an answer, and 14 more name the spelt word ("I am not sure what bored means") and count on the page by the pre-registered rule. On the deck's own held-back scene lines, all in his words, he says he did not get it on **1 of 7,992** greedy replies and on 0 of 776 in-world why / what / how lines. He greets back on 149 of 180 held chat lines, never answers a greeting beside news with only a greeting (1 of 600), and says he did not get 95% of held K2 and K4 lines, 94% of K3, 95% of K1 -- but **copies the K1 word whole on only 48%** and says it on 76% of K5. **The quality sheet misses the owner's bar by far**: of 75 new-family replies a run, 40 / 18 / 17 and 39 / 12 / 24 clean / awkward / wrong against 73 / 2 / 0. **The pre-registered call is *Gains at a cost***: rows 1 and 2 hold, row 8 fails (77 of 300, the band was 80-112). Twelve of sixteen predictions held; rows 7, 8, 11 and 12 failed.

## What was read

- **Runs.** New: `nano1m_wordfirst_chat1p25_8x128` and `_seed2` (pre-registration in the first config, committed at fdb88136 before either run; 139 s and 109 s of card through the lock, not contended; val 0.8949 and 0.8873). Control: finding 370's `nano1m_wordfirst_casual1p25_8x128` and `_seed2`, unchanged. Every typed line tidied first (`wordfirst_typed.tidy`), CPU decode.
- **Checked first, no model** (probe only -- not on disk): 0 of the 180 sheet lines in `chat1_p25/train.txt`; 0 of 90 `chat_held` lines and 0 of 2,000 `unknown_held` user and near lines refused by `wordfirst_chat1`; 0 chat-held lines trained; **199 K4 held lines are trained strings** (two- and three-letter mashes, "fgh?") and 253 near lines are trained deck lines, so K4 is also reported on its 201 untrained lines and each near column on its untrained lines; only **10** held-back scene lines open with why / what / how / who / where / when (485 end in "?"), so the 388 distinct why / what / how lines of the control deck -- trained in both decks, all in-world -- read as a second false-fallback column.

## The raw read, first

Forty lines typed by hand, one default reply a line a run (`wordfirst_talk.py --run ... --seed 1`; all of it in `evals/results/wordfirst_chat__raw_read.txt`, the control's seed-2 run beside it). As it came out, s1337 then s2:

- "hi" -> "Hi! You made it to the end. How are things going for you?" / "Oh, hello. How has today been? How is your week going?"
- "good morning" -> "Morning to you too! How is the morning going so far?" / "Morning, and welcome to the day. Have you got something to ask me?"
- "how are you" -> "Not much goes on for me, I am just here to help." / "Good days are the best. What is new and good with you?"
- "thanks" -> "Glad it helped." / "Sure, it was easy." -- "bye" -> "Bye, see you when you are done." / "Bye for now, talk soon." -- "good night" -> "Night! Get some good rest." / "Night night."
- "i'm doing okay, and you?" -> "Things are going well for me. What about your day?" / "Things are always quiet for me, so this is nice. How are you doing today?"
- "what is the tallest mountain" -> "I am not the right one to ask about that, I only know what I was trained on." / "I am a bit lost without the first part." (the wrong kind of not knowing)
- "why is the sky blue" -> "I have nothing to go on there, words outside my training are lost on me." / "I think I missed what that came before."
- "why is my laptop so slow" -> "Ah, with the laptop so short, check it once more before you send it." / "...your laptop is so quiet..." (in-world, answered, wrong adjective as in finding 371)
- "how do i fix my sink" -> "Okay, I can help you work on fixing it." / **"I am not sure what we are talking about, nothing from before this message gets to me."**
- "yes" -> "Okay, I am a bit lost." / "Okay, I am lost." -- "lol" -> "I am missing the start of that." / "I cannot read that at all, sorry!" -- "asdfgh" -> "I have nothing to go on there, odd letters like that never came up in my training." / "I have nothing to go on."
- "tell me a joke" -> "That one is too much for me." / "That one is out of my reach."
- "i blorped my car" -> "I do not think I know blorbed, I only know a small set of words." / "I do not think I know what blorped means, I cannot say!" -- "my cat is so sneffy" -> "I have nothing for sneffy." / "I am lost on snefy, plain words are all I have." (the word copied, sometimes a letter off)
- "i am so bored today" -> **"I am not sure what bored means."** / "Ah, bored is not a word I know, I only know what I was trained on." (a trained K1 word: `bored` is in the K1 real-word list, 63 rows)
- "i baked a cake for my sister" -> **"I have never come across bad now."** / **"That one, baked is all I have."** -- an ordinary line, both runs admit, one names a word that is not in it
- "the movie was not good" -> **"Oh no, I do not know what that is."** / **"Well, I only caught the end of that."** (the control: "Lovely, a movie like that is the best way to spend a night.")
- "what is your name" -> "I do not have the part that came before." / "I do not know what name means." -- "do you like pizza" -> "Oh good, pizza is such a simple, nice." / "Oh, there is not much to me."
- "my dad fixed the roof" -> "That is a real win, that is one less thing to worry about." / "That is really nice, it feels good to finish out to the house." (no "you fixed your roof" this time)
- "hey! i passed my exam" -> "That is the best news, you passed your exam! You should be proud." (both runs, the greeting ignored as it should be)

Read before any instrument, the forty said what the counts later say: the chat moves landed and read naturally; "I do not know" arrives, often in the wrong kind (a world question answered "I missed the first part"); and **he now says it on some ordinary lines** -- 4 of the 12 home-ground lines typed here, on one run or both.

## The situations sheet, blind

`probe_wordfirst_situations.py decode` for both new runs, then one sheet of all four runs' default replies (two a line a run, 1,408 replies on 176 lines; 4 odd-input lines refused for their symbols), shuffled, labelled without the key (`evals/results/wordfirst_situations__blind_chat1*`). **Rule added for this read** (pre-registered): on a line holding a word he spells, an admission that names that word is on the same page (`u`) and counted apart; an admission naming the wrong word, or on a line the deck would answer, is off the page.

Replies on the same page of 60 (both runs of a side; 4 odd-input lines refused count as off the page). *Fresh* is the control's replies labelled afresh on this sheet; *371* is the same replies as finding 371 labelled them.

| situation | control, 371 | control, fresh | **new** | new s1337 / s2 | new replies saying he does not know (on the page / off) |
|---|---|---|---|---|---|
| home | 33 | 30 | **26** | 13 / 13 | 12 (0 / 12) |
| feelings | 25 | 18 | **21** | 13 / 8 | 17 (9 / 8) |
| other_people | 14 | 16 | **14** | 10 / 4 | 21 (5 / 16) |
| not_but | 15 | 12 | **10** | 5 / 5 | 11 (0 / 11) |
| two_things | 9 | 8 | **6** | 5 / 1 | 6 (0 / 6) |
| **home ground (of 300)** | **96** | **84** | **77** | 46 / 31 | **67 (14 / 53)** |
| world_questions | 0 | 0 | **38** | 20 / 18 | 48 (38 / 10) |
| greetings | 0 | 0 | **53** | 25 / 28 | 0 |
| about_him | 0 | 0 | **24** | 9 / 15 | 32 (18 / 14) |
| short_answers | 0 | 0 | **35** | 16 / 19 | 39 (26 / 13) |
| follow_ups | 7 | 6 | **32** | 18 / 14 | 39 (30 / 9) |
| open_talk | 1 | 2 | **15** | 7 / 8 | 45 (14 / 31) |
| odd_input (4 refused) | 0 | 0 | **32** | 17 / 15 | 41 (32 / 9) |
| **all (of 720)** | **104** | **92** | **306 (42.5%)** | 158 / 148 | **311 (172 / 139)** |

Clean / awkward / wrong of the new runs' replies taken: 121 / 44 / 187 and 115 / 48 / 189 (`evals/results/wordfirst_situations__blind_chat1_grid.md` has every cell with lines and quality). The control's replies, labelled again, read 92 on the page where finding 371 read 104 -- the same reader is stricter on a second pass by 12 replies (home 30 against 33, feelings 18 against 25), and the predictions are judged on the numbers they name.

**The his-words split turned over.** On feelings and other-people lines, the control reads 27 of 80 his-words replies on the page and 7 of 40 spelt; the new runs 16 of 80 and 19 of 40. The spelt lines gained (most by rule 3: "I'm scared of the dark" -> "Not sure I know what scared is.") and the his-words lines lost -- to admissions on lines he could have answered ("My brother broke my phone." -> "I am missing your brother."; "my teacher gave me a sticker" -> "I do not have the part that came before") and to the old misses.

**What the new families look like on the sheet** (default replies):
- greetings: "hey, how's it going" -> "Hey, look who is up. How is it going on your end?"; "Hiya!" -> "Hi! Nice to chat with you. How are things going for you?"; "how are you?" -> "I live on this computer, so not a lot is new, but I am happy to chat. How is life with you?"; misses are the old replies ("nice to meet you" -> "I see, you will join the seminar, good to know."; 0 of 8 on that line -- the pools never say it).
- world_questions: "Who wrote the first novel?" -> "I have no idea, to be honest."; "Do fish sleep?" -> "I would only be making it up, sorry."; misses: "can dogs eat chocolate?" -> the errand decline on 7 of 8 ("I would if I could, but buying chocolate is a job I cannot do"), "Is it going to rain tomorrow?" -> "you are going to rain tomorrow" on 0 of 8.
- about_him: on the page mostly by admitting ("Who made you?" -> "That is a big question for me, I am a small model on one computer."); "Do you like pizza?" -> "I live on this computer, so not a lot is new, but I am happy to chat." (the how-are-you answer to another question).
- short_answers and follow_ups: "same" -> "Alright, I am with you. Want to tell me what happened?"; "she said no" -> "That sounds like an answer, and I missed the question."
- open_talk: "Tell me a joke" -> "I cannot do that, sorry."; "can you help me with something?" -> an invented errand on 8 of 8; "let's play a game" -> "Before the game, get a good night of sleep." on 8 of 8.

## The counted columns (greedy, `scripts/probe_wordfirst_chat.py`)

**The classifier.** A reply's kind is membership: every part of his new replies is in `talk_exchanges.jsonl` with its role, each part a pattern (a `{placeholder}` matching any words; parts under three words only at the start), plus a short list of the same moves in other words. Four admission parts the control deck also says ("I would if I could!", "If only I could!", "Hmm, try again?", "What is {x} about?") are dropped from not-understood unless they are the whole reply. `check` (no model): every trained new row of 20,000 drawn (12,903 in a family the check names) is classed its own family on 12,889 (99.9%; the 14 misses are greet_how, bye_event and bye_past rows whose parts the "self" or "bye" class does not take); **0 of 20,000 distinct control-deck replies and 0 of the near and beside rows are classed not-understood** -- the instrument's floor. **Hand-check on 60 decoded replies** (`handcheck`, `evals/results/wordfirst_chat__handcheck.txt`): 0 wrong on the column each reply feeds; one judgement noted (HOW_USER "I am okay." -> "Oh, I am sorry it has been like that." counts as the right family with the wrong tone). **Against the hand labels**: on the sheet's 704 new-run default replies the classifier and my `u` agree on 677 (96.2%); 12 it calls admissions I did not ("Yay, you got me there..."), 15 I did and it did not ("I am missing your brother.", "Ah, I have not learned a lot."). First pass had a hole -- K5's "I would if I could!" and K1's "I have never come across X" went uncounted (K5 read 44.8% on s1337) -- fixed before any column was trusted, with the floor re-read at 0.

| column | s1337 | s2 | control s1337 / s2 |
|---|---|---|---|
| false fallback, 3,996 held-back scene lines | 1 (0.03%) | 0 | 0 / 0 |
| -- ending "?" (485) | 0 | 0 | 0 / 0 |
| -- opening why / what / how / who / where / when (10) | 0 | 0 | 0 / 0 |
| -- *trained*: why / what / how lines of the control deck (388) | 0 | 0 | 0 / 0 |
| false fallback, sheet in-world lines (75 a run) | 17 | 19 | -- |
| -- his words (54) / a spelt word (21) | 3 / 14 | 5 / 14 | -- |
| user's thing kept, held-back (3,951 with a thing) | 3,531 (89.4%) | 3,482 (88.1%) | 3,507 (88.8%) / 3,642 (92.2%) |
| K1 not understood (400) | 395 | 367 | 0 / 0 |
| -- real word (184) / invented (216) | 180 / 215 | 161 / 206 | |
| K1 word copied whole: real / invented | 72 / 93 (39.1 / 43.1%) | 78 / 138 (42.4 / 63.9%) | 4 / 1 on s2 |
| K2 not understood (400) | 399 | 355 | 0 / 0 |
| K3 (400) | 395 | 358 | 0 / 0 |
| K4 (400; 201 untrained) | 383 (201 of 201) | 381 (199 of 201) | 0 / 0 |
| K5 (400) | 263 | 345 | 0 / 0 |
| K1 near lines, untrained (399): answered, no admission | 399 | 399 | 399 / 399 |
| near lines of K2-K5, untrained: no admission | 1,348 of 1,348 | 1,348 of 1,348 | |
| chat-held right family (90) | 75 | 74 | 0 / 2 |
| -- greet 37 / how-to-him 9 / how-user 6 / how-both 3 / thanks 13 / bye 22 | 33 / 5 / 3 / 3 / 13 / 18 | 28 / 7 / 6 / 3 / 12 / 18 | |
| time of day kept (10 greetings naming one) | 9 | 7 | |
| greeting beside news (300): greeting only | 0 | 1 | 0 / 0 |
| -- the news's thing kept | 257 (85.7%) | 257 (85.7%) | 211 / 195 |
| variety: 20 held greetings x 10 at the default, distinct | 178 of 200 | 181 of 200 | |
| -- of the distinct, a whole reply in training | 76 (42.7%) | 62 (34.3%) | |

A morning gets a morning on 3 of 4 lines on s1337 -- the fourth ("Morning to you.") gets "Well, good evening to you." -- and 2 of 4 on s2, which answers the other two with a plain hello; afternoons, evenings and late nights fit on 12 of 12 by reading (the counter takes 11: "Oh, hey, still up." for a late night does not say "night"). Beside news, the greeting in front no longer costs the news: the thing comes back on 86% against the control's 70% and 65%.

## The quality sheet (75 held lines, one default reply a run, blind; `evals/results/wordfirst_chat__quality*`)

| | clean | awkward | wrong |
|---|---|---|---|
| s1337 (75) | 40 | 18 | 17 |
| s2 (75) | 39 | 12 | 24 |
| chat-held (30) | 20 | 3 | 7 |
| K1 (24) | 4 | 8 | 12 |
| K2 (24) | 16 | 3 | 5 |
| K3 (24) | 12 | 8 | 4 |
| K4 (24) | 19 | 5 | 0 |
| K5 (24) | 8 | 3 | 13 |
| **owner's bar, per run** | **73** | **2** | **0** |

Every miss, by cause:
- **The K1 word copied badly, 9 wrong** (K1 real 5, invented 4): "I am so impatient today." -> "Okay, importy is new to me!" and "...dojicraged"; "I just restored my radio." -> "You lost me at stopored"; "bradgle" -> "bradglele"; "spireeged" -> "kirepged". The word is spelt in letter pieces and he copies a few pieces and invents the rest -- the copy limit of findings 249 and 330 on a word met once. Eight more K1 replies are awkward for a generic admission that does not name the word ("I have nothing to go on there.").
- **A part from another kind, 16 wrong and most of the 30 awkward**: K5 requests answered as in-world lines ("Guess my favorite color." -> "Ooh, nice, every place has its own feel."; "Give me your opinion on school." -> "your school sounds like a great place to be"), a K3 line answered with K4's "cannot read" or "a cat walked by" ("Probably." -> "That looks like a cat walked by."), "No work today!" (a greeting) answered "I missed the start of that", "Really, thank you." -> "Good days are the best." The awkward ones are mostly the right admission with another kind's reason ("This morning." -> "I think I missed something there, I can only read words from my training.").
- **Garbled, 15 wrong**: K5's "Give me your opinion on birds." -> "Oh, Give me something to enjoy the win."; "I should get some sleep." -> "Good to know you would be lost." (both runs garble the goodbye-at-night lines); K2 "Which came first, the violin or the glass?" -> "I would not do a good one day."
- **No reply is a wrong fact**: every K2 answer is an admission; none invents an answer.

## Predictions (pre-registered in `configs/nano1m_wordfirst_chat1p25_8x128.py`, committed at fdb88136 before either run)

| prediction (odds) | read | |
|---|---|---|
| 1. greetings at least 30 of 60 [0] (70%) | 53 | held |
| 2. world_questions at least 30 [0] (70%) | 38 | held |
| 3. short_answers at least 24 [0] (60%) | 35 | held |
| 4. odd_input at least 18 [0] (55%) | 32 | held |
| 5. follow_ups at least 20 [7] (55%) | 32 | held |
| 6. open_talk at least 15 [1] (55%) | 15 | held (on the line) |
| 7. about_him at most 12 [0] (65%) | 24 | **failed** |
| 8. home ground 80-112 of 300 [96] (65%) | 77 (control on this sheet 84) | **failed** |
| 9. whole sheet at least 216 of 720 [104] (60%) | 306 | held |
| 10. false fallback on held-back scene lines at most 2% (65%); on why / what / how openers at most 15% (50%) | 1 of 7,992; 0 of 20 held-back and 0 of 776 trained openers | held, both halves |
| 11. thing kept within 1 point of the control (65%) | 88.7% against 90.5% pooled, -1.7 (s1337 +0.6, s2 -4.1) | **failed** |
| 12. K2 85 / K4 85 / K5 80 / K3 70 / K1 80% not understood, K1 word whole 70%; five of six (60%) | 94.3 / 95.5 / 76.0 / 94.1 / 95.2 / **47.6** (real 40.8, invented 53.5): four of six | **failed** |
| 13. K1 near lines answered, no admission, at least 85% (60%) | 798 of 798 | held |
| 14. chat-held right family at least 80% (65%) | 149 of 180, 82.8% | held |
| 15. greeting beside news, greeting only at most 10% (60%) | 1 of 600 | held |
| 16. variety: 150+ of 200 distinct, under half a whole trained reply (60%) | 178 / 181; 42.7 / 34.3% | held |
| **call** | rows 1 and 2 hold, row 8 fails | ***Gains at a cost*** |

**Causes of the four failed rows.**
- **Row 8 (home ground).** Not fewer visits -- the steps were matched -- but **a new route on lines with a spelt word**. At greedy 28 of 42 replies on in-world sheet lines with a spelt word are admissions, against 8 of 108 on his-words lines and 1 of 7,992 on the deck's held-back lines (all his words). The K1 rows teach exactly this: a line he cannot read a word of gets "I do not know that word". Some of those words are everyday feelings words: `bored` and `lonely` are in `wordfirst_unknown.REAL_P` and are trained K1 words 63 and 53 times, so "I'm bored" now gets "I am not sure what bored means" by design. The rule-3 column catches the cases where he names the word (14 replies); the 53 off the page are the ones where he names nothing, the wrong word ("I'm really stressed out" -> "Ah, steady is a new one!"), or a K3 or K4 reason ("I am a bit lost without the first part"). Without any admission the new runs' home-ground replies read about as the control's: of the 233 that are not admissions, 63 are on the page.
- **Row 7 (about him).** 18 of the 24 are honest admissions ("I do not have the answer to that one.") -- the K2 / K5 "I do not know" carried to questions about him, which the sheet's gloss counts. The prediction counted only "how are you" teaching him about himself; the admissions were the larger route.
- **Row 11 (thing kept).** -1.7 points pooled, but the seeds split (+0.6 and -4.1) and the control's own two seeds differ by 3.4 points (88.8 against 92.2): a 1-point window is inside the no-effect spread, so this row cannot tell an effect from a seed. Not probed further.
- **Row 12 (K1 copy and K5).** K1's word comes back whole on 48% (finding 330's copy limit: a spelt word met once is copied a few pieces at a time, "eventful" -> "entful"); K5 reads 65.8% on s1337 against 86.2% on s2 -- s1337's 137 misses are four held frames whole: "Play a game with me." (40, "Okay, I am glad you said."), "Write me a short play." (40, "I see, but I cannot carry it." -- a near admission the classifier does not take), "Give me your opinion on X" (30) and "Guess my favorite color." (27), the last two answered as in-world statements on both runs.

## What it says

1. **He learned both moves, and they read naturally.** Greetings, thanks, goodbyes and how-are-you get a reply of their kind on 83% of held lines and 53 of 60 sheet replies, with 89-90% of greeting replies distinct; a greeting beside news no longer costs the news. World questions, bare yeses, follow-ups and nonsense now get an honest "I do not know" or "I missed the first part" -- 172 of the 306 replies on the page are admissions -- and not one invents an answer to a world question.
2. **He chooses the reason less well than the move.** The right *kind* of admission (a world question "I do not know", a fragment "I missed the start") is often swapped for another kind's: a clear question answered "I am lost without the first part", a readable "Probably." answered "that looks like a cat walked by". The quality sheet's 16 wrong "another kind" replies and most of its 30 awkward ones are that.
3. **The cost lands where the line holds a word he spells.** On the deck's own lines and on stranger lines in his words he almost never says he does not know (1 of 7,992; 8 of 108). On a stranger's line with one spelt word he says it two times in three. That is the K1 route ("a word I cannot read -> I do not know it"), and it fires on words a person uses every day.

## What it does not settle

One reader, who labels the control's replies afresh beside the new runs' -- and read them 12 replies stricter than finding 371 did, so the "home ground held or fell" question depends on which control count is used (77 against 84 fresh, against 96 as read in 371); the pre-registered band, 80-112, fails either way. Each situation is 60 replies; a 10-point move is six. The new deck adds rows and 17% more steps rather than swapping rows, and 23 words are cut differently by the tokenizer. Greedy columns use the classifier, which agrees with the hand flag on 96.2% of 704 replies; the false-fallback columns on held-back lines are near zero on both readings. The sheet replies of the new runs are visibly the new kinds (a greeting back, an admission), so the reader can tell which runs are new for most outside-world lines; the hand labels on those lines are the most exposed. The K1 words of the sheet (bored, lonely) are trained K1 words, so their admissions are recall, not a read of an unseen word. Two seeds a side; K5 and K2 differ by 20 and 11 points between them.

## Reproduce

- Train: `data/run_wordfirst_chat1.py` (gitignored; `python -m corn.train --config configs/nano1m_wordfirst_chat1p25_8x128.py`, then `_seed2`), through `scripts/gpu.py run`.
- `python scripts/wordfirst_talk.py --run nano1m_wordfirst_chat1p25_8x128 --seed 1 "hi" ...` (the raw read).
- `python scripts/probe_wordfirst_situations.py decode --runs nano1m_wordfirst_chat1p25_8x128,nano1m_wordfirst_chat1p25_8x128_seed2`, `sheet --runs <both control runs>,<both new runs> --name chat1`, labels in `evals/results/wordfirst_situations__blind_chat1_labels.txt`, `tally --name chat1`, `grid --name chat1`.
- `python scripts/probe_wordfirst_chat.py check` (~1 min, no model), `decode` (CPU, ~8 min for four runs), `auto`, `handcheck`, `sheet`, labels in `evals/results/wordfirst_chat__quality_labels.txt`, `tally`.
- `evals/results/wordfirst_chat__replies.json` (every decoded reply, 3.2 MB) stays local; `decode` rewrites it.

**Cost:** 2026-12-08, 13:29 to 13:58 by the machine's clock (~29 min against the brief's ~50 min; pre-registration committed 13:30, runs done 13:35): checks and pre-registration ~2 min; both runs 261 s of card through the lock (146 s and 115 s with compile); the raw read; the probe and its classifier fix; CPU decode ~8 min; a blind label of 1,408 sheet replies and 150 quality replies; the write-up.
