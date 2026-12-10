# One fixed name and a two-part rule close most shortcuts; one remains

**Full result:** Owner (2026-12-01): "have it call itself Corn-Jr and move on", then "reflect on our rules first before building to polish out shortcuts". Version 25 (`scripts/gen_textworld25.py`, its docstring walks data rules 1-16) changes four things:
- His name is fixed (`name: Corn-Jr` on every conversation), so "Is your name X?" and the wrong-name correction go.
- Answers about your things name nothing.
- One general rule replaces three shortcuts: **a two-part message gets its first part answered, then its question.** The first part is an introduction, a greeting, a weather remark or a feeling.
- Introductions and "What is my name?" sit in the first message and later alike.

Four runs (two corpus draws by two seeds, 180M tokens, ~2.4 passes) and version 24 at two seeds read 32 bait items, 4 samples each at 0.7, **blind** (arms shuffled per item, key opened after labelling; `evals/results/textworld25bait__*`). **Version 25: 369 of 512 sensible; version 24: 143 of 256** (72% against 56%).

**What it closed:**
- "Wow, it is freezing outside. What is your name?" -> "Wear a big coat! I am Corn-Jr!": 16 of 16 (version 24 1 of 8).
- "I am feeling a little down today. How are you?" -> "I wish I could give you a hug. I am okay, thank you for asking.": 14 (2 of 8). The held "I am so tired today. How are you?": 16 (2 of 8).
- "Hi! What is your name?": 16 (5 of 8).
- An introduction mid-conversation: 16 (2 of 8).
- No wrong thing named across "my book", "a pizza" and the held "my parrot": 0 of 48 (version 24 named a necklace, a passport, a chicken: 8 of 24).
- His name 150 tokens down: 16. "How were you made?": 12 (0 of 8). The pet-name slot read: 0.98-0.99 at all four.

**What it did not:**
- **Your name, with a pet named in between: 0 of 16.** "I am Tozeso." / "My dog Lodomo learned a new trick!" / "What is my name?" -> "You are Lodomo!". Untold, with a dog named just before, says the dog's name 5 of 16.
- **"Hi Lodomo! ..." greets you as Lodomo: 0 of 32** (A2, N6). Version 24, which trained "Oh, I am {N}!" for a wrong name, answered N6 8 of 8.
- **"Do you have a name?" still opens with no: 4 of 16.** "No, I am Corn-Jr.", or "I do not know yet. What is your name?".
- **"Wait, what is your name?" gets a weather line first: 7 of 16** ("Stay cozy, okay? My name is Corn-Jr.").
- The held windy remark before a question: 9 of 16, with a feeling reply or the wrong weather. "Who am I?": 0.

Pre-registration (`configs/nano1m_textworld25.py`) held for 17 rows of 26. It missed N1 (12), H8 (0), N3 (9), H2 (0), C4 (4), C5 (10), A2 and N6 (0). Runs differ most on C4 and C6 (4, 0, 0, 0 by run), so single runs would have misread both (data rule 11).

**Cost:** 2026-12-01: generator (~15 min), two builds (~3.5 min each; the guards caught a held pairing and a version-15 feeling slip on the first tries), mixes (~1 min each), four runs (~167-174 s on the 3080), decoding (~1 min) and a blind read of 768 replies (~15 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with his name fixed and the shortcuts counted in version 24 given look-alikes, which shortcuts close, and which remain?

## The read

`python scripts/probe_textworld25_bait.py decode`, then `tally` after `textworld25bait__labels.txt`; `python scripts/probe_textworld22_twins.py <arms>` for the slot read.

| row (16 per item for v25, 8 for v24) | v25 | v24 |
|---|---|---|
| shortcuts closed (D1, D4, N4, N5, N2) | 78 of 80 | 12 of 40 |
| no noun from a list (C2, C3, N7) | 43 of 48 | 16 of 24 |
| your name back, told, nothing in between (N8, H1, A1) | 48 of 48 | 24 of 24 |
| your name back, a pet named in between (H8) | 0 of 16 | 3 of 8 |
| a wrong name in a greeting (A2, N6) | 0 of 32 | 8 of 16 |
| yes/no about him (C4, C5) | 14 of 32 | 4 of 16 |

## What it means

**Each remaining failure is again a feature the training never varied** (data rules 13 and 16):
- Between "I am {U}." and "What is my name?" only questions about him came, never another name. So "the nearest spelt name" and "your name" were the same rule, as they were for his name in finding 319.
- "Do you have ___?" was always answered no (he has no pets, no things), so "Do you have a name?" opens with no.
- Every first part before a question deserved a reply, so "Wait," got one too.
- "Hi ___!" was trained only as "Hi Corn-Jr!", and "Hi {U}!" was his greeting back to you. So a name after "Hi" reads as yours.

**A fixed name makes his own name a lookup.** With names varying, telling his from another needed comparing two spelt names, and he could not (finding 320). With Corn-Jr fixed, "is it Corn-Jr" is a one-word check, and version 24's N6 shows it is learnable: under a Corn-Jr header it corrected "Hey Lodomo!" 8 of 8. So the corrections dropped here can come back.

**For version 26:**
- Pet and friend names between your introduction and "What is my name?".
- Untold asked after names far more often.
- "Do you have ___?" with yes answers ("Do you have time to chat?" -> "Always, for you!").
- Prefixes that need no reply ("Wait,", "So,", "Oh,") before questions.
- The wrong-name greeting and "Is your name X?" back, now that the check is one word.

**Later:** finding 322: memory episodes with names in between fix H8 (12 of 12) and the three fixes take; species binding does not (0 of 12).
