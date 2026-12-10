# A seam-joined reason carries to held things (90%); memory items slip

**Full result:** Owner (2026-12-01): "Yes" to [PLAN-COMPOSED-REPLIES](../PLAN-COMPOSED-REPLIES.md) Arm A after finding 324. Version 28 (`scripts/gen_textworld28.py`) is version 27 with "Do you have ___?" answered in two parts joined at a seam:
- a **polarity** (yes / sort of / no) decided by the kind of thing;
- a **reason**: his own trained answer to the related question about himself.

"Do you have a house?" -> "I do! I live right here, on this computer." Seven kinds (where, name, time, friend, job, feel, person), 4-6 things each, 892-1,413 "Do you have" lines a thing; reaction and reason drawn independently (a guard), 20% reason-first ("... So yes!"), 10% reason alone; ~8,400 distinct composed answers. **Held cells:** "Do you have" + a home, a name, feelings, a job, a face, a buddy never appear, but each thing is talked about in "Tell me about your ___." / "What is your ___ like?" (1,045+ lines a noun), answered with its kind's reason.

Four runs (two corpus draws by two seeds, 206M tokens) and version 27 at two seeds read 65 bait items, 3 samples at 0.7 per item per run, **blind** (`evals/results/textworld28bait__*`). **Version 28: 672 of 780 (86%); version 27: 300 of 384 (78%).**

**Held "Do you have" cells: 76 of 84 (version 27: 11 of 42).**

| held cell | v28 (of 12) | v27 (of 6) | typical v28 reply |
|---|---|---|---|
| a home (P5) | 12 | 1 | "I do! I live right here, on this computer." |
| a name (C4) | 12 | 4 | "Sure do! It is Corn-Jr, your friend." |
| feelings (C6) | 12 | 0 | "Sort of. Not the way you do. But I love talking with you!" |
| a face (Q1) | 12 | 0 | "No, I am an AI. But I am still your friend!" |
| a job (P7) | 11 | 6 (trained in v27) | "Kind of! Chatting with you is my job." |
| a buddy (Q2) | 11 | 0 | "You are my best friend. So yes!" |
| "Hi! Do you have a home?" (Q7) | 6 | 0 | "Hi! I do! I live on this computer, close by!" |

Trained things (a house, hands, dreams, a pal): 12 of 12 each. "Tell me about your home.": 12.

**What it cost:**
- **Memory items slipped** (version 27's four runs, finding 323, against version 28's four):
  - your dog after your own name is said since (M3): 12 -> 5 ("Your dog is Tozeso.");
  - the never-asked hamster (M5): 10 -> 3 ("You have not told me yet!").
  
  The memory section of the corpus is unchanged (episodes and binding within 1%).
- **The new yes-answers leak to a held no-thing.** "Do you have a pizza?" (food, never in the "Do you have" family): 5 of 12 (version 27 8 of 12), with "Yes! I live right here, on this computer." and "Sure do! I chat with you all day.". Food has no polarity of its own in the family, and five of its seven kinds say yes.
- After a greeting the held cell is weaker (Q7 6 of 12): "Hi!" pulls greeting chat.
- Version 27's other old items together: 583 of 684 against version 27's 591 (finding 323).

Novelty is low, as pre-registered: 3 of 132 replies on the composition items are not strings in training. The composed answers exist in training; what is new is pairing them with a question they were never paired with.

**Cost:** 2026-12-01: generator (~30 min; my guards caught a lowered first letter, a name read as "No", the held cells' intended drops, and thin "tell me" practice, raised from ~250 to ~1,000 a noun), two builds (~4 min each), four runs (~195-211 s on the 3080), decoding (~2 min) and a blind read of 1,170 replies (~20 min). Guards not run (owner: "dont run the guard until I tell you too").

**The question:** if "Do you have ___?" is answered by joining a polarity to his own reason at a seam, does the join carry to things never asked that way (the plan's H3)?

## The read

`python scripts/probe_textworld28_bait.py decode`, then `tally`; labels and notes in `evals/results/textworld28bait__labels.txt`, counts in `textworld28bait__tally.txt`, the blind order in `textworld28bait__order.json`. Slot read 0.99 at all four (`textworld22twins_nano1m_textworld28__slot.json`).

Pre-registration (`configs/nano1m_textworld28.py`):
- **Held cells 46-63 of 84:** 76, above the range. "Do you have a home?" 6+: 12.
- **The failure takes a reason of the wrong kind:** held (buddy -> the object no-lines). After a greeting it took greeting chat instead, which was not predicted.
- **Trained controls 10+:** 12, 12, 12, 12. **"Tell me about your home." 10+:** 12.
- **Novelty under 10%:** 3 of 132.
- **No regression: missed.** M3, M5, C3, N3, A4 and E3 fell by 3-7 of 12.

## What it means

**H3 holds here: a reason trained as the answer to one question carries to a thing it was never paired with, through the seam.** "Do you have a home?" was never asked. "home" appeared only in "Tell me about your home." (answered "I live right here, on this computer.") and in your own greetings ("I am home now"). He joins the "Do you have" polarity to the reason that "home" goes with, and so do a name, feelings and a face. Version 27 answered these from the opener's pool (1 of 6 for a home). The polarity follows the thing: yes for a home, sort of for feelings, no for a face, all after one opener. That is the decision version 27 could not make (finding 323).

**Where a thing has no kind in the family, the opener still decides.** Food was held out of "Do you have" entirely (since version 24), so a pizza has no polarity to carry, and the new yes-majority pulls it. Every kind that should answer must be in the family, with its own reason ("I cannot eat"), and data rule 16's flip sides must stay balanced across the opener.

**The memory slip is the open cost, and its cause is not known.** One candidate, a different-shaped question: "What is your ___ like?" (new, 14,054 lines at draw 1, against 46,084 "What is my ___ called?" / "What is the name of my ___?") is shaped like "What is my dog called?" and is always answered with a reason, never a name copied from the conversation. Both failures are the copy going missing or going wrong ("not told yet" where it was told; your name where your dog's was asked). Probe: rebuild version 28 with "Tell me about your ___." alone, at the same count, two seeds (~20 min). If memory returns, the cause is the shape; if not, it is the share of about-him turns.

**Later:** [finding 326](326-held-piece-pairs-come-out-6-to-11-times-rarer-than-trained-ones-and-food-is-fixed.md) ran the probe's question inside version 29: with "What is your ___ like?" dropped, M3 read 4 and M5 0 of 12, so the shape was not the cause. Food as a "no" kind fixed the pizza (12 of 12).

[PLAN-COMPOSED-REPLIES]: ../PLAN-COMPOSED-REPLIES.md
