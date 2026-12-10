# Keeping his name near its header does not fix copying

**Full result:** Finding 316 traced version 22's broken copying to its name answers: in about 40% of them the `name:` header lay outside the training window. It proposed keeping every name answer near its header. Version 23 (`scripts/gen_textworld23.py`, owner "Yes") does that. A reply that says the header's name stands only within 40 tokens of the header; farther out, a name question is dropped and an AI or person line loses the name. A plain conversation now opens with a question about him 8% of the time. The build counted 20,155 name slots, at most 40 tokens back, with the header in a random window 94% of the time (version 22: about 60%). **It did not fix copying.** A new pet name's first syllable, read on 24 never-seen names:
- **Version 23:** 0.81 at seed 1337, and 0.01, 0.01, 0.01 at seeds 1338-1340. Seeds 1339 and 1340 were added after the first two split.
- **For comparison:** version 22 broke at four seeds of four, the header with no name answers at one of four (finding 316), and version 21 at none.

His own name, by hand on version 22's about-him prompts:
- **"Corn-Jr" whole:** 16 of 16 at both seeds (version 22: 10 of 16).
- **A new header name whole:** 0 of 24. The two seeds fail in opposite halves:
  - Seed 1337 copies the first syllable and invents the rest: "Zirage" → "Zivuze", "Ziteka"; "Bofofa" → "Bokabi".
  - Seed 1338 invents the first syllable and copies the rest: "Ferage", "Firage"; "Nufofa", "Bufofa".

Prediction (0.85+ at both seeds; names whole 20+ of 24): wrong. Version 23's chats and other rows were decoded and are not read; this read settles the question it was built for.

**Cost:** 2026-12-01: generator (one wording fix; test names redrawn after one occurred in training), build with the distance count (~3.5 min), four runs of ~61 s on the 3080, the slot read (~4 min) and a hand read of 80 name replies (~5 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with every name he says close to its header, does he copy his name, and does copying everywhere come back?

## The read

`python scripts/probe_textworld22_twins.py` (version 23's four seeds added); `python scripts/probe_textworld15.py decode --world 23 --tests about_tests --tag textworld23a` (copy rows under three header names never in version 23's training: Zirage, Beloto-Jr, Bofofa).

| P(first syllable of a new pet name), seeds 1337-1340 | |
|---|---|
| version 21 (no header) | 0.97, 0.98 |
| 22n (no header, no name answers) | 0.96, 0.96 |
| 22p (header, never said) | 0.85, 0.02, 0.96, 0.94 |
| version 22 (header, name answers 40% out of view) | 0.02, 0.09, 0.13, 0.02 |
| **version 23 (header, name answers within 40 tokens)** | **0.81, 0.01, 0.01, 0.01** |

## What it means

**Copying his name from the header is the hard part, not seeing the header.** "Corn-Jr" starts with one whole-word piece (" Corn"), seen 25,000 times, and he says it every time. A made-up header name is spelt in two or three syllable pieces, new every conversation, and he has to copy all of them from the header. Each seed learns half of that and guesses the other half: the first syllable in one seed, the continuation in the other. When a pet name comes up, the guessing half takes over there too. In version 21 every name he copied sat in your message one line up, and he learned both halves.

**Out of view was a cause, not the whole cause.** Version 22's 40% out of view made it worse (four seeds of four broken). With almost every slot in view, three of four still break. Finding 316 read the twins correctly; it took the fix to be enough when it was only part.

**What would separate it next.** Header names of one whole-word piece, the way Corn-Jr's first piece is, so copying a name is one step from the header. If copying holds there, his name works through the header and the made-up spelt names were the load. The other way is to put the name where he already copies well, in a line near the question (a vocative, "Hi Corn-Jr!"). That is the owner's call: it changes how the name reaches him.

**Later:** finding 318: at 2x and 3x the budget, version 23 copies at both seeds (0.97-0.98) and says new header names whole (24 of 24 at 3x). The cause was passes.
