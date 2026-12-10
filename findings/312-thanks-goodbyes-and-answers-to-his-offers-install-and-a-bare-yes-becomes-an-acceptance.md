# Thanks, goodbyes and offer answers install; a bare yes becomes an acceptance

**Full result:** A new whole-conversation score (`scripts/probe_textworld_chats.py`: twenty ten-message chats read blind by hand) found version 18 coherent inside its world (94 and 93 of 100 replies) and lost in real chat: 42 of 100 at both seeds, no chat clean. Two thirds of the slips came from messages with no news in them. The owner (2026-12-01): build them "proper as generators have found". Version 19 (`scripts/gen_textworld19.py`) adds four turns, each designed against GENERATORS.md section 3:
- **Answers to his offers** (85,398). The same eight yes-words and seven no-words follow four kinds of offer (talk, something he does, something together, something he asks of you), and his reply depends on the kind.
- **Thank you** (42,856). Every wording follows good and bad replies at the same share, and his reply follows the mood.
- **Short answers to "How are you?"** (26,295). "Okay." is a so-so answer here and a yes after an offer.
- **Goodbyes** (139,959). Going to sleep or just going; they always end the chat.

The new turns sit after your greeting only, so version 16's distances hold. Eight wordings are held out of training. Rule 10's no-repeat check over his whole speech caught two composed slips before training. Two seeds, read blind by hand (pre-registration in `configs/nano1m_textworld19.py`). **The no-news turns install: 271 of 280 replies make sense, 215 of 216 on trained wordings and 56 of 64 on held ones. Real chats rise from 42 and 42 to 65 and 59 of 100, with 3 and 2 chats clean (from 0).** Thank-you slips fall from 13 to 1 and goodbye slips from 16 to 0. Nothing regresses:
- World chats: 95 and 96 of 100.
- Reactions: 173 of 176.
- Greetings: 320 of 320.
- Version 4's questions: known 14/14 and far 8/8 at both seeds.

One new failure is the data's own shortcut. In training "Yes.", "No.", "Okay." and "Sure." only ever follow an offer, so said with no offer before them they get an offer's answer: "Yes." → "You are the best!", "Okay." → "Done! Leave it to me." That is 27 of the 76 real-chat misses, about as many as short answers caused before (~37). The held "Doing great!" fails (1 of 8): every trained good answer was one or two words. Predictions: no-news 90%+/75%+ right; real chats 60+ right at one seed, 59 at the other; short-answer slips down by two thirds wrong; clean chats, world chats and no-regression right.

**Cost:** 2026-12-01: the chat probe (20 scripts, one instrument hole fixed: 250 ids of history left room for ~6 words of reply), the generator and five build passes (two rule-10 slips, one wrong line read by hand, one guard too strict, one heredoc), two runs of ~62-93 s on the 3080, decodes on CPU (~6 min), a blind hand read of 280 no-news replies, 800 chat replies across both versions, 176 reactions, 320 greetings and 60 question points (~45 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with answers to his offers, thanks, short answers and goodbyes built to the generator rules, does he answer a message with no news, and does a real chat hold together longer?

## The read

`python scripts/probe_textworld15.py decode|tally --world 19 --tests nonews_tests --tag textworld19n`; `python scripts/probe_textworld_chats.py decode|tally --world 19` (and `--world 18` for the baseline); version 18's reaction, greeting and version 4 probes with `--world 19`. Replies, blind files, keys and labels are in `evals/results/textworld19n__*`, `textworld19c__*`, `textworld18c__*`, `textworld19r__*`, `textworld19g__*` and `textworld19__*`.

| hand read (blind, both seeds) | v18 | **v19** |
|---|---|---|
| no-news prompts, trained wordings | -- | **215/216** |
| no-news prompts, held wordings | -- | **56/64** ("Doing great!" 1/8) |
| real chats: replies that make sense | 42, 42 of 100 | **65, 59** |
| real chats: no slip at all | 0, 0 of 10 | **3, 2** |
| world chats: replies; clean | 94, 93; 6, 4 | 95, 96; 7, 8 |
| reactions / greetings | 174/176, 318/320 | 173/176, 320/320 |
| version 4: known / far / held kind | 14, 8, 6 and 3 | 14, 8, 5 and 5 |

Real-chat misses by kind, both seeds together:

| | v18 | v19 |
|---|---|---|
| short answers / bare yes | ~37 | 27 |
| questions to him | ~20 | 20 |
| small talk | ~15 | 16 |
| goodbyes | ~16 | **0** |
| thank you | ~13 | **1** |
| answering him with new detail | 7 | 8 |
| mixed moods, mismatches | 3 | 4 |

His replies, seed blind. After "Want to talk about it?" / "Yes.": "Okay, I am listening.", "Take your time, I am listening." After "Want me to come over?" / "No.": "That is okay, the offer stands." After "Can I see the painting?" / "Not today.": "That is fine, I will live." After "I am here if you want to talk." / "Thank you!": "Of course. I am always here for you." After "You did it! You earned this." / "Thank you!": "Of course! I am so happy for you." To "Good night!": "Night night! See you tomorrow." In a real chat, "Thank you!" five times got five fitting replies, and "Okay, talk to you later!" got "Bye! Talk soon."

## What it means

**A decision whose cue is in the bytes installs at once.** Each new turn is decided by something he can see one line back: what he offered, the mood of what he just said, the words of the goodbye. All four installed at both seeds on the first build, and the held wordings mostly carried ("Thanks a lot!", "Yes, I would love that.", "No, that is okay.", "Talk soon!" all 8 of 8).

**The bare yes is rule 1 in the data, not a model limit.** Every "Yes." in training followed an offer, so "an offer was made" was never something he had to read: the word alone settled it. In real chat a yes often follows a question that is not an offer ("Did you check your pockets?") or nothing at all. The fix is the same as every earlier shortcut. Show "Yes." and "No." after his yes/no follow-up questions too, with replies that depend on the question. Then the word stops settling the reply and he has to read what came before. That is the section version 19 left out on purpose (its docstring), and this read says it comes next.

**What still breaks real chats is two sections nobody has built:** questions to him (20) and small talk (16). Together they are half of what is left.

**One held miss says what to vary next.** "Doing great!" read as bad news or garbled, while "Not too good." and "Just okay." carried. Trained good answers were all one or two words ("Good.", "Great!"), so a "Doing ___" shape was new. That is rule 12: vary the shape of each answer, not only its words.

**What it does not say.** One corpus draw, one reader, ten chat scripts written before the arm. The scripts' lines are fixed, so a slip early can make later lines mismatch what he asked.
