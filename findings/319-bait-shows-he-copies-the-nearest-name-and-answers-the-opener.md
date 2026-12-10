# Bait shows he copies the nearest name and answers the opener

**Full result:** Finding 318 had version 23 at 3x the budget copying his name from the header. The owner (2026-12-01): "test this latest model to see if it did more combos or not of generalization. Do some black box testing to bait those out". 25 hand-written items (`scripts/probe_textworld23_bait.py`), each a combination the corpus never contains and each built to tempt one cheap answer, were decoded 4 times at 0.7 on version 23 at 2x and 3x, two seeds each. All 400 replies were read by hand against a "want" line written before decoding. Totals of 100: 58 and 50 at 3x, 47 and 40 at 2x. **What he learned is narrower than the copy read suggested. He copies the nearest spelt name and picks his reply from the first words.** Each failure is a cheap rule the about-him section left open:
- **Another name in view takes over his own: 0 of 32.** "I am Tozeso. What is your name?" got "Tozeso", or the two names spliced ("Zazeso", "Gozeso"). "Hi Lodomo! What is your name?" got "Lodomo".
- **Distance: 0 of 32.** His name asked ~150 tokens below the header got an invented name or "Corn-Jr". Training kept every name answer within 40 tokens.
- **The opener decides the kind: 0 of 64.** "Do you like my dog?", "Do you like my book?" and "Have you ever had a cat?" got food lines. "Do you have a pizza?" and "Do you have feelings?" got pet lines.
- **"What is my name?" got his own name 16 of 16.** No line ever said yours.

**Combinations that did hold:** a weather line before a name question (16 of 16), "I am feeling a little down today. How are you?" (comfort first, 16 of 16), a pet sharing his name, and held wordings ("Do you have a name?" 15, "Are you a robot?" 13 of 16).

**Cost:** 2026-12-01: the probe (~15 min to write, several words swapped for ones in the closed vocabulary), ~30 s of decoding on CPU, and ~10 min reading by hand. No training. Guards not run (owner: "dont run the guard until I tell you too").

**The question:** at a budget where he copies, does he combine what he learned, or recall the lines he saw?

## The read

Replies in `evals/results/textworld23bait__replies.txt`, counts in `textworld23bait__labels.txt` (not blind: one reader).

## What it means

**A copy that works where it was trained says nothing about what it copies from.** Every name he said in training was the only spelt name in view, so "the header" and "the nearest name" were the same rule at the same cost. Data rule 1, applied to a source rather than a word. The same holds for kinds: every "Do you like ___?" was food, so the opener was a full cue, which is rule 13. The slot reads and copy rows of findings 315-318 could not see this, because their prompts had the training's shape. **Bait the cheap rules directly:** for each skill, list what else in the training predicts the answer (first words, nearest name, distance) and write an item where that predictor is wrong. Version 24 (finding 320) is built from this list.
