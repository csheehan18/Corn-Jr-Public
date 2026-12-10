# A yes or no reads his question, and world chats run clean

**Full result:** Finding 312's no-news section left a shortcut: in its data "Yes.", "No.", "Okay." and "Sure." only ever followed an offer, so a yes after anything else got an acceptance (27 of 76 real-chat misses). Version 20 (`scripts/gen_textworld20.py`, owner "Yes") shows yes and no after his ordinary yes/no questions, 90,000 turns, sorted into ten kinds by what the question means:
- yes is good and no a small miss ("Did you take any pictures?")
- yes is good and no real trouble ("Did you still make it on time?")
- yes is bad ("Were you late?")
- his suggestion ("Did you check your pockets?")
- how hard it was; have you eaten; what is behind it; a pet's trick; "Is there anything I can do?"

It also adds "Okay.", "Yes.", "True.", "I know." and "Sure." after a reply with no question (25,450), answered by mood. "Yes." now follows offers 5,511 times, his questions 6,131 and plain lines 4,346, so the word alone settles nothing. Answers that agree with the question ("Yes, I did.") are drawn only where they agree, under a guard. Version 19's missed together-offer ("Can we go to the beach together next time?") joins the offers. Hand-reading the first build found "Oh no, I am sorry." after a missed photo, which was too strong, so that kind was split. Two seeds, read blind by hand (pre-registration in `configs/nano1m_textworld20.py`). **He reads the question: 139 of 144 yes/no replies make sense on trained wordings (35 of 48 held). World chats run clean, 100 of 100 replies at both seeds with every chat clean (version 19: 95, 96), and real chats reach 70 and 71 of 100, with 4 and 5 clean (version 19: 65, 59; 3, 2).** Bare-yes slips fall from 27 to 12. Regressions:
- No-news prompts: 266 of 280 (version 19: 271). The held goodbyes "Okay, heading to bed." (4 of 8, from 7) and "Talk soon!" (6 of 8, from 8) slipped, and "Doing great!" stays at 1.
- Reactions: 172 of 176. Greetings: 318 of 320. Version 4's known questions 14/14 and far 7 and 8.

The bare yes after "Yay, good!" splits by seed: 4 of 4 at seed 1337, 0 of 4 at 1338 ("Okay, I am listening." to an offer never made). Predictions: trained, real chats, clean chats, world chats and no-regression right; held 75%+ wrong (73%); bare-yes slips to 10 or fewer wrong (12).

**Cost:** 2026-12-01: generator and three build passes (a regex placed inside the wrong group, a kind split after a hand read, a flippant line replaced), two runs of ~62-76 s on the 3080, decodes on CPU (~7 min), a blind hand read of 192 yes/no replies, 400 chat replies, 280 no-news replies, 176 reactions, 320 greetings and 60 question points (~45 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with yes and no after his ordinary questions, each kind of question with its own reply, does a bare yes stop being read as an acceptance, and does a real chat hold longer?

## The read

`python scripts/probe_textworld15.py decode|tally --world 20 --tests yn_tests --tag textworld20y`; `python scripts/probe_textworld_chats.py decode|tally --world 20`; version 19's no-news, reaction, greeting and version 4 probes with `--world 20`. Replies, blind files, keys and labels are in `evals/results/textworld20y__*`, `textworld20c__*`, `textworld20n__*`, `textworld20r__*`, `textworld20g__*` and `textworld20__*`.

| hand read (blind, both seeds) | v18 | v19 | **v20** |
|---|---|---|---|
| yes/no prompts, trained / held | -- | -- | **139/144**, 35/48 |
| real chats: replies; clean | 42, 42; 0, 0 | 65, 59; 3, 2 | **70, 71; 4, 5** |
| world chats: replies; clean | 94, 93; 6, 4 | 95, 96; 7, 8 | **100, 100; 10, 10** |
| no-news prompts | -- | 271/280 | 266/280 |
| reactions / greetings | 174, 318 | 173, 320 | 172, 318 |
| version 4: known / far | 14, 8 | 14, 8 | 14, 7-8 |

Real-chat misses by kind, both seeds:

| | v18 | v19 | v20 |
|---|---|---|---|
| short answers / bare yes | ~37 | 27 | **12** |
| questions to him | ~20 | 20 | 20 |
| small talk | ~15 | 16 | 16 |
| goodbyes / thank you | ~29 | 1 | 0 |
| answering him with new detail | 7 | 8 | 6 |
| mixed moods, mismatches | 3 | 4 | 5 |

His replies, seed blind. "Did you get there early?" / "Yes." → "Oh, that is the best."; / "No." → "Aw, maybe next time." "Were you late?" / "Yes." → "Aw, that is a shame."; / "No." → "Phew, that is good." "Did you check your pockets?" / "No, I did not." → "Try that first, just in case." "Have you eaten anything today?" / "No, not yet." → "Please eat something soon." "It has to be somewhere." / "I know." → "I know it is hard. I am here." In a real chat: "Did you check your bag?" / "Yes." → "Good call."; "Hey!" / "Good." / "Yes." → "Okay! Anything else going on?".

## What it means

**The same "Yes." now gets opposite replies, and the question decides.** The twin worked: after a good-if-yes question he is glad, after a bad-if-yes question he is sorry, after a suggestion he says "good thinking" or "try that". That is the meaning of his own question deciding his reply, at 1M, from data where no answer word could settle it.

**Every line fitting every question of its kind is what made it clean.** The world chats reached 100 of 100 because no reply line was drawn in a place it does not fit. The first build failed that rule once (sorry for a missed photo); a hand read caught it and the kind was split.

**What is left in real chat is two sections, and they are now most of it.** Questions to him (20) and small talk (16) are 36 of 59 misses. Bare yes (12) remains where nothing in the chat says what the yes means ("Yes." after "Okay. I am here if that changes.").

**Held wordings soften as the world grows.** Three held goodbyes and "Fair enough." read worse than in version 19, while every trained wording held. More kinds of no-news turn make each held wording's nearest trained neighbour less certain. One draw and two seeds cannot separate that from noise; the held column is a bound.

**What it does not say.** One corpus draw, one reader, chat scripts written before version 19.

**Later:** finding 314 built the small-talk section this read called for: small-talk slips 16 -> 0, real chats 80 and 80.
