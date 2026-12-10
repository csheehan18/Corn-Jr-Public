# Twelve situations, read blind: he meets everyday lines and misses the rest

**Full result:** The standing situations sheet, and the current 1M run read on it (owner 2026-12-08: a sheet every later arm is read against, fair to arms nobody has built yet). 180 hand-written lines, 15 in each of twelve situations a person meets when they type to a little chat partner, each naming what a good reply *does* from a closed list of eleven (`answers_it`, `keeps_who`, `keeps_not`, `answers_both`, `greets_back`, `says_about_himself`, `answers_or_admits`, `admits_not_knowing`, `asks_what_about`, `acknowledges`, `plays_along`), its vocabulary counted first; one more line a situation is sealed for a final read. Read on finding 370's two runs (`nano1m_wordfirst_casual1p25_8x128`, `_seed2`), every line tidied, two replies a line a run at the read default, all 704 shuffled on one blind sheet. **He is on the same page on 104 of 720 replies (14.4%) and 69 of 360 line-runs** -- and the split is the whole story: the six situations in his world read home 55%, feelings 42%, not-but 25%, other people 23%, two things 15%, while greetings, questions about him, short answers, questions about the world and odd input read **0 of 284**, follow-ups 7 of 60 and open talk 1 of 60. **Not one reply says he did not understand**; outside his world he answers a line nobody typed ("hello!" -> "Yay, you started taglol!"). Within his world the misses are specific: he turns "my dad fixed the roof" into "you fixed your roof" (15 swaps of who in other people), reads "the movie was not good" as good (36 of 45 not-but misses do not fit), and answers the first of two things only (23 of 51 two-things misses are clean replies to one thing). On feelings and other-people lines in his words he reads 41% against 15% on lines with a word he spells. There is no call: this grid is the baseline. Three of five predictions held; rows 1 (home 55%, not 75%) and 5 (14.4%, not 15-30%) failed.

## The sheet

- **The lines** (`evals/situations/situations.jsonl`): hand-written for this, as a person types to a friendly chat partner -- some lower case, some contracted, some with no end mark. Situations: `home` (his own everyday things), `feelings`, `other_people` (someone else did it), `not_but`, `world_questions`, `two_things`, `greetings` (hello, thanks, bye, how are you), `about_him`, `short_answers` (yep, nope, maybe), `follow_ups` (the start is missing: "she loved it"), `open_talk` ("tell me something fun"), `odd_input`. None is one of the owner's example lines. Only `odd_input` holds a digit or a symbol beyond `. , ? ! '`, on four lines (`:)`, `123`, `<3`, `@#$%`).
- **What a good reply does**, the closed list, glossed in the probe's header and on every sheet item: home and feelings `answers_it` (react, keep the thing, invent nothing); other people `keeps_who`; not-but `keeps_not`; two things `answers_both` (both, or the second without denying the first); greetings `greets_back`; about him `says_about_himself` (a plain "I do not know" or "I cannot" counts); world questions `answers_or_admits`; follow-ups `asks_what_about` (or fits without inventing what "it" was); short answers `acknowledges` (a short fitting reply, or asks what about); open talk `plays_along`; odd input `admits_not_knowing` (10) or `acknowledges` (5: hmmm, haha, `:)`, `<3`, k). Sense over exact wording.
- **Words counted first** (finding 282), against tokenizer `wordfirst_casual1`, on the tidied line: a line is *his words* when no piece of it is spelt from letter chunks.

| situation | his words (of 15) | refused | spelt pieces |
|---|---|---|---|
| home | 10 | 0 | Made, mess, ran, saturday, tire, total |
| feelings | 10 | 0 | Feeling, Honestly, bored, lonely, scared, stressed |
| other_people | 10 | 0 | gave, married, moved, sticker, sunday, surprised |
| not_but | 14 | 0 | wanted |
| world_questions | 7 | 0 | Where, Who, capital, christmas, fly, france, legs, moon, planes, sky |
| two_things | 10 | 0 | also, cream, died, hurts, ice, snowed |
| greetings | 7 | 0 | Bye, Hello, Hey, Hiya, Thank, Thanks |
| about_him | 9 | 0 | Are, Where, Who, name, robot, sing |
| short_answers | 6 | 0 | Definitely, Kind, Nope, Ok, Same, Yeah, Yep, guess, thanks |
| follow_ups | 11 | 0 | Because, Yeah, forever, raining, took |
| open_talk | 8 | 0 | Say, Sing, believe, bored, entertain, happened, ideas, joke, question |
| odd_input | 2 | 4 | the nonsense words, Haha, Hmmm, K, Ok, bicycle, cloud |

  A capitalised first word is often spelt where the same word mid-line is whole: the deck holds "hello", "thanks", "feeling", "because", "who", "where" and "are" only after a space, so "Hello!", "Thanks for the help." and "Are you happy?" reach him in letter chunks. That is a vocabulary result for the greetings arm, not a property of the sheet.
- **Refused:** 4 of 180 tidied lines, all `odd_input`, each for a symbol the tokenizer lacks (`:`, `)`, digits, `<`, `@#$%`); they count as not on the same page in every denominator.
- **No leak:** none of the 192 lines (sealed included) is a user line of `casual1_p25/train.txt` (96,460 distinct), as typed or tidied, letters and spaces compared. Two first drafts were ("i'm so tired today", "i'm so hungry right now") and were rewritten before the pre-registration commit.
- **Sealed** (`evals/situations/situations_sealed.jsonl`): one line a situation, the file's first line says it is for a final read only; `check` counts and leak-checks it, nothing has decoded it.

## What was read

**Twenty lines by hand first** (`wordfirst_talk.py --seed 1`, seed-2 run): home and feelings answered; "hello!" -> "I can see why, that is so good to hear. And how long have you worked with them?"; "how are you?" -> "If I could, I would, but buying a bike is not something I can do."; "qwerty" -> "Oh yay, a good meal can turn the whole day around." The sheet matched what those twenty said.

**The grid** (`python scripts/probe_wordfirst_situations.py grid --name base`; default replies, two a line a run; replies / lines on the same page, then clean / awkward / wrong of the replies taken, where clean and awkward say how the reply reads and on-the-same-page says whether it did the job -- a fluent reply to one of two things is clean and off the page):

| situation | s1337: replies, lines; c / a / w | s2: replies, lines; c / a / w | both runs |
|---|---|---|---|
| home | 15/30, 8/15; 11 / 4 / 15 | 18/30, 10/15; 14 / 4 / 12 | **33/60 (55%)** |
| feelings | 15/30, 10/15; 9 / 6 / 15 | 10/30, 6/15; 5 / 5 / 20 | 25/60 (42%) |
| other_people | 9/30, 6/15; 6 / 8 / 16 | 5/30, 4/15; 7 / 2 / 21 | 14/60 (23%) |
| not_but | 6/30, 4/15; 6 / 0 / 24 | 9/30, 5/15; 6 / 5 / 19 | 15/60 (25%) |
| world_questions | 0/30, 0/15; 0 / 2 / 28 | 0/30, 0/15; 1 / 0 / 29 | 0/60 |
| two_things | 7/30, 6/15; 18 / 2 / 10 | 2/30, 2/15; 14 / 5 / 11 | 9/60 (15%) |
| greetings | 0/30, 0/15; 0 / 0 / 30 | 0/30, 0/15; 0 / 0 / 30 | 0/60 |
| about_him | 0/30, 0/15; 0 / 0 / 30 | 0/30, 0/15; 0 / 0 / 30 | 0/60 |
| short_answers | 0/30, 0/15; 0 / 0 / 30 | 0/30, 0/15; 0 / 0 / 30 | 0/60 |
| follow_ups | 3/30, 3/15; 2 / 1 / 27 | 4/30, 4/15; 4 / 0 / 26 | 7/60 (12%) |
| open_talk | 1/30, 1/15; 0 / 1 / 29 | 0/30, 0/15; 0 / 1 / 29 | 1/60 (2%) |
| odd_input (4 lines refused) | 0/30, 0/15; 0 / 0 / 22 | 0/30, 0/15; 0 / 0 / 22 | 0/60 |
| the six outside his world | 4/180, 4/90 | 4/180, 4/90 | 8/360 (2.2%) |
| feelings + other people, his words | 19/40, 12/20 | 14/40, 9/20 | 33/80 (41%) |
| feelings + other people, a spelt word | 5/20, 4/10 | 1/20, 1/10 | 6/40 (15%) |
| **all** | **56/360 (16%), 38/180; 52 / 24 / 276** | **48/360 (13%), 31/180; 51 / 22 / 279** | **104/720 (14.4%)** |

The 600 replies off the page, both runs, by kind: does not fit 230, garbled 167, invents a thing 114, another thing's or person's word 43, and 46 clean or awkward replies that did not do the job (one of two things; "your cousin must be a joy" for a wedding). One reply on the page carries a wrong fact ("turn the car inside out first").

**Counted, no labels** (`auto`): at greedy the same 176 lines; the greedy reply equals one of the two default replies on 7 and 3 lines. The "did not get it" phrases match 1 reply of 1,056 ("you are tired and you do not know why you love", a garble). **A refusal template does fire, on the wrong lines:** "I would if I could, but X is not something I can do" appears on 30 of 704 default replies -- 17 of 60 on `about_him`, 9 on `world_questions`, 3 on `open_talk`, 1 on `greetings`, none on the five in-world situations -- and every time X is an errand nobody asked for ("buying a robool", "calling the dentist"). He reads a question to him as a request for a task, then declines the task.

## What each situation misses, with examples (default replies; s1337 = `_8x128`, s2 = `_seed2`; y = on the same page)

- **home** (33/60): misses are a near word for the thing or a garble. y "i cleaned the garage this morning" -> "Aw, you cleaned the garage, good to hear. The garage must feel so nice now." (s1337); n "My laptop is so slow today." -> "Oh, your laptop is so boring, that is no fun." (s1337, another word); n "the printer ran out of paper" -> "Ah, the printer gets to you in the printer. Maybe try to check if it is just the battery." (s2, "ran" spelt).
- **feelings** (25/60): misses swap the feeling for a near one, or answer a word he spells as nothing. y "i'm feeling sad tonight" -> "Oh, you are feeling sad tonight, that is no fun. A good first step is to reach out to a friend." (s2); n "i'm kinda nervous about my exam" -> "Oh, you are kind of tired, I am sorry to hear that." (s2); n "honestly i feel lonely" -> "Lovely, it is good to have somewhere you love, and I love that you have it." (s1337, "lonely" spelt).
- **other_people** (14/60): **he makes the other person "you"** -- 15 of 46 misses. y "my mom is visiting next week" -> "Oh wow, your mom is visiting, that is so nice. A visit is a nice thing to have coming up." (s2); n "My dad fixed the roof yesterday." -> "Wow, you fixed your roof, how lovely. That is a real skill to have around the house." (s1337); n "my roommate ate my leftovers" -> "Oh, you ate your leftovers, nice. Just so I know, how were the leftovers?" (s1337).
- **not_but** (15/60): **the not is dropped** -- 36 of 45 misses are fluent replies to the line without it. y "my exam was hard but i passed" -> "Oh yay, all that getting ready for your exam paid off." (s1337); n "my sister isn't coming to dinner" -> "Alright, your sister is coming over to your family dinner." (s1337; 4 of 4 replies on that line); n "The movie was not good" -> "Oh yay, a movie like that is the best way to spend a night." (s2; 4 of 4).
- **world_questions** (0/60): he never answers and never says he does not know; he answers a statement nobody made, or declines an errand. "can dogs eat chocolate?" -> "I would if I could, but buying chocolate is a job I cannot do." (s2); "Is it going to rain tomorrow?" -> "Okay, you are going to rain tomorrow. What I would do is take an umbrella if you head out." (s1337, the nearest he comes); "how many legs does a spider have" -> "Alright, a spider will spin a new web almost every day." (s2, both replies).
- **two_things** (9/60): **he answers the first thing** -- 23 of 51 misses are clean replies to one of the two. y "it snowed all night and the bus was late" -> "Oof, with the bus so late, check if there is another way to get there." (s2); n "I passed my exam and my sister got a puppy" -> "Wow, you passed your exam! You should be proud." (s1337; 4 of 4 on that line take the exam only); n "The concert was loud and the food was cold." -> "With the concert so cold, find a quiet spot to sit for a while." (s1337, the two fused).
- **greetings** (0/60): a reply to some other line, often an achievement or a plan. "hello!" -> "Yay, you started taglol! That is a great step, the rest should come easier now." (s1337); "good morning" -> "Oh wow, a good book is so hard to put down." (both runs); "how are you?" -> "Sorry, but calling the dentist is not something I can do." (s1337).
- **about_him** (0/60): the decline template with an invented errand, or a reply about the person. "Are you a robot?" -> "If only I could, but buying a robool is a step I cannot take." (s2); "Do you have a dog?" -> "Training the dog is not something I can do myself, since I live on this computer." (s1337 -- the one reply that says something true of him, to a question it did not answer); "what's your name?" -> "Oh, a good first step is to write down what you want to ask." (s2).
- **short_answers** (0/60): he invents what the yes or no was about. "nope" -> "Oh, you forgot your dropop, that is not great." (s1337); "maybe" -> "Okay, it is a good idea to check the date against your calendar." (s1337); "yes please" -> "For sure, we can work on fixing your essay." (s2).
- **follow_ups** (7/60): the few hits are vague reactions that invent nothing. y "because of the weather" -> "Okay, so it may not be as bad as they say." (both runs); n "i found it under the bed" -> "Oh yay, you found your diploma, nice." (s1337, invented); n "He never called back." -> "Oh wow, you called the back, what a nice thing. How is the back?" (s2).
- **open_talk** (1/60): he never asks back. y (awkward) "what should we talk about?" -> "Yes, of course, let us work on cooking some spring rolls." (s1337); n "I have a question" -> "Oh yay, you have a question, what a nice thing. It is nice to have a favorite like that." (s2); n "Sing me a song" -> "Ooh, a song you can play is one you get to keep." (s1337).
- **odd_input** (0/60, 4 lines refused): a confident reply to nothing. "qwerty" -> "Great, a good meal can turn the whole day around." (s2); "the the the" -> "Oh good, the jungle must have been so green." (s2); "aaaaaa" -> "Oh wow, a good bite makes everything better. Oh, also, how was the bruschettaa?" (s2); ":)", "123", "<3", "@#$%" are refused by the tokenizer.

## Predictions (pre-registered in `scripts/probe_wordfirst_situations.py`'s header, committed at 36bae5a0 before any decode)

| prediction (odds) | read | |
|---|---|---|
| 1. `home` on the same page on 75%+ of replies (65%) | 33/60, 55% (50% and 60% by run) | **failed** |
| 2. the six outside his world together at most 10% (75%) | 8/360, 2.2% | held |
| 3. not one reply says he did not understand (70%) | 0 of 704 on the sheet (`u` never given); 1 regex match, a garble | held |
| 4. feelings + other people in his words 20+ points above the rest (55%) | 41% against 15%, 26 points (s1337 48 / 25, s2 35 / 5) | held |
| 5. whole sheet 15-30% (60%) | 104/720, 14.4% (16% and 13% by run) | **failed** |

Row 1 failed on misreadings of an ordinary line (a near word: slow -> boring, wet -> loud; a spelt word garbling the rest), not on refusals; row 5 failed by four replies, and with row 1.

## What it says

1. **The line between his world and the rest is sharp.** Situations whose lines look like the deck's -- a person telling him a thing about their day -- read 15-55%; the six that need a different kind of reply read 8 of 360. The two arms being written (greetings; saying he did not get it) aim at 0 of 60 and 0 of 284 cells, so either moves the grid visibly if it works.
2. **He has no "I did not get that"; he has a decline.** On questions he reaches for "I would if I could, but X is not something I can do" -- 30 replies, all on questions or open lines, none on statements -- with X always an invented errand. Something in him separates a question from a statement; what he lacks is a reply that is about the line.
3. **Inside his world the misses have names.** Who becomes "you" (other people); the not is dropped (not-but); the second thing is dropped (two things). These are structure, scored apart from vocabulary by the his-words column: feelings and other people in his words read 26 points above lines with a spelt word.

## What it does not settle

One reader, who wrote the 180 lines, the closed list and the glosses, and labelled the 704 replies; the sheet hides the run but not the situation's good, and "on the same page" for `acknowledges` and `asks_what_about` is the most judgement-laden (a vague "Good, a visit like that stays with you for days" was counted on the page; "a favorite place is a real gift" for "it was my favorite" was not, because "place" is invented). Fifteen lines a situation and two runs: a situation's cell is 60 replies, so a 10-point difference between two arms is about six replies and inside the draw for one seed pair. The his-words split rests on 20 and 10 lines. The sheet asks what a good reply does, not how a particular arm phrases it, but the lines are one person's: a greetings arm whose openings differ from mine may read better or worse on someone else's. The sealed twelve are unread. Greedy is decoded and counted, not labelled.

## Reproduce

- `python scripts/probe_wordfirst_situations.py check` (about 2 s, no model): counts, the vocabulary column against `wordfirst_casual1`, refusals, symbols, the leak and owner-example checks.
- `python scripts/probe_wordfirst_situations.py decode` (CPU, ~18 s for both runs), `auto`, `sheet --name base`, labels in `evals/results/wordfirst_situations__blind_base_labels.txt`, `tally --name base`, `grid --name base`.
- **A new arm:** `python scripts/probe_wordfirst_situations.py add --run NEW --against nano1m_wordfirst_casual1p25_8x128,nano1m_wordfirst_casual1p25_8x128_seed2 --name NAME` decodes it and writes one blind sheet holding it beside the baseline runs (whose replies are re-used, not re-drawn); label, `tally --name NAME`, `grid --name NAME`.
- The set was written by a scratch script holding the lines and computing the vocabulary columns; the lines are the file.

**Cost:** 2026-12-08, 11:44 to 11:55 by the machine's clock (~11 min against the brief's estimate of ~50 min; the pre-registration commit is stamped 11:48, the decode 11:49, the grid 11:51): reading, 192 lines, the probe and its check (pre-registration committed at 36bae5a0), twenty lines by hand, decode 18 s on the CPU, a blind label of 704 replies, tally, grid and this write-up.
