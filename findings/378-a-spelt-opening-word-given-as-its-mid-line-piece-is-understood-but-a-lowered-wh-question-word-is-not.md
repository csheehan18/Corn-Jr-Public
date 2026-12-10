# Given its mid-line piece, a bare past opening is understood

**Full result:** A chat-time option, off by default (`wordfirst_typed.mid_start`, `wordfirst_talk.py --mid-start`): when a line's first word is spelt as a line-start piece (no leading space) but its lower-case form is a whole mid-line piece, he is given the mid-line piece -- "Bought an oven on the way home." is read as " bought an oven on the way home.". No trained line ever put a space-led piece right after `<|user|>`; the meaning carried anyway. On the held bare-past lines it reaches (24 of 60 under `wordfirst_chat2`, 50 of 60 under `wordfirst_verbs3`), greedy admissions fell from 23 / 23 / 20 of 24 to **0 / 0 / 1 of 24** on chat2's three seeds and from 40 / 47 / 50 of 50 to **1 / 4 / 4 of 50** on verbs3's, with the thing kept in-world on 75-92% (chat2) and 64-84% (verbs3) of them. It changes 3 of 3,996 held-back scene lines, every other greedy reply is byte-identical on all six runs, and on the three it changes the thing is kept 11 -> 17 of 18 with no false fallback. **Call: Works** (rows 1, 2 and 4 held; row 3 held too). Beside it, blind on the 15 sheet lines it changes: **2 pairs moved on, 6 off, 22 same** (same page 16 -> 12 of 30) -- five of the six moves off are a wh-question ("Who made you?" -> " who made you?"), where the lower-case mid-line piece is the relative "who", not the question word.

## What was built (ec5649c3, before any held or sheet reply was decoded with it on)

- `scripts/wordfirst_typed.py`: `mid_start(line, tok, case="low")` beside `tidy` (unchanged) and `soft_caps`. It looks only at the line's first piece: letters, not a whole piece as written, and `" " + lower` whole -> that piece. A leading space in the text is how the id is placed: `pieces("<|user|> bought")` is `<|user|>`, ` bought`, so "a real space" and "the id placed directly" are the same ids.
- `scripts/wordfirst_talk.py --mid-start`, off by default, after the tidier and `--soft-caps` if given.
- `scripts/probe_wordfirst_midstart.py`: the pre-registration, `count`, `raw`, `decode`, `auto`, `handcheck`, `sheet`, `tally`.

**The rule was picked from a hand read** (`raw`, `wordfirst_midstart__raw.json`): pieces printed for ten lines under each choice, then 25 lines of mine (bare past, -ing and other openers, none from a test set) on chat2 seed 1337, two default draws a line, the same draws for each form. The option changes 13 of 25 (12 bare past and "Tired"; "Cooked", "Painted", "Finished" are spelt mid-line too and are not reached). Off, 11 of the 13 admit, garble or read a fragment ("I cannot place compionly, plain words are all I have."); lower case, all 13 are on topic on at least one draw ("Oh yay, you found your old jacket, that sounds great."). A capitalised space-led piece (` Bought`) exists for none of the past verbs; where it differed -- "Lost my wallet" -> ` Lost` -- both draws were off the page as with the option off, against two on-topic replies lower case. First word only, because a word after ". " already arrives space-led and lowering it is `soft_caps` (finding 377).

## Counts with no model (`count`; `wordfirst_midstart__count.json`)

| set | lines | chat2: changed | all whole before -> after | verbs3: changed | all whole before -> after |
|---|---|---|---|---|---|
| sheet A | 180 (4 refused) | 7 | 124 -> 131 | 7 | 126 -> 133 |
| sheet B | 60 | 1 | 40 -> 41 | 1 | 41 -> 42 |
| sheet C | 60 | 4 | 24 -> 24 | 4 | 27 -> 27 |
| sheet D | 60 | 3 | 23 -> 23 | 2 | 25 -> 26 |
| held-back scene | 3,996 | 3 | 3,401 -> 3,403 | 3 | 3,439 -> 3,441 |
| nat `past_drop` | 60 | 24 | 3 -> 21 | 50 | 4 -> 50 |
| nat `past_front` | 60 | 0 | 26 -> 26 | 0 | 56 -> 56 |
| nat `plan_so` | 60 | 0 | 39 -> 39 | 0 | 54 -> 54 |
| my 25 lines | 25 | 13 | 7 -> 20 | 12 | 9 -> 21 |

Sheet words changed: Feeling 5, Who 2, Where 2, Made 2, Found, Washed, Went, Say. Held-back: While 2, Mats 1.

## Counted columns (greedy; option-off replies are finding 376's `wordfirst_verbs3__replies.json`)

`past_drop` lines reached; "admitted" is `probe_wordfirst_chat.is_unknown`; "kept" is in-world with the thing word in the reply.

| run | reached | admitted off -> on | kept off -> on | fragment off -> on | held-back unchanged identical | changed held-back: false fallback, kept off -> on |
|---|---|---|---|---|---|---|
| chat2 1337 | 24 | 23 -> 0 | 1 -> 18 (75.0%) | 2 -> 0 | 3,993 / 3,993 | 0 -> 0; 1 -> 3 of 3 |
| chat2 seed 2 | 24 | 23 -> 0 | 0 -> 22 (91.7%) | 4 -> 0 | 3,993 / 3,993 | 0 -> 0; 2 -> 3 |
| chat2 seed 3 | 24 | 20 -> 1 | 2 -> 22 (91.7%) | 2 -> 1 | 3,993 / 3,993 | 0 -> 0; 2 -> 3 |
| verbs3 1337 | 50 | 40 -> 1 | 6 -> 41 (82.0%) | 0 -> 0 | 3,993 / 3,993 | 0 -> 0; 2 -> 3 |
| verbs3 seed 2 | 50 | 47 -> 4 | 0 -> 42 (84.0%) | 0 -> 0 | 3,993 / 3,993 | 0 -> 0; 2 -> 2 |
| verbs3 seed 3 | 50 | 50 -> 4 | 0 -> 32 (64.0%) | 8 -> 1 | 3,993 / 3,993 | 0 -> 0; 2 -> 3 |

Every unreached natural-frame line drew the identical reply (156 of 156 a chat2 run, 130 of 130 a verbs3 run).

**The garble column is a broken instrument, and is not reported as a number.** `wordfirst_talk.spelt_words` excuses words he says in his own deck replies only for decks named in `DECKS`, and `wordfirst_verbs3` is not there; so on verbs3 it flags "exciting", "stack", "smooth", "letting", "belongs" -- real words in clean replies -- 39 of 150 on and 74 of 150 off. Off, most flags are the made-up word inside an admission ("I am not sure what nased means."). On chat2 (in `DECKS`) it reads 13 -> 2 of 72, pooled. By hand, of the 40 `handcheck` replies, 2 are garbled ("the whole house makes you always exaring", "a clean closet makes getting fun").

**The classifier, by hand** (`handcheck`, 40 option-on replies on reached lines, all six runs): I agree with its admitted / not on 40 of 40. These are statements, so finding 376's hole (bare declines of a request) does not reach them. What "not admitted" hides: in-world is not the right verb. "Mailed my application." is answered as "you plan to invite your application" (verbs3 1337) and "you have to cancel your application" (seed 2); "Phoned my grandma." as "you called your grandma" (right); "Located my recipe" as "you found your recipe" (right). Read the kept column as "answered the thing in his world", a bound on "understood the line".

## Twelve exchanges, off and on (greedy; six chat2 1337, six verbs3 seed 3, drawn at random)

1. chat2 -- "Sold my instrument last weekend." Off: "I do not think I know thold your week." On: "Ah, okay, the best thing to do is put the money from the instrument aside for something you want."
2. chat2 -- "Saw my family earlier this week." Off: "I am missing the start of that." On: "Oh yay, a quiet family has a lot of lifech." **Garbled on.**
3. chat2 -- "Joined my orchestra the other day." Off: "Oh wow, an orchestra puts each part of a day." On: "Oh yay, an orchestra puts new players where they fit."
4. chat2 -- "Practiced my presentation." Off: "I do not think I know hurt, ..." On: "Oh wow, you practiced your presentation, that sounds great. The hard work work of a place is but it is worth checking." **Garbled second sentence.**
5. chat2 -- "Spilled a little milk on my document again." Off: "I do not think I know hurt, my world is pretty small." On: "Oh no, I am so sorry you spilled a little milk on your document. It may look a little different, but it should still be fine."
6. chat2 -- "Passed the assessment yesterday morning." Off: "I do not think I know hurt, my world is pretty small." On: "Wow, you passed the assessment yesterday morning! You should be proud."
7. verbs3 -- "Blanked on the tax this afternoon." Off: "I am not sure what that says, ..." On: "Oh no, a real sorry goes a long way." **On topic for a person, wrong for a tax.**
8. verbs3 -- "Ordered a sandwich this morning." Off: "I am not sure what surf means, ..." On: "Oh hey, you ordered a sandwich, nice. A good meal can turn the whole day around."
9. verbs3 -- "Blanked on my experiment." Off: "I am not sure what that says, the experiment is not words I know." On: "Oh, you blanked on your experiment, that is never fun. It is a good idea to send a quick sorry."
10. verbs3 -- "Mailed my application." Off: "I am not sure what that says, ..." On: "Okay, you need to send your application. It is a good idea to check the date it is due." **Wrong tense: read as a plan.**
11. verbs3 -- "Phoned my grandma." Off: "I am not sure what that says, the set of words I know is small." On: "Oh, you called your grandma, that is so nice. A call like that can make a day better for your grandma."
12. verbs3 -- "Damaged my fence." Off: "I am not sure what that says, ..." On: "If I were you, I would check if the fence belongs to you or the people next door."

## Blind sheet (`sheet`, `tally`; `wordfirst_midstart__blind*`)

Every sheet A-D line the option changes under chat2 (15), chat2 seeds 1337 and 2, one default reply off and one on (seed 3781 + line, the same draw for both), 60 replies shuffled with the arm hidden, labelled by finding 373's rule before the key was opened. Same page: off 16, on 12 of 30. Pairs: **2 moved on, 6 moved off, 22 same.** Garbled 3 -> 6.

**The cause, from the raw text, unblinded after the tally.** Five of the six moves off are the four wh-questions: "Who made you?" -> " who made you?" was answered as a check-in at both seeds ("Good, and thanks for checking in on me. How is life with you?", "Things are always quiet for me, so this is nice."), "Where do you live?" and "Who wrote the first novel?" each drew "I do not have the part that came before" once, and "Where do bananas grow" drew a garble. Mid-line, ` who` and ` where` are the relative words ("the friend who ...") -- the lowered space-led piece carries the word but not its question-opening role. The capital space-led ` Who` and ` Where` are whole pieces under both tokenizers (` Who` after a sentence mark); `case="cap"` would have given those, and was not run. The sixth move off is a garble ("So nice to hear about feeling through your super feeling."). The two moves on: "Feeling pretty content tonight." (an admission that now names "content" rightly) and "Say something." (a fragment read became "I am not much good at that, ... How is it going on your side?"). On the four bare-past sheet lines ("Made pancakes", "Made a huge pot of chili", "Found a leak", "Washed the car and ...") nothing moved onto the page: chili was "I could not read that" both ways, "Found a leak under the sink" became "Hey, you found a leak from home, I am so glad. That must be such a relief" -- the found-a-lost-thing reading, wrong for a leak.

## Predictions (pre-registered in `scripts/probe_wordfirst_midstart.py`, ec5649c3)

| # | prediction (odds; mine) | result | |
|---|---|---|---|
| 1 | unchanged lines byte-identical, at most 3% of held-back lines change (90%; 97%) | 3 of 3,996; 3,993 of 3,993 on all six; unreached `nat` identical | held |
| 2 | chat2: admitted under half the reached lines, every seed (45%; 75%) | 0 / 0 / 1 of 24 | held |
| 3 | verbs3: admitted under a third, kept at least 60%, every seed (50%; 60%) | 1 / 4 / 4 of 50; 82.0 / 84.0 / 64.0% | held |
| 4 | changed held-back lines: no worse by 3 points, read pooled over 18 replies (70%; 60%) | false fallback 0 -> 0; kept 11 -> 17 of 18 | held |
| 5 | blind: more pairs move on than off (50%; 55%) | 2 on, 6 off, 22 same | failed |
| 6 | count fragment and garble, off and on | fragment 8 -> 1 of 72 (chat2), 8 -> 1 of 150 (verbs3); garble see above | reported |
| 7 | mine: chat2 fragment fewer on; garbled on no more than off + 5 (70%) | 8 -> 1; 13 -> 2 | held |
| 8 | mine: verbs3's kept share above chat2's, pooled (65%) | 115 / 150 (76.7%) against 62 / 72 (86.1%) | failed |

**The call, as written: Works** -- rows 1, 2 and 4 held. Row 5, beside it, failed, and its cause is the wh-question openers, which the rule reaches as a side effect. Row 8 failed on verbs3 seed 3 (64.0%), where on-topic replies more often drop the thing ("Oh, I hope there is some left.").

## What it says

His understanding of " bought" is not tied to the place he learned it: placed where no trained line ever put a space-led piece, it is read as the verb, and a line he answered "I do not think I know hurt" becomes "Wow, you passed the assessment yesterday morning!". The bare-past failure of findings 376 and 377 was the tokenizer's line-start vocabulary, not the frame and not the model. But a piece carries its mid-line role with it: ` who` is the relative, so a lowered wh-question opener reads as something else. The rule as built helps the bare past and hurts the wh-question, and the sheets hold more of the second than the first.

**The tokenizer-side fix, for the next deck (not built).** Give the line-start vocabulary every word the mid-line vocabulary holds (the no-space form of each whole ` word`, at least lower case, and the capitalised no-space form of each whole ` Word`), and let the casual-typing lines open on a sample of bare pasts so the line-start ids are trained, not only present. Until then, a narrower runtime rule -- the mid-line piece only when the word is not a question word, or the capitalised ` Who` where it is whole -- is the next cheap read.

## What it does not settle

Whether the capital form (` Who`, ` Where`, ` Feeling`) would keep the wh-questions on the page -- not run. Whether the gain holds outside the 24 / 50 `past_drop` lines: the sheets hold only four bare-past lines, and none moved. The blind sheet is one reader, 30 pairs on 15 lines; six moves off of 30 on 4 wh lines is a cause, the rest is within draw noise. The kept column counts the thing word, not the right verb (lines 7, 10 above). The garble instrument is broken for verbs3 (above).

## Reproduce

    python scripts/probe_wordfirst_midstart.py count       # no model
    python scripts/probe_wordfirst_midstart.py raw         # my 25 lines, chat2 seed 1337: off, low, cap
    python scripts/probe_wordfirst_midstart.py decode      # CPU, a few minutes: six runs, greedy, option on
    python scripts/probe_wordfirst_midstart.py auto
    python scripts/probe_wordfirst_midstart.py handcheck
    python scripts/probe_wordfirst_midstart.py sheet       # then label wordfirst_midstart__blind_labels.txt
    python scripts/probe_wordfirst_midstart.py tally

`wordfirst_midstart__replies.json` stays local; the option-off replies are finding 376's local `wordfirst_verbs3__replies.json`.

**Cost:** 2026-12-08 by the machine's clock, 20:27 to 20:42 (about 15 minutes as the clock reads it), about 60 calls, CPU only: the option and its headers, counts, the hand read (25 lines x 3 forms x 2 draws, ~1 min), the pre-registration commit, the decode (six runs x 4,176 greedy lines, ~6 min), the 60-reply blind sheet labelled by hand, this finding. No GPU, no build, no training.
