# A budget grown with the world restores his name and his copying

**Full result:** Findings 315-317 found that a `name:` header broke his copying of names: pet names came back with the wrong first syllable, and new header names came back half right, each seed holding a different half. That is the split finding 291 saw, which finding 292 showed was a budget. Every version since 292 kept its 59.7M-token budget while the world grew from ~44M to 70.8M tokens, so version 23 read its world 0.84 times. Its header copy got ~15,000 practices, against ~51,000 where version 3 was still split and ~150,000 where it joined. The owner (2026-12-01): "the budget of world needs to grow as we get more knowledge in" (data rule 15), and "Yes" to version 23 at 2x and 3x. Two seeds each, version 23's data and settings, only the length changed (pre-registration in `configs/nano1m_textworld23_2x.py`). **Copying comes back at both lengths and both seeds.** A never-seen pet name's first syllable reads 0.97 and 0.97 at 2x and 0.98 and 0.98 at 3x, against 0.81, 0.01, 0.01, 0.01 at 1x. Each scores 24 of 24 as the top choice. By hand, he copies a new header name whole 24 of 24 at 3x ("I am Zirage!", "It is Beloto-Jr! Nice to meet you.", "Yep, I am Bofofa, and I am an AI.") and 21 of 24 at 2x: seed 1338 wrote "Boloto-Jr", "Doloto-Jr", "Vuloto-Jr" once each. "Corn-Jr" is whole 16 of 16 in every arm. **So the header design stands: what broke it was a world outgrowing its budget, not the header.** Predictions: 3x 0.85+ at both seeds and names 16+ of 24, right; 2x between, read higher than predicted (both seeds joined). Not read: chats and the regression rows at the longer budgets. The held wording "Do you have a name?" is still answered as a pet question at one 3x seed (0 of 4).

**Cost:** 2026-12-01: four runs on the 3080 (~114 s each at 2x, ~176-186 s at 3x), the slot read on CPU (~5 min) and 80 name replies by hand (~5 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** was the broken name copy of findings 315-317 a budget, a copy source practised too little, as finding 291's halves were?

## The read

`python scripts/probe_textworld22_twins.py` (version 23's 2x and 3x arms added); `python scripts/probe_textworld15.py decode --world 23 --tests about_tests --tag textworld23L --arms ...` (the copy rows' header names occur nowhere in version 23's training).

| version 23, seeds 1337 / 1338 (1339, 1340) | budget | passes | header copies seen | P(first syllable) | new header names whole |
|---|---|---|---|---|---|
| 1x (finding 317) | 59.7M | 0.84 | ~15k | 0.81, 0.01 (0.01, 0.01) | 0 of 24 |
| **2x** | 119.4M | 1.69 | ~30k | **0.97, 0.97** | 21 of 24 |
| **3x** | 179.1M | 2.53 | ~46k | **0.98, 0.98** | **24 of 24** |

## What it means

**A new skill needs its own practice, and the budget has to buy it.** As sections were added at a fixed budget, each section was read less, and the newest, thinnest skill paid first. Copying from the header had a tenth of the practice copying from your lines had, and while it was half-learned its slots taught guessing, which spread to every name. Doubling the budget joined it at both seeds. Finding 292's lesson came back one level up: the halves are a budget, not a fork. This time the budget was spread over a growing world.

**Findings 315-317 read the right symptoms and the wrong cause.** Out-of-view header names (316) and keeping names near the header (317) moved things only because they changed how much header practice he got per pass. The cause was passes. Data rule 15 now asks for passes per section and practices per skill before launch.

**The cost is small at this size.** 2x is about 2 minutes a seed, 3x about 3, on the 3080. Version 22's whole design (questions about him, his name copied from the header, Corn-Jr in 10% of headers) is what to carry forward, at a budget that grows with the world.

**Later:** finding 319: black-box bait shows the copy is from the nearest name, not the header, and replies follow the opener; finding 320 trains other names in view.
