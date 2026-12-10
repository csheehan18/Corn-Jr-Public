# Small talk said alone installs, and real chats reach 80

**Full result:** Finding 313 left small talk as 16 of the 59 real-chat misses. In the world, "it is so sunny today" and "I want a quiche for lunch" only ever rode as a tail after news ("... Also, it is so sunny today."). So said alone they got a news reaction: "It is really windy out." → "Yay, I love that.". Version 21 (`scripts/gen_textworld21.py`, owner "Small talk") adds small-talk remarks said on their own, about 145,000 turns in thirteen kinds, each with five replies:
- **Weather:** sun or warm; rain; gray; cold or snow; wind.
- **Food you want, something you need.**
- **A place you walked past.**
- **Someone working on a thing with you, someone telling you about something.**
- **A test next week, a ride you almost missed.**
- **Someone's new pet**, named with the world's made-up names.

Every remark still rides as a news tail about 11,600 times. That is the twin: the same words get a news reaction after news and a small-talk reply said alone. Every reply fits every remark of its kind: rain lines fit a drizzle and a downpour, cold lines fit freezing and snow. Remarks sit after a reply that asks nothing, from your greeting on, one to three in a row. A sixth of the answers to an open "How are you?" are a remark.

Held out: the wording "It is so nice out.", the shape "I really want {x} for lunch.", and two person-by-kind cells. The build caught two slips before training:
- Two replies were also news openers.
- Pet names came from version 2's real-name list, which put 273 whole names in the vocabulary. They were swapped for the world's made-up names.

Two seeds, read blind by hand (pre-registration in `configs/nano1m_textworld21.py`). **Small talk installs: 174 of 176 replies make sense on trained remarks, 32 of 40 on held ones. Real chats reach 80 and 80 of 100 (version 20: 70, 71), and small-talk slips fall from 16 to 0. Both small-talk chats run clean at both seeds.** World chats score 99 and 99; the two misses are new — a held object named as the wrong thing ("You can always start the kite again." after the quilt). Nothing else regresses:
- Yes/no: 142 of 144 trained, 42 of 48 held (version 20: 139, 35). The bare yes reads 8 of 8 (4).
- No-news: 269 of 280.
- Reactions: 176 of 176.
- Greetings: 318 of 320.
- Version 4: known 14/14, far 7 and 8.

Clean real chats are 3 and 4 of 10 (version 20: 4, 5). Predictions:
- Right: trained, held, real-chat replies, small-talk slips, world chats, no-regression.
- Wrong: clean chats 4-6 (3 at seed 1337).

**Cost:** 2026-12-01: generator and three build passes (two replies shared with news openers, version 2's pet names, held objects in remarks), two runs of ~62-74 s on the 3080, decodes on CPU (~8 min). One instrument hole fixed: the chat probe re-encoded his replies as text, and "no" + "thing" decoded to "nothing", which the closed vocabulary cannot encode. It now carries his ids forward; version 20 re-decodes identically, 40 of 40 chats. Blind hand read of 216 small-talk replies, 400 chat replies, 192 yes/no, 280 no-news, 176 reactions, 320 greetings and 60 question points (~50 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with small talk said alone, each kind with its own reply, does he answer a remark instead of reacting to it as news, and does a real chat hold longer?

## The read

`python scripts/probe_textworld15.py decode|tally --world 21 --tests smalltalk_tests --tag textworld21s`; `python scripts/probe_textworld_chats.py decode|tally --world 21`; version 20's yes/no, no-news, reaction, greeting and version 4 probes with `--world 21`. Replies, blind files, keys and labels are in `evals/results/textworld21s__*`, `textworld21c__*`, `textworld21y__*`, `textworld21n__*`, `textworld21r__*`, `textworld21g__*` and `textworld21__*`.

| hand read (blind, both seeds) | v19 | v20 | **v21** |
|---|---|---|---|
| small-talk prompts, trained / held | -- | -- | **174/176**, 32/40 |
| real chats: replies; clean | 65, 59; 3, 2 | 70, 71; 4, 5 | **80, 80**; 3, 4 |
| world chats: replies; clean | 95, 96; 7, 8 | 100, 100; 10, 10 | 99, 99; 9, 9 |
| yes/no prompts, trained / held | -- | 139/144, 35/48 | 142/144, 42/48 |
| no-news prompts | 271/280 | 266/280 | 269/280 |
| reactions / greetings | 173, 320 | 172, 318 | 176, 318 |
| version 4: known / far | 14, 8 | 14, 7-8 | 14, 7-8 |

Real-chat misses by kind, both seeds:

| | v19 | v20 | v21 |
|---|---|---|---|
| questions to him | 20 | 20 | 18 |
| small talk | 16 | 16 | **0** |
| short answers / bare yes | 27 | 12 | 12 (bare yes 2) |
| answering him with new detail | 8 | 6 | 5 |
| mixed moods, mismatches | 4 | 5 | 5 |

The held reads: "I really want a quiche for lunch." 8 of 8, your cousin telling you about something 8 of 8, a friend working on a thing with you 8 of 8. "It is so nice out." is 8 of 16. It drew a shopping line, "Got it.", "Aw, you are welcome!", and three times the wind line "Wow, be careful out there." after the lead "Wow,".

His replies, seed blind. In the small-talk chat: "It is so sunny today." → "Lucky you! Soak it up."; "It is raining a little." → "Rainy days are good for tea."; "The sky is so gray today." → "Aw, gray days are tough."; "I need a new thermos." → "Ooh, shopping! Have fun."; "Okay, I have to go." → "Bye for now!". After news: "Pretty good! I went to the beach today and loved it." / ... / "Yes, it was so warm out." → "Ooh, that sounds lovely.". "My neighbor has a puppy named Tobolu." → "I want to meet Tobolu!".

## What it means

**The twin worked again: where a remark stands decides what it is.** The same words ride after news 11,600 times and alone 12,000 times, with different replies, and he tells them apart. That covers a remark after news, alone, after your greeting, and in a run of eight. Reactions to news with a weather tail did not start answering the tail (176 of 176), which was the pre-registered risk.

**A held wording fails where its words lean on another kind.** "Nice out" is a new weather wording made of known words. Half its replies were right; the rest followed the nearest surface: "Wow," leads the wind remark as often as any other, "nice" is in a dozen of his lines, and "out" ends the wind remark. The cue the reply must follow, good weather, sits in a word ("nice") whose other uses are not about weather. Rule 13 again: the trained remarks named the weather with a word only weather uses.

**What is left in real chat is mostly questions to him, and he is already reaching for an answer.** Asked "What are you up to?", he said "Nothing much going on." That line is only ever yours in training, your answer to "How are you?" (2,365 times), never his. After a bare yes he once said "So, it is so sunny today.", a remark that is also only yours. With no lines of his own for being asked, he borrows yours. The next section gives him his own: questions about him, answered in his voice.

**What it does not say.** One corpus draw, one reader, chat scripts written before version 19. Clean chats moved down by one at each seed, inside the spread a fixed script allows: one early slip makes later lines mismatch.

**Later:** finding 315 built questions about him (about-him slips 18 -> 0, real chats 90 and 89), and found the `name:` header broke his copying.
