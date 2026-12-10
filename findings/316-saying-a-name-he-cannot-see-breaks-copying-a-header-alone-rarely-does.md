# Saying an unseen name breaks copying; a header alone rarely does

**Full result:** Finding 315's `name:` header broke his copying: a new pet name's first syllable fell from 0.97 to 0.01-0.10. It left two candidate causes:
- **Presence:** a fresh, unpredictable name at the top of every conversation.
- **The name answers:** he was trained to say the header's name, and in about 40% of those answers the header was outside the 256-token window.

Two twins of version 22 separate them (owner "Yes"; pre-registration in `configs/nano1m_textworld22n.py`). Both are built from the same draw, conversation for conversation (`scripts/gen_textworld22.py`, `TW22_VARIANT=n|p`):
- **22n:** no header, and no answer says his name.
- **22p:** the header on every conversation, never said.

Read on 24 names never in any arm's training after "My neighbor has a puppy named X." / "I want to meet": the odds on the first syllable, and 8 free decodes on four pet prompts read by hand. **22n copies as version 21 did: 0.96 at both seeds, and 63 of 63 names said whole. 22p copies at three of four seeds (0.87, 0.97, 0.95; 90 of 95 names whole) and breaks at one (0.01; 1 of 24). Version 22 itself breaks at all four seeds (0.02, 0.08, 0.15, 0.02; 4 of 86 names whole).** So the main cause is the name answers: being trained to say a name that often isn't in view teaches him that a name slot is a guess. The header alone is a smaller risk, one seed in four. Seeds 1339 and 1340 were added for 22p after its first two seeds split, and for version 22 to match. Prediction: 22n 0.90+ right; my lean, 22p copies 0.80+, right at three seeds of four.

**Cost:** 2026-12-01: two twin builds (~5 min, parallel; two guards fitted to the twins), eight runs of ~61-91 s on the 3080 (two twins x two seeds, then two more seeds each of 22p and version 22), one read on CPU (`scripts/probe_textworld22_twins.py`, ~3 min a pass, three passes) and a hand read of 384 decodes (~10 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** does version 22's header break his copying by being there, or by the name answers trained with it out of view?

## The read

`python scripts/probe_textworld22_twins.py` writes `evals/results/textworld22twins__slot.json` and `textworld22twins__decodes.txt`. Arms trained with a header are read under `name: Corn-Jr`.

| arm (seed 1337, 1338, 1339, 1340) | P(first syllable), mean of 24 | names said whole in decodes |
|---|---|---|
| version 21 | 0.97, 0.98 | 52 of 54 |
| version 22 (header, name answers) | 0.02, 0.08, 0.15, 0.02 | 4 of 86 |
| **22n** (no header, no name answers) | **0.96, 0.96** | **63 of 63** |
| **22p** (header, never said) | **0.87, 0.01, 0.97, 0.95** | 26/30, 1/24, 32/32, 32/33 |

What a broken arm writes: "Oh no, poor Metine. I hope Titine feels better soon." for Potine; "I want to meet Voduzo!" for Deduzo. The end of the name is copied and the first syllable drawn at random, at every seed of version 22 and at 22p's seed 1338. Unbroken arms: "I want to meet Deduzo!", "Lodisa is such a cute name!".

## What it means

**A target he cannot see teaches him to guess, and the guess spreads.** In version 22, about 40% of the name answers trained with no source in view. For those, the best he could do was spread his odds over every first syllable, and that habit took over copying from your message one line back too. That is rule 1 at the level of a skill rather than a reply: the cheapest rule over all the name slots he was shown was "guess", so he guessed everywhere. It is also the data rule "count what the data trains before launch": the count (40% out of view) was there before the run, and I did not take it.

**A name nobody says is mostly harmless, but not always.** 22p carries 248,802 header names and never asks for one. Three seeds ignore them; one learned to guess anyway. A fresh name on every line of training is a standing invitation to the guessing habit, and the price is paid per seed.

**For the fix:** keep the header, and keep every name answer within easy view of it. Ask for the name early, with the header a few dozen tokens back, and add a guard that counts name slots whose header is far back. Then a name slot always has its source in view. Untested: whether "in view almost always" is enough, or the window must be anchored to each conversation's start.

**Later:** finding 317 built the fix proposed here (every name answer within 40 tokens of its header). It did not hold: three seeds of four still broke. Keeping the name in view was part of the cause, not all of it.

**Later:** finding 318: the deeper cause was budget -- at 2x and 3x copying returns at both seeds.
