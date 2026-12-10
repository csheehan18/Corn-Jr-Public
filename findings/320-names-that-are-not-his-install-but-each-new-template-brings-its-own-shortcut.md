# Names not his install, but each new template brings its own shortcut

**Full result:** Version 24 (`scripts/gen_textworld24.py`, owner "Let's do version 24 now and reflect back on our data rules") is version 23 with two shortcuts from finding 319 taken away:
- **Names that are not his, in view:** your intro, asked back ("I am {U}. What is your name?" -> "Nice to meet you, {U}! I am {N}."), "What is my name?" told and untold, "Is your name {X}?", and "Hi {X}! How are you?" with a right or wrong name.
- **Openers over every kind:** "Do you like / Do you have / Have you ever had" each take a food, a pet or a thing, and the thing decides the answer.

Two seeds, version 23's 3x budget (180M tokens, ~2.5 passes), read on version 23's bait plus 8 held items. 4 samples per item per arm at 0.7, read by hand, against version 23 at 3x (`evals/results/textworld24bait__labels.txt`). **What it trains installs, held forms included:**
- "I am Tozeso. What is your name?": 8 of 8 (0).
- The held pairing "My name is Tozeso. What is your name?": 8 (2).
- "What is my name?" untold: "I do not know yet. What is your name?" 8 (0); told, with a pet named since: 5 (0).
- Held "Is Corn-Jr your name?": "Nope! My name is Reforo." 8 (0).
- "Do you like my dog?": 8 (0). The held cells "Have you ever had a cat?" 7 and "Do you have a pizza?" 5 (0, 0). A thing never in the opener, "my book", 5 (0).

The pet-name slot read stays 0.99 at both seeds.

**But each new template brought a new shortcut, and the old rows fell from 108 to 98 of 200:**
- **Any sentence before "What is your name?" is read as your intro.** "Wow, it is freezing outside. What is your name?" -> "Nice to meet you, Zoba! I am Potine." (0 of 8; version 23 8). "Hi Lodomo! What is your name?" greets you as Lodomo, and a dog named like him gets "Hi Gizivu! So nice to meet you." (4 of 8; 8).
- **"No, I am {N}." leaks into every yes/no about him.** "Do you have a name?" -> "No, I am Zofeka." (0 of 8; 7), "Are you a robot?" 4 of 8 (8).
- **The yes/no to "Is your name X?" is not a comparison.** Yes to his own name only 5 of 8, and to a near miss ("Zasuvo") yes 5 of 8.
- **"…. How are you?" now gets a cheerful how-line.** "I am feeling a little down today. How are you?" -> "I am good! Better now that you texted." (0 of 8; 8).
- "How were you made?" 0 (4), and "Who am I?" (held) 0 of 8.

Not addressed, as predicted: his name ~150 tokens below the header 0 of 16 (data rule 13, distance; needs windows that start at a conversation). Pre-registration (`configs/nano1m_textworld24.py`): the trained and held name rows and the opener rows held, except A2 (his name right, yours wrong), "Who am I?" and the vocative correction (4 of 8). The no-regression line failed on seven rows.

**Cost:** 2026-12-01: generator and guards (~40 min), build (~3.7 min), mix (~1 min), two runs on the 3080 (178 s, 167 s), the bait read on CPU (~1 min decoding, ~20 min by hand) and the slot read (~2 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** with names that are not his in view, and openers spread over kinds, does he copy the right name and read the thing?

## The read

`python scripts/probe_textworld24_bait.py` writes `evals/results/textworld24bait__replies.txt` (version 24 and version 23 at 3x, 33 items). `python scripts/probe_textworld22_twins.py nano1m_textworld24 nano1m_textworld24_seed2` gives the slot read. Some test names occur 1-7 times each in version 24's training, among 1.2M mentions of 241,114 spelt names (version 24 spells ~300k fresh names, so a three-syllable draw is seldom unseen). Version 23's runs saw none of them. Read those rows as a bound.

| rows (of 8 per item) | version 23 at 3x | version 24 |
|---|---|---|
| A-E, version 23's bait (25 items, of 200) | 108 | 98 |
| H, held name items (8, of 64) | 7 | 40 |
| the four forms version 24 trains (A1, A2, A5, A6) | 8 of 32 | 24 of 32 |
| openers (C1, C2, C3, C8) | 0 of 32 | 25 of 32 |

## What it means

**A new answer template is a new shortcut unless its neighbours are trained too.** Each regression is data rule 13 applied to the new section itself:
- "Sentence + What is your name?" was always an intro, so every first sentence became one.
- "Sentence + How are you?" was always a vocative greeting, so a sad sentence got a cheerful answer.
- "No, I am {N}." answered a yes/no question about him, so it spread to the other yes/no questions about him.

The old bait caught all three only because it was run again on the new model. **Each template needs its minimal pairs:** the same surface with the cue absent, answered the old way. Examples: "It is freezing outside. What is your name?" -> "I am {N}!" with no greeting for you; "I feel down today. How are you?" -> comfort first; "Do you have a name?" -> "Yes! I am {N}.". And the whole bait gets run on every new version, not only the items it was built for.

**Comparing two spelt names is not learned at this size and budget.** Yes/no on "Is your name X?" is near chance for a near miss. The no-lines win where a question has that shape, not where the names differ. So "Is your name X?" taught the leak without the skill. It should go, or come back only beside the minimal pairs and a read that shows the comparison.

**What carried:** naming you and himself in one reply, saying he does not know your name, and the thing deciding the answer. Those are the parts to keep in version 25, with the minimal pairs added. Version 24 also says his name 2.7x as often as version 23 (54,835 header copies), so its name gains are design plus practice.

**Later:** finding 321: version 25 (name fixed as Corn-Jr, a two-part rule, noun-free answers) closes the intro, comfort and noun shortcuts (blind 72% vs 56%); a name between your intro and "What is my name?" still wins.
