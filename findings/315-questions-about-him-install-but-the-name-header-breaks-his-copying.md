# Questions about him install, but the name header breaks his copying

**Full result:** Finding 314 left questions to him as 18 of the 40 real-chat misses. Asked "What are you up to?", he answered with your own line. Version 22 (`scripts/gen_textworld22.py`) follows the owner's "Yeah remember he's Corn-Jr" and his choice of the 1.0 design: the name rides on a `name:` header he copies, never in the weights. Every conversation opens with `name: X`: a made-up name 70% of the time, such a name plus "-Jr" 20%, and "Corn-Jr" 10% (248,802 distinct names). Questions about him come in thirteen kinds, about 153,000 turns:
- **His name**, copied from the header.
- **How he is, what he is up to, whether he is busy, his day.**
- **Food and pets.**
- **Feelings.**
- **Is he an AI** (yes first) **or a person** (no first).
- **Who made him, where he lives, what you should do.**

Every line is true of any copy: a small AI on this computer, trained from scratch, with no food, pets or days of his own, said for the topic asked. Two seeds, read blind by hand (pre-registration in `configs/nano1m_textworld22.py`).

**The self installs:** 109 of 112 replies make sense on trained kinds that don't need the name. Real chats rise from 80 and 80 to 90 and 89 of 100, and questions to him go from 18 misses to 0. Both about-him chats run clean at both seeds: "Do you like pizza?" → "I cannot eat, but pizza sounds so good!", "Are you happy?" → "Not really, I am an AI. But our chats make my day."

**The name does not install, and the header broke copying everywhere.** With "Corn-Jr" in the header he says it 10 of 16 times. With a header name he has never seen he says it whole once in 24: "Mirazi" comes back as Firazi, Murazi, Kurazi; "Rozufo" as Dazufo, Sezufo, Nuzufo. The end is copied and the first syllable is not. The same failure appears in places version 21 got right:
- **Pet names in the greeting probe:** 304 of 320 (version 21: 318). "Lute" came back as Bite, Kute, Late, Gite.
- **Things in world chats:** 93 and 95 of 100 (99, 99). "You can always start the sculpture again." after the quilt; pretzels for brownies.
- **Version 4's held kinds:** 0 and 2 of 8 (6, 7). The version 4 probe now opens at a conversation boundary with the header, so this row is a bound.

A one-step read of the odds says why. After "My neighbor has a puppy named Mirazi." / "I want to meet", versions 18-21 put 0.96-0.98 on " Mi" (24 of 24 new names). Version 22 puts 0.01 and 0.10 there, and spreads about 0.02 over every first syllable.

Other regressions are small:
- Small talk: 170 of 176 (the misses are pet names).
- Yes/no: 142 of 144.
- No-news: 272 of 280. The held "Doing great!" is 6 of 8, from 0.
- Reactions: 175 of 176.

Predictions:
- Right: real chats, about-him slips, world chats (93 and 95, near the 95 line), no-news, reactions.
- Wrong: names copied (pre-registered 20 or more of 24; it was 1), clean chats (4 and 4 of 10, pre-registered 5 or more), greetings (304 of 320, line 310).

**Cost:** 2026-12-01: generator and four build passes (a self line rule 10 could never draw, a short answer after his advice, a both-sides check keyed on first words, test names already in training), probes given a header switch, two runs of ~61-74 s on the 3080, decodes on CPU (~8 min). Blind hand read of 240 about-him replies, 400 chat replies, 216 small-talk, 192 yes/no, 280 no-news, 176 reactions, 320 greetings and 60 question points (~60 min). Two one-step slot reads across six versions (~3 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with questions about him and his name on a header he copies, does he answer as himself, and does a real chat hold longer?

## The read

`python scripts/probe_textworld15.py decode|tally --world 22 --tests about_tests --tag textworld22a` (each copy row names its own header). `python scripts/probe_textworld_chats.py decode|tally --world 22`. Version 21's small-talk, yes/no, no-news, reaction, greeting and version 4 probes with `--world 22`. Every probe now opens with `name: Corn-Jr` from world 22 on (`--header` overrides it).

| hand read (blind, both seeds) | v21 | **v22** |
|---|---|---|
| about-him, trained kinds without the name | -- | **109/112** |
| about-him, name rows (Corn-Jr; new names) | -- | 10/16; **1/24** |
| about-him, held wordings | -- | 56/80 |
| real chats: replies; clean | 80, 80; 3, 4 | **90, 89**; 4, 4 |
| world chats: replies; clean | 99, 99; 9, 9 | 93, 95; 5, 6 |
| small talk, trained / held | 174/176, 32/40 | 170/176, 28/40 |
| yes/no, trained / held | 142/144, 42/48 | 142/144, 41/48 |
| no-news; reactions; greetings | 269; 176; 318 | 272; 175; 304 |
| version 4: known / held kind / far | 14, 6-7, 7-8 | 13, 0-2, 7 |

The slot read: the mean probability of the right first syllable, over 24 names never in training.

| | v18 | v20 | v21 | **v22** |
|---|---|---|---|---|
| pet name in your message, both seeds | 0.98, 0.98 | 0.97, 0.97 | 0.96, 0.97 | **0.01, 0.10** |
| header name, asked at once | -- | -- | -- | 0.01, 0.08 |
| P(" Corn") under `name: Corn-Jr` | -- | -- | -- | 0.13, 0.97 |

Real-chat misses by kind, both seeds: questions to him 18 → 0, small talk 0 → 0, short answers and bare yes 12 → 12, new detail and mismatches 10 → 9.

## What it means

**The self is a decision whose cue is in the bytes, and it installed like every one before it.** The question asked decides the line; each line fits every question of its kind. Asked about himself, he no longer borrows your lines.

**The header taught him that a name slot is a guess.** In training the header was a fresh, unpredictable name on every conversation, and his reply copied it in only 3% of them. In 40% of those, the window (256 tokens from a random offset) did not reach back to the header (median distance 98 tokens). So at many training name slots the right answer was a name he could not see. Fill such a slot often enough and the cheapest rule (rule 1) is a spread over every first syllable, and that is what he learned. It overrides the copy from your own message right before, which versions 18-21 had at 0.97. Seed 1338 kept half the copy and read "Corn-Jr" at 0.97; seed 1337 kept neither.

**What is untested.** Whether the header's mere presence breaks it (a fresh name nobody uses, on every conversation), or only the name answers trained without it in view. A no-header twin of version 22 separates them. One corpus draw, one reader.

**Later:** finding 316 ran the twins: without the header copying returns (0.96); with the header but no name answers three seeds of four copy; version 22 breaks at four of four. The name answers trained out of view are the main cause.

**Later:** finding 318: at 2x and 3x the budget copying returns (0.97-0.98) and new header names copy whole -- the cause was a world outgrowing its fixed budget (0.84 passes), not the header.
