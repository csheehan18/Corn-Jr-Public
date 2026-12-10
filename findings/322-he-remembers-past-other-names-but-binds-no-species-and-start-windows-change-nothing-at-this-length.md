# He remembers past other names, binds no species; start windows change nothing

**Full result:** Owner (2026-12-01): "Yes and reflect on our guidelines for data" (start multi-turn with three fixes folded in). Version 26 (`scripts/gen_textworld26.py`) adds memory episodes:
- You tell him your name or your pet's ("My dog Fenaki learned a new trick!").
- 0-4 turns pass, with another name in 60% of the gaps: a neighbor's dog, your other pet, your own name.
- You ask ("What is my dog called?"). Told and untold episodes share their gaps and distractor rate (a guard).

It also folds in three fixes: a wrong name in a greeting gets "Oh, I am Corn-Jr!", "Do you have time to chat?" gets yes, and "Wait," / "So," before a question gets no reply of its own. The trainer gains **conversation-start windows** (`Config.align_anchor = "conv"`, `corn/data.py`): a window snaps to the blank line before `name:` when its conversation fits, which 99.8% do.

Read blind against version 25: 46 bait items, 3 samples at 0.7 per item per run.
- Six version 26 runs: aligned windows at two corpus draws by two seeds, and random windows on the same data at draw 1 (the control).
- Version 25 at two seeds.

**Version 26 aligned: 465 of 552 (84%); random windows: 233 of 276 (84%); version 25: 148 of 240 on the items it can read (62%).**

**Remembering past another name works:**
- Your name after a dog is named since ("You are Tozeso!"): 12 of 12 (version 25 0 of 6).
- Your dog after your own name or a neighbor's dog is named since ("Of course! Your dog is Fenaki."): 12 and 12.
- Untold, with a neighbor's dog in view: "You have not told me yet!", 12.
- Held gaps of 6 turns: 12 and 12. A species never asked about in training (the hamster): 10.
- A setup 5 turns back still gets its follow-up ("So, how did the burrito come out?"): 12.

**The fixes work, held forms included:**
- "Hi Lodomo! What is your name?" -> "Oh, I am Corn-Jr!": 12 (0 of 6). The held "Hello Lodomo! How are you?": 11 (0).
- "Wait, what is your name?": 12 (1 of 6). The held "Well,": 12.
- "Do you have time to chat?": 12 (0).
- "Is your name Lodomo?" / "Corn-Jr?": 12 / 12.

The pet-name slot read: 0.99 at all six.

**What failed:**
- **No species binding: 0 of 12.** "My cat Sekari learned a new trick!" / "What is my dog called?" -> "Of course! Your cat is Sekari." or "Your dog is Sekari." Any "my ___ X" in view answers.
- **A dropped shape came back as a shortcut.** "I am Tozeso. What is your name?" got the wrong-name correction "Oh, I am Corn-Jr!" (A1 3 of 12; version 25 6 of 6; H1 6 of 12). Version 26 replaced version 25's name block with the episodes and lost "introduction + name question" entirely: 0 lines, against version 25's 6,789. The nearest trained shape, "Hi X! What is your name?" (1,696 lines), answers with the correction.
- **"Do you have ___?" is still decided by its opener.** "Do you have a name?" (held) 5 of 12. "Do you have feelings?" now sometimes gets the new yes ("I do! What is on your mind?"), 1 of 12.

**Windows made no difference:** aligned and random agree on every row within noise; on the memory rows 106 of 120 against 48 of 54.

**Cost:** 2026-12-01: the trainer change (~10 min, checked on version 25's stream: 99.4% of windows open on a boundary against 1% random), generator (~20 min; my count caught a missing cell, a wrong name before "What is your name?", killed by the repeat filter), two builds (~4 min each), six runs (~186-195 s on the 3080), decoding (~2 min) and a blind read of 1,104 replies (~20 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** does he carry a name across turns past other names, and do conversation-start windows help?

## The read

`python scripts/probe_textworld26_bait.py decode`, then `tally`; labels and notes in `evals/results/textworld26bait__labels.txt`, counts in `textworld26bait__tally.txt`. Version 25 cannot encode "called", so it is not counted on M3-M8.

Pre-registration (`configs/nano1m_textworld26.py`) held for the memory rows except M6, and for every fix. It missed in four places:
- **Untold, your other species named:** M6, 0.
- **"Do you have a name?":** C4, 5 of 12.
- **The windows line:** aligned was not 10 points above random.
- **No regression:** A1 fell 3 against 6 of 6, H1 6 against 6 of 6, C2 8 against 6 of 6 (it calls your book "your buddy"), D2 6 against 5 of 6.

## What it means

**"Copy the last 'my ___ X'" was nearly as cheap as binding the species, and practice was thin.** The told episodes with your other pet named between, and the untold ones with your other pet named, came to about 6,000 together. The other pet sat after your dog, so "the last one" was wrong there. That is ~6,000 practices against the ~150,000 at which copying a name joined (finding 292), so this is data rule 15 before it is a ceiling. Species binding needs its own count, and the same-species neighbor case (12 of 12) shows the "whose" cue can install.

**Rule 16 again, at the level of the build.** A section rebuilt from scratch must carry the shapes the old one trained. Version 25's introduction-with-a-question was not a shortcut fix; it was the shape, and losing it let the nearest shape answer. Before replacing a section, the build should count every user shape the old corpus had and refuse a drop to zero.

**At ~105 tokens a conversation, random windows already see the start.** The memory items sit within ~100 tokens, so the start was usually in view either way. Conversation-start windows cost nothing and keep rule 14 true, but they will matter only for conversations longer than about half a window: the 10-20 turn chats, which also need a larger block.

**Later:** finding 323: 48,000 practices bind the species (untold with your other pet named 24 of 24) and the restored shape answers 24 of 24; "Do you have ___?" still follows the opener.
