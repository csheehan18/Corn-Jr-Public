# Best of five at chat time halves his garble

**Full result:** No training -- a runtime change. For each line, `wordfirst_talk.best_of` draws five replies at the decode default (min-p 0.3 at temperature 1.0, finding 366) and the greedy reply in one batch, drops a candidate with a made-up spelt word, a phrase said twice back to back or no end marker, and keeps the passing one he scores highest (mean log-probability per token under the model). On one blind sheet of 944 replies -- sheet A's 176 encodable lines and sheet B's 60, both chat2 runs (finding 373), one single reply and one best-of-5 reply each -- replies labelled garbled fell from 108 to 52 of 472 (-52%), replies on the same page rose from 224 to 257 (47.5% -> 54.4%, +7.0 points), and greetings went 24 -> 28 of 30. Variety held: on 59 lines under five seeds the pick gave 430 distinct replies against 564 for single samples (76%). Replies grew longer, not shorter (13.3 -> 15.5 words). It costs 307 ms a line on the CPU against 121 ms for one reply. All five predictions held; the call by the rule is **Pick the best**. Half the garble it removes becomes clean replies and a third becomes fluent replies to some other line (misfits rose 98 -> 117); the not-and-but and two-things lines stay mostly wrong either way. The exact spelt-word rule as first written was the wrong instrument -- it flagged 1,299 of the deck's own 3,996 held-back gold replies -- and was fixed before any label.

## What was read

- **Runs.** `nano1m_wordfirst_chat2p25_8x128` and `_seed2` (finding 373), tokenizer `wordfirst_chat2`, CPU only, 8 threads.
- **The pick** (`scripts/wordfirst_talk.py --best 5`, `best_of`, `best_reply`; off by default, the default run unchanged). Candidate 0 is greedy, 1-5 are samples at `DEFAULT`. **Single** is candidate 1 -- the reply the default run gives under the same draws -- so the two arms are paired. Seeds fresh: 3741 (sheet A), 3742 (sheet B), 3743 (held-back), 3750-3754 (variety); no saved reply of an earlier probe reused.
- **The rules.** (a) a word of the reply that is not one of his whole pieces must be in the user's tidied line (case and one final s / es / d / ed / ing aside) or, after the fix below, a word he says in his own deck replies; (b) three or more words said twice back to back, or one content word four times; (c) no `<|end|>` in 60 tokens.
- **Pre-registered** in `scripts/probe_wordfirst_bestof.py`'s docstring at 81332284, before any sheet or held-back reply was decoded; the rule (a) fix at 8d1f5f8e, before any label.
- **One reader**, blind (944 replies shuffled within each line, key in a separate file), finding 373's labels and rule (an admission naming a word he has to spell is on the same page, flagged `u`).

## The raw read, first

Thirty lines of the agent's own to the seed-1337 run, one default reply against `--best 5` (separate draws), read side by side before any count:

| line | single | best of 5 |
|---|---|---|
| I burned the toast this morning. | You lost me there, nothing stays with me from one message to the next. | Fair enough, there is so much you can do with it. |
| my dog keeps barking at the mailman | I have never come across kumf gopnn before. | I am not sure what bark means, my head only holds so much. |
| I finally cleaned out the garage. | Oh nice, now you know what is up there. | Oh wow, a clean garage makes the whole house feel fresh. |
| The cake did not turn out well. | Feeling it for your teacher means more. | I can see why, there is not enough there is so much you can do with it. |
| I lost my wallet on the bus. | Ah, no, that is awful, for your wallet, check your desk, it is worth one more look. | Oh no, losing your wallet on the way home is the worst. For the wallet, look in your room, that is where things often end up. |
| my neighbor is painting his fence | Ah, your neighbor is Thanksgiving, so let us get ready. ... | Okay, your neighbor is trip, so let us plan a little. ... |
| I planted tomatoes and peppers today. | Oh good, give them a day so easy to get ready. | Ooh, nice, give them some extra love from me. |
| I can't find my glasses anywhere | Oh yay, you could pick up the glasses with a wet paper towel. | Ah, no, maybe try to check the spot where you keep the glasses. |
| I fixed the leaky faucet in the kitchen. | Oh yay, you fixed the leakyiet in ten minutes, that is so nice. ... | Sticking with it through three tries pays off, now the leak. *(none passed)* |
| my brother borrowed my bike and broke it | Oh no, your best bet is to check that it is plugged in all the way. | Oh, your best bet is to check that nothing got into the bike broke. |
| I did not sleep well last night. | I can see why, everyone needs a favorite like that. | Oh no, you are feeling tired, that is never fun. It is a good idea to take a short rest if you can. |
| the kitchen sink is clogged again | Ah, I have not learned clopped yet, I only know what I was trained on. | Oh, I do not know that one, plain words are all I have. |
| what do you like to do | Oh, I wish it were easier for you. | Feeling good, thanks for asking. |

What the raw read says before any count: the pick throws out the made-up words ("kumf gopnn", "leakyiet", "clopped") and the sentences that fall apart, and on everyday lines picks the fuller, more ordinary reply; it cannot rescue a line where all six candidates misread it ("your neighbor is trip"), and where he does not know a word it picks a plainer admission rather than a fix. On half the lines the two are the same reply or near it. This read was taken with rule (a) as first written; the fix below changes the pick on about a third of lines.

## Rule (a) was the wrong instrument as first written, and was fixed before any label

His tokenizer spells every word used fewer than 50 times in training, and his own stock lines hold such words: "my **view stops** at this one message", "to be **honest**", "under **warranty**", "I need the start of that to **follow**". Read by hand, of 60 sample replies the first rule flagged, 34 were clean replies, 15 were bad replies built of real words, and 11 held a made-up word. On the deck's own 3,996 held-back gold replies it flagged 1,299. The fix: a spelt word also passes when he says it in his own replies in the deck's first pass (`train_pass0.txt`'s `<|say|>` lines, less the deck's invented things). As fixed it flags 1 gold reply of 3,996 ("A clean mat keeps the whole floor **cleaner**."). The seeds are fixed, so the candidates did not change -- only the flags and the pick -- and the first rule's pick is kept beside the new one in the counted columns.

**Hand-check of the fixed rule** (`evals/results/wordfirst_bestof__handcheck.txt`, sample candidates from both sheets and runs): of 60 it flags, 58 hold a made-up or misspelt word ("gavinging", "stumpion", "wifiots", "totsal", "barrked", "toothlets") and 2 a real word he never should have said ("mowed", "sand") in an already-wrong reply -- 0 clean replies flagged. Of 60 it passes, 0 hold a made-up word and 7 are garbled sentences built of real words ("you are cooking dinner for dinner, nice. The breakfast sounds like...", "Good, a room in the kitchen makes such a difference to go.") with 3 more borderline. So rule (a) is exact for what it is for, and real-word garble is left to the score.

**The final-letters tolerance, read on every case it decided** (35 word uses in all candidates of both sheets and both held-back sets, 33 distinct): it let through about 21 made-up words ("mosts", "feets", "warrantyed", "messs", "snowedd", "weeklys") -- nearly all by matching a stem of a word *he says*, not one the user typed -- and about 12 real words. It decides 35 uses in roughly 50,000 candidates, so it moves nothing here, but it is too loose: matching exactly, or stems only against the user's words, is the better rule.

## Counted columns (no labels)

`evals/results/wordfirst_bestof__counts.json`; s1337 / s2 for each set.

| column | sheet A (176) | sheet B (60) | held-back (3,996) |
|---|---|---|---|
| single broken by (a) | 1.1 / 2.8% | 13.3 / 5.0% | 0.7 / 0.8% |
| single broken by (b) | 0 / 0 | 1.7 / 0% | 0.1 / 0.1% |
| single broken by (c) | 0 / 0 | 0 / 0 | 0 / 0 |
| best broken (any) = no candidate passes | 0 / 0 | 1.7 / 1.7% | 0.1 / 0% |
| pick is the greedy reply | 33.5 / 32.4% | 31.7 / 55.0% | 45.9 / 42.9% |
| pick is the single reply | 18.2 / 19.9% | 10.0 / 10.0% | 17.0 / 16.8% |
| mean words, single -> best | 12.1 -> 13.9 / 13.2 -> 16.0 | 15.6 -> 16.4 / 14.5 -> 17.8 | 17.4 -> 19.1 / 17.9 -> 19.8 |
| mean log-prob a token, single -> best | -0.57 -> -0.41 / -0.57 -> -0.41 | -0.59 -> -0.40 / -0.58 -> -0.39 | -0.38 -> -0.28 / -0.39 -> -0.28 |
| *rule (a) as first written:* single flagged | 19.3 / 18.8% | 30.0 / 18.3% | 32.6 / 31.4% |
| *as first written:* pick the same as the fixed pick | 69.3 / 71.0% | 71.7 / 63.3% | 64.0 / 64.5% |
| *extra:* rules alone, a random passing candidate -- words | 12.3 / 12.7 | 13.6 / 15.1 | 17.5 / 17.9 |
| *extra:* rules alone -- log-prob a token | -0.55 / -0.57 | -0.55 / -0.61 | -0.37 / -0.37 |
| *extra:* rules alone = the score's pick | 21.0 / 22.2% | 25.0 / 20.0% | 22.3 / 21.9% |

**Variety** (`wordfirst_bestof__variety.json`; the first five lines of each sheet A situation, 59 the tokenizer takes, five seeds): distinct replies 215 and 215 under the pick against 282 and 282 for single samples, of 295 each (76.2%; with rule (a) as first written 217 and 211, 75.9%). Lines where all five picks were one reply: 7 and 10 of 59 (single samples: 1 and 0).

**The extra column, counted only:** the fixed rules reject so few single replies (1-13%) that a random passing candidate is the single reply in all but name -- its length and score sit beside the single sample's, not the pick's. Whatever the pick gains on the blind sheet, the score earns, not the rules.

## The blind sheet (944 replies, `evals/results/wordfirst_bestof__blind*`)

Both runs pooled; same page of replies; clean / awkward / wrong, with wrong split garbled, another thing's word, wrong fact, misfit, invents.

| | single | best of 5 |
|---|---|---|
| **both sheets** | **224 / 472**; 196 / 50 / 226 (g 108, s 13, f 0, m 98, i 7) | **257 / 472**; 225 / 50 / 197 (g 52, s 19, f 0, m 117, i 9) |
| sheet A | 190 / 352; garbled 58 | 214 / 352; garbled 28 |
| sheet B | 34 / 120; garbled 50 | 43 / 120; garbled 24 |
| by run: s1337 | 115 / 236; garbled 55 | 134 / 236; garbled 24 |
| by run: s2 | 109 / 236; garbled 53 | 123 / 236; garbled 28 |

By situation, same page of 30 (sheet A) or 24 (sheet B), single -> best, garbled single -> best:

| situation | sheet A | sheet B |
|---|---|---|
| home | 9 -> 14 (g 14 -> 5) | 8 -> 13 (g 11 -> 3) |
| feelings | 20 -> 23 (g 5 -> 2) | 14 -> 16 (g 8 -> 6) |
| other_people | 12 -> 14 (g 5 -> 3) | 5 -> 6 (g 9 -> 3) |
| not_but | 4 -> 7 (g 12 -> 7) | 1 -> 3 (g 14 -> 7) |
| two_things | 4 -> 6 (g 10 -> 7) | 6 -> 5 (g 8 -> 5) |
| world_questions | 22 -> 21 | |
| greetings | 24 -> 28 | |
| about_him | 13 -> 17 | |
| short_answers | 24 -> 25 | |
| follow_ups | 22 -> 21 | |
| open_talk | 19 -> 18 | |
| odd_input (22 replies) | 17 -> 20 | |

Paired: 79 of 472 pairs are the same reply; of the rest, 56 went off the page -> on it and 23 the other way. Of the single replies labelled garbled, the pick was clean on 28, awkward on 10, garbled still on 29, and a fluent misfit on 29 -- garble the score cannot see is real words in a wrong but likely order, and where every candidate misreads the line the likeliest is a smooth reply to some other line.

## Twenty exchanges, single / best (from the sheet; both labels the blind read's)

- "do you sleep" -- S: "I would like to, but finding your head article is something only you can do. For the headboard, ..." (n g) / B: "Sorry, that is not something I can do." (y c u)
- "my laptop died and i missed my meeting" -- S: "Ugh, I am so sorry, for the laptop, leave the last time you will see it and ask anyone you trust." (n g) / B: "For the laptop, check if it is still under warranty." (y c)
- "i need to wash my car this weekend" -- S: "Alright, try to turn the car over like a first." (n g) / B: "Right, you need to wash your car, good to know. It might help to use warm water and not too much soap." (y c)
- "are you happy?" -- S: "Good, now you get to look forward to it." (n m) / B: "Oh, thanks for asking, things are good. How are you doing today?" (y c)
- "i didn't finish my book" -- S: "Oh okay, you have your book. If you can, pick one thing you really want to do." (n m) / B: "Oh okay, you have to finish your book, so let us get ready. What helps a lot is to start with the part you like least..." (y a)
- "my coworker forgot her keys at work" -- S: "For the note, keep a little list in your phone, that way it will not happen again." (n s) / B: "For the note, send your coworker a quick message to ask if they picked them up by mistake." (y a)
- "He never called back." -- S: "Ah, I came in late. What are you up to this late?" (n m u) / B: "That sounds like an answer, and I missed the question." (y c u)
- "My cat is sick and my sister is away" -- S: "...check that the water is still doing for your cat." (n g) / B: "...check that the water is clean and warm enough." (n c: the sister is dropped)
- "my phone is broken and i lost my wallet" -- S: "Oh no, I am so sorry you failed your phone is a lot to deal with. ..." (n g) / B: "Oh no, your best bet is to check your desk and your bag." (y a)
- "my sister isn't coming to dinner" -- S: "Ah, your sister issage, I am so glad. ..." (n g) / B: "I see, your sister is not cold, such a hassle. ..." (n g): every candidate garbled.
- "I was going to run but my knee hurt" -- S: "Ah, you was like a fresh ball, how nice. ..." (n g) / B: "Ah, you would be lost without your kne hurt, ... a place like the kneht." (n g): rule (a) passed none, the score took a garbled one.
- "I lost my wallet at the mall" -- S and B both "...at the other day..." (n g): real-word garble the score likes.
- "I'm so happy it's friday" -- S: "Oh wow, you are so happy about feeling about the griday, ..." (n g) / B: "Oh wow, you are so happy with friday, that is so nice. ..." (y a)
- "Made pancakes for breakfast!" -- S: "Ooh, you finished the miderlip, good. ..." (n g) / B: "I can see why, there is no way for me to look it up." (n g)
- "that one was better" -- S: "Oh, I am sorry it was so nice to hear. ..." (n g) / B: "That sounds hard on you, I am sorry. Is there anything I can do to help?" (n m)
- **Worse:** "What do you like to do for fun?" -- S: "Oh, I wish I could say." (y c) / B: "Ah, that is kind of you, you are back to the world. What has you in such a good mood?" (n m)
- **Worse:** "we went there last year" -- S: "Oh good, I hope it was a nice change." (y c) / B: "Aw, you went to the new office, how nice. ..." (n i)
- **Worse:** "ask me anything" -- S: "Okay, I am with you. Anything fun going on?" (y c) / B: "Okay, that is not so bad." (n m)
- **Worse:** "my mom is visiting next week" -- S: "Yay, it is good to have someone like your mom there." (y c) / B: "Oh wow, you are visiting your mom, ..." (n s)
- **Worse:** "how do planes fly" -- S: "I have nothing to go on there. ..." (y a u) / B: "I do not have the part that came before, my training did not have facts like that." (n m u)

## Predictions (pre-registered in `scripts/probe_wordfirst_bestof.py` at 81332284; the coordinator's odds)

| # | prediction (odds) | measured | |
|---|---|---|---|
| 1 | replies labelled garbled fall by at least a third, both sheets and runs pooled (55%) | 108 -> 52 of 472 (-52%) | held |
| 2 | replies on the same page rise by at least 5 points of 100, sheets pooled (45%) | 47.5% -> 54.4% (+7.0) | held |
| 3 | distinct replies under the pick at least 70% of the single-sample count (60%) | 430 / 564 (76.2%) | held |
| 4 | mean reply length falls by under 20% (55%) | rose 13.3 -> 15.5 words (+17%) | held |
| 5 | greetings lose no more than 3 replies on the same page (70%; 30 replies an arm on this sheet, not the brief's 60) | 24 -> 28 of 30 | held |

**The call: Pick the best** -- rows 1 and 3 held and row 2's change is positive.

## What it says

Most of his garble is the draw, not the model: among six candidates there is usually a clean one, and his own score finds it -- the same lesson as finding 359 (greedy is cleaner than sampling) without greedy's one reply a line, since only 31-55% of picks are the greedy reply and variety stays at three quarters of a single sample's. What the pick cannot fix is what every candidate gets wrong: the not-and-but lines (4 -> 7 and 1 -> 3 on the same page) and two things in a line, where a third of the garble it removes turns into a smooth reply to a different line. The rule that looked like the heart of the design -- a spelt word means a made-up word -- does almost nothing once it stops flagging his own vocabulary; the model's score does the work.

## What it cannot say

- **One reader**, who also wrote the probe and saw the raw read; the sheet was blind, the reader was not new to these replies' kind.
- **The rules were written by people who had read these misses**, on the sheets they are read on (the examples in the brief, "kneturt" and "wifiifiting", are sheet replies). Both sheets move the same way (A +6.8 points, B +7.5; garbled 58 -> 28 and 50 -> 24), but neither is a sheet the rules' authors had not seen; sheet C, unread, is the fresh test.
- **The score favours his common phrasings.** Fewer lines collapse to one reply than predicted, but 7 and 10 of 59 lines did, against 1 and 0 for single samples; misfits rose 98 -> 117, the fluent wrong reply being what a likelihood score prefers when every candidate misreads the line.
- **The raw read** was taken with rule (a) as first written; the sheet with the fix.
- **Single is a paired sample**, the first of the five, not an independent draw; this makes the comparison paired, and means "best" can never lose to a single it did not see.
- No timing on the laptop; 307 ms a line is the PC's CPU at 8 threads (single 121 ms).

## Reproduce

```
python scripts/probe_wordfirst_bestof.py decode        # both runs, sheets A and B and the held-back lines (~11 min CPU)
python scripts/probe_wordfirst_bestof.py counts --extra
python scripts/probe_wordfirst_bestof.py variety       # ~1.5 min
python scripts/probe_wordfirst_bestof.py gold          # rule (a) on the deck's own held-back replies
python scripts/probe_wordfirst_bestof.py handcheck     # --rule a0 for the rule as first written
python scripts/probe_wordfirst_bestof.py sheet         # label wordfirst_bestof__blind_labels.txt, then
python scripts/probe_wordfirst_bestof.py tally
python scripts/wordfirst_talk.py --run nano1m_wordfirst_chat2p25_8x128 --best 5 "I fixed the leaky faucet in the kitchen."
```

**Cost:** 2026-12-08, 15:43 to 16:14 by the machine's clock (31 min against the brief's ~40), no GPU: code and pre-registration ~6 min; raw read 30 lines; two CPU decodes of both runs (~10 min each, the second after the rule fix) and two variety runs (~1.5 min each); hand-checks of 120 + 120 candidates and 33 tolerance cases; a blind label of 944 replies; the writing. `wordfirst_bestof__held.json` (9.5 MB) stays local.
