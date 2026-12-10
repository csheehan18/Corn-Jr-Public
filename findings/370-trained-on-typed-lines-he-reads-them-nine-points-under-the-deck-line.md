# Trained on typed lines, he reads them nine points under deck lines

**Full result:** The second half of finding 369 (owner 2026-12-08: contractions and casual typing on the user side). Finding 369 read the tidier; this reads the other fix -- teach him casual lines. `casual1_p25` is `detail2_p25` with only the user lines retyped (`scripts/wfgen/casual.py`: about half the eligible lines contracted -- I'm, I've, I'll, I'd, it's, there's, we're, didn't, don't, can't, gonna, wanna, kinda, gotta -- a third lower-cased, a third without the period; his replies byte for byte the same), tokenizer `wordfirst_casual1`, trained exactly as finding 368 (8 x 128, seeds 1337 and 2; val 0.853 and 0.860, 118 s and 100 s). Read on finding 369's 80 typed twins and on all 2,223 held-back deck lines whose typed form differs from the full one, against finding 368's two runs as control. **The tokenizer now takes every typed line, 80 of 80** (39 were refused before). **On a blind sheet over the 70 table pairs, the new runs read a typed line as typed 66.4% clean against 75.7% for its formal twin -- 9.3 points under**; on the 35 pairs the old tokenizer could take at all, raw went from 45.7% (old runs, finding 369) to 65.7% (new), against formal's 80.0%. **Nothing was lost on deck lines**: the new runs on formal lines read 75.7% clean against the control's 74.3%. On the 2,223 held-back lines at greedy, the typed line gets its full line's reply word for word on **74.7% and 69.1%** (77.0 / 70.4% where the only moves are case and period; 54.5 / 57.9% where a contraction or casual form is present), and the user's thing comes back as often typed as full (1,913 against 1,927 and 2,000 against 2,012 of 2,195). **Typing outside the table is worse raw: tier 3 reads 6 of 20 clean**, and an `'s` after a noun is read as a plural ("the piano's so expensive" -> "the pianoes are so expensive"). **The pre-registered call is *Partly*** (row 2 failed by 4.3 points, the gap is under the 10 that would make it *Tidy first*). Six of eight predictions held; rows 2 and 6 failed.

## The set and the runs

- **Runs.** New: `nano1m_wordfirst_casual1p25_8x128` and `_seed2` (pre-registration in the first one's config, committed at f72745f6 before either run). Control: finding 368's `nano1m_wordfirst_detail2p25_8x128` and `_seed2`, unchanged. Decoded on the CPU, `torch.manual_seed(5101)` before each run and setting, at `wordfirst_talk.DEFAULT` (finding 366's 30% floor) and `GREEDY`.
- **The 80 typed twins** (`evals/typed/typed_twins.jsonl`, finding 369): a held-back `detail2_p25` user line and a hand-typed twin; 70 table pairs (50 holding a form a person would contract, 30 -- of which 24 are table pairs -- case and period only), 10 tier 3 (typing outside the trained table) reported apart. **Checked first:** none of the 160 lines is in `casual1_p25/train.txt` in any form (compared after tidying, lower case, letters only); no pair was dropped.
- **The held-back lines:** every `casual1_p25` held-back exchange whose `typed` differs from its `user` -- 2,223 lines, none trained in any form. Moves: lower-case first letter 1,334, no period 1,189, "i" 645, I'm 44, I'd 43, gotta 30, I'll 25, didn't 22, I've 19, it's 16, there's 10, kinda 9, we're 8, wanna 5, gonna 5, don't 4, can't 3. 1,990 carry only case and period moves; 233 carry a contraction or a casual form.
- **The ways:** new runs on the formal line and on the typed line raw; control runs on the formal line. On the 70 table pairs `tidy(typed)` is the formal string (finding 369), so the control on formal *is* "tidy only" and the new runs on formal *is* "both".

## What was read

**The tokenizer.** `wordfirst_casual1` takes **all 80** typed lines raw (`wordfirst_deckfresh737` refused 39). On the 70 table pairs no typed line spells a word its formal twin reads whole -- except "couldn't" (not a trained row: "co ul d n ' t"); the spelt words left are all tier 3: ok, didnt, im, cant, pls, siick. A noun's `'s` is cut as a lone apostrophe and an "s".

**Ten typed lines by hand first** (`wordfirst_talk.py --run nano1m_wordfirst_casual1p25_8x128 --raw --seed 1`): "my paper is kinda long" -> "Okay, your paper is kind of long, good to know. With the paper so long, make a plan for it before you go."; "i gotta go to school tomorrow" -> "Sounds good, you have to go to school tomorrow, so let us get ready. ..." -- he writes the full form back himself. Misses on "i'm so nervous ..." ("you are so nervous after folking") and on the untrained "I couldn't get to sleep" ("you need to sleep at the douffles"). `wordfirst_talk.py` needed no change: it loads the tokenizer from the checkpoint.

**Counted, the 80 pairs** (the user's thing said back; default, greedy in brackets; 63 table pairs and 10 tier 3 have a thing):

| | new, formal | new, typed raw | control, formal |
|---|---|---|---|
| s1337, table | 53 (53) | 49 (52) | 54 (58) |
| s2, table | 55 (57) | 51 (55) | 54 (56) |
| s1337, tier 3 | 7 (9) | 9 (9) | 8 (9) |
| s2, tier 3 | 6 (8) | 7 (8) | 8 (9) |

The control decode reproduces finding 369's greedy replies 80 of 80 on both runs and both ways (formal, tidied); its default replies differ by the draw, because the batch holds a different set of lines.

**Counted, the 2,223 held-back lines** (new runs; typed reply = full reply at greedy, then the thing kept, full / typed, of 2,195 with a thing):

| | s1337 same reply | s2 same reply | s1337 kept full / typed | s2 kept full / typed |
|---|---|---|---|---|
| **all (2,223)** | **1,660 (74.7%)** | **1,536 (69.1%)** | 1,927 / 1,913 | 2,012 / 2,000 |
| case and period only (1,990) | 77.0% | 70.4% | 1,746 / 1,735 | 1,815 / 1,805 |
| contraction or casual form (233) | 54.5% | 57.9% | 181 / 178 | 197 / 195 |
| lower first (1,334) | 77.5% | 72.3% | | |
| "i" (645) | 80.5% | 71.5% | | |
| no period (1,189) | 69.7% | 61.6% | | |
| I'm (44) | 56.8% | 59.1% | 30 / 29 of 38 | 33 / 34 |
| I'd (43) | 62.8% | 67.4% | 25 / 26 of 43 | 39 / 40 |
| gotta (30) | 53.3% | 63.3% | 29 / 29 of 30 | 30 / 30 |
| I'll (25) | 44.0% | 48.0% | 22 / 22 of 24 | 21 / 21 |
| didn't (22) | 68.2% | 54.5% | 18 / 17 of 22 | 15 / 16 |
| I've (19) | 31.6% | 78.9% | 15 / 17 of 18 | 16 / 16 |
| it's (16) | 62.5% | 37.5% | 13 / 12 of 16 | 15 / 13 |
| there's (10) | 60.0% | 50.0% | 8 / 7 of 10 | 10 / 7 |
| kinda (9) | 55.6% | 66.7% | | |
| we're (8) | 62.5% | 12.5% | | |
| wanna, gonna (5 each); don't (4); can't (3) | 1, 1; 1; 2 | 2, 4; 1; 3 | | |

The control on the same full lines keeps the thing 2,044 and 1,942 of 2,195 (new runs, full: 1,927 and 2,012) -- no loss pooled (89.7% against 90.8%, the seeds crossing). At the default the typed and full replies are word for word alike on only 3.8% -- the draw -- so the greedy column is the read. "Not the same reply" is not "a worse reply": the thing comes back as often, and the sheet is the read of quality.

**Blind sheet** (all 80 pairs at the default; per item the formal and the typed line, then six replies -- new runs on formal, new runs on typed raw, control on formal, two seeds each -- shuffled, key in `evals/results/wordfirst_casual__blind_key.json`; one reader):

| | clean | awkward | wrong | garbled | another thing's word | wrong fact | does not fit | clean |
|---|---|---|---|---|---|---|---|---|
| control, formal, table (140) | 104 | 11 | 25 | 14 | 4 | 0 | 7 | 74.3% |
| new, formal, table (140) | 106 | 12 | 22 | 13 | 0 | 0 | 9 | **75.7%** |
| **new, typed raw, table (140)** | **93** | 18 | 29 | 15 | 2 | 0 | 12 | **66.4%** |
| control, formal, contractable (92) | 62 | 7 | 23 | 13 | 4 | 0 | 6 | 67.4% |
| new, formal, contractable (92) | 66 | 8 | 18 | 9 | 0 | 0 | 9 | 71.7% |
| new, typed raw, contractable (92) | 59 | 11 | 22 | 12 | 1 | 0 | 9 | 64.1% |
| control, formal, case and period only (48) | 42 | 4 | 2 | 1 | 0 | 0 | 1 | 87.5% |
| new, formal, case and period only (48) | 40 | 4 | 4 | 4 | 0 | 0 | 0 | 83.3% |
| new, typed raw, case and period only (48) | 34 | 7 | 7 | 3 | 1 | 0 | 3 | 70.8% |
| the 35 table pairs with no apostrophe: control formal / new formal / new raw (70 each) | 57 / 56 / 46 | | | | | | | 81.4 / 80.0 / 65.7% |
| *tier 3* control, formal (20) | 14 | 2 | 4 | 3 | 0 | 0 | 1 | 70.0% |
| *tier 3* new, formal (20) | 14 | 2 | 4 | 0 | 0 | 0 | 4 | 70.0% |
| *tier 3* new, typed raw (20) | 6 | 2 | 12 | 8 | 0 | 0 | 4 | **30.0%** |

By run, table pairs clean: control formal 54 and 50 of 70, new formal 55 and 51, new raw **44 and 49** -- seed 1337 carries most of the gap (62.9% raw against 78.6% formal; seed 2 70.0 against 72.9). Finding 369's old runs read raw 45.7% on the 35 no-apostrophe pairs and 56.2% on case-and-period-only lines; the new runs read 65.7% and 70.8% on the same.

**By move** (replies clean of the cell, table pairs; new raw / new formal / control formal): I'm 15 / 16 / 14 of 22; I've **3** / 6 / 5 of 10; I'd 6 / 4 / 5 of 6; I'll 4 / 4 / 3 of 4; it's 6 / 7 / 5 of 8; there's 5 / 4 / 6 of 6; we're 5 / 6 / 3 of 6; didn't 3 / 3 / 3 of 4; don't **2** / 4 / 6 of 8; can't 1 / 1 / 1 of 2; couldn't (untrained) 0 / 0 / 0 of 2; gonna 3 / 4 / 1 of 4; gotta 5 / 5 / 4 of 6; kinda **3** / 5 / 5 of 8; wanna **2** / 5 / 5 of 6; lower-case first letter 59 / 73 / 68 of 92; "i" 42 / 52 / 48 of 66; no period 80 / 96 / 89 of 122. The cells are 2-10 replies; the raw shortfall sits on I've, don't, kinda and wanna, and spread thin over the surface moves (each about 10-15 points under formal).

## What the misses are

Every reply the new runs got wrong on a typed line raw where the same run's formal reply was clean -- **23**, 16 of them on table pairs -- traced to the training text (`evals/results/wordfirst_casual__traced.txt`):

- **A splice of two trained sentences in the wrong place, 9**: "ugh i cant believe how dirty the restaurant is" -> "with the restaurant so dirty, let it soak in hot water for a bit" (the tray's sentence); "I've had the kitchen sink for years, it's so old" -> "back up anything important" (the console's); "later today, i wanna train my rabbit" -> "keep your pet short and easy".
- **A garbled opening right where the typing differs, 7**: "i've been a bit busy all day" -> "you have been feeling a bit busy all day all day about the big field"; "i'm really sad and i don't know why" -> "you are really sad and you are just so sorry"; "someone tried to explain the paperwork to me, and i still don't understand it" -> "...the paperwork explained the other day...". "Don't" and "i've" sit in four of the seven.
- **A whole trained reply from another rule, 4**: "I didn't think grammar would be this hard" -> "Oh dear, hard competition shows you what you can really do" (trained 11 times); "indoor soccer is so hard, i don't know where to start" -> the boring-hobby line.
- **Tier 3, 7 of the 23**: a noun's `'s` read as a plural on three of four lines ("your oven high", "the pianoes are", "your interviews are"); "siick" read as nothing on both runs ("your rabbit sounds like a real beauty"); "pls" -> "there is a camp for a camp".

None of these is a sentence he never trained; each is a trained piece answering the wrong line, the same kind of miss formal lines get (finding 363), only more of them when the line is typed.

## Twelve replies worth reading (default; new run raw, then the control on the tidied line)

- "my paper is kinda long" -- new: "I see, your paper is kind of long, noted. A long paper is easier with a plan." (s2) -- control: "Right, a long paper is easier one part at a time."
- "later today, i wanna train my rabbit" -- new: "Ah, you want to train your rabbit later today, good to know. The best thing to do is keep your pet short and easy." -- control: "Okay, you want to train your rabbit later today. It is a good idea to keep the practice short."
- "We're so worried about my mother" -- new: "Being worried about your mother is no fun. It is a good idea to ask your mother how she is doing." (s2) -- control: "Aw no, what helps a lot is to check in with your mother soon."
- "i'm really sad and i don't know why" -- new: "Ah, you are really sad and you do not know why. It might help to do something small that you enjoy." -- control: "Aw, you are really sad and you do not know why. For now, do a little practice each day."
- Worst, "i'm so nervous and i don't know why" -- new: "Oh no, you are so nervous after folk helmet, that is never fun. ..." -- control: "Ah, it could help to focus on one step at a time."
- Worst, "i've been a bit busy all day" -- new, s2: "Oh, you have been feeling a bit busy all day all day about the big field, thanks for letting me know. A good move would be to leave a little early if you have to go out." -- control: "Ah, okay, maybe try to make a short list of what matters most."
- Worst, "I couldn't get to sleep." (untrained row) -- new: "Oh, you coolle to sleep at night, that is the worst. Something that might help is to keep the room cool and dark." -- control: "Ah, you could not get to bed a little earlier, that is never fun. It might help to keep the room cool and dark."
- Tier 3, "my oven's very hot tonight" -- new: "Ah, your oven high, I am sorry to hear that. ..." -- control: "Oh, your oven is very hot tonight, good to know. A good first step is to keep little ones away from it for now."
- Tier 3, "the piano's so expensive" -- new: "I see, the pianoes are so expensive. It is a good idea to take a quick look at a few other options before you say yes." -- control: "I see, the piano is so expensive. The piano is a big thing to buy."
- Tier 3, "my rabbit was a bit siick the other day" -- new, s2: "Oh yay, your rabbit was a bit bit much fun, how nice. ..." -- control: "Oh, your rabbit was a bit wet, nice. ..." -- the typo beats both.
- Tier 3, "im making dinner today" -- new: "Oh okay, you plan to cook dinner, so let us get ready. It would be smart to get everything out before you start." -- control: "Alright, you are making dinner today, good to hear. What I would do is pick something simple."
- Tier 3, "plan a camp for me pls" -- new: "I see, there is a camp for a camp, good to know. ..." -- control: "Okay, I would make a short list of what needs doing."

## Predictions (pre-registered in `configs/nano1m_wordfirst_casual1p25_8x128.py`, committed at f72745f6 before either run)

| prediction (odds) | read | |
|---|---|---|
| 1. all 80 typed lines accepted raw by `wordfirst_casual1` (80%) | 80 of 80 (known before the commit, as it says) | held |
| 2. new runs, typed raw within 5 points of clean of new on formal, 70 table pairs (55%) | 66.4% against 75.7%, 9.3 under | **failed** |
| 3. new on formal within 5 points of control on formal (70%) | 75.7% against 74.3% | held |
| 4. greedy, held-back lines, typed reply = full reply on 60%+ pooled (45%) | 3,196 of 4,446, 71.9% (74.7, 69.1) | held |
| 5. thing kept, typed against full, within 3 points (65%) | -0.6 and -0.5 points | held |
| 6. tier 3, new raw, 8+ of 20 clean (40%) | 6 of 20 | **failed** |
| 7. no run diverges (90%) | val 0.853, 0.860; smooth curves | held |
| 8. case-and-period-only lines match more than contraction lines (55%) | 77.0 / 70.4% against 54.5 / 57.9% | held |
| call | typed 9.3 under formal: row 2 fails, not over 10 | ***Partly*** |

The val loss is not comparable with finding 368's 0.799 / 0.792: the val split's user lines are typed here, so it is a harder text.

## What it says

1. **Training opens the door the tokenizer had shut and teaches most of the reading.** Every typed line now reaches him, he writes the full form back on his own ("you have to go to school", "kind of long"), and on lines a person types without an apostrophe he went from 46% clean to 66%. The user's thing comes back as often typed as full on 2,195 lines.
2. **It does not reach the deck line.** Typed raw stays 9 points under formal on the sheet, and on the large sample a contraction changes his greedy reply on about 45% of lines against about 27% for case and period alone. The misses are trained pieces answering the wrong line, more often when the line is typed. A guess at why, not tested: 44% of the user lines in a pass carry no move at all and each contraction is drawn on half its eligible lines, so a given casual form is seen on a fraction of its rule's lines.
3. **It costs nothing on deck lines.** Formal lines read the same on the new runs as on the control (75.7% against 74.3%; thing kept 89.7% against 90.8% on the held-back lines).
4. **Tidying does better on table typing, and on what tidying can reach.** On the 70 table pairs `tidy(typed)` is the formal string, so tidying gives back exactly the formal number.

## The choice it leaves the owner

On the 70 table pairs at the default, blind:

- **Tidy only** (the shipped `wordfirst_talk.py` default, the control runs): 74.3% clean (finding 369 read the same: 73.6% tidied, 71.4% formal). Tier 3 tidied, finding 369: 11 of 20 clean. The deck and the runs stay as they are.
- **Trained only** (`--raw` on the casual runs): **66.4%** clean; tier 3 **6 of 20**. Gains: no rewriting of what the person typed, and a line the tidier does not know still reaches him; costs: 8-9 points on table typing, and a noun's `'s` is read as a plural.
- **Both** (tidy, then the casual runs): 75.7% clean on the table pairs -- tidying makes the line the formal one, and the casual runs read formal lines as well as the control. Tier 3 tidied on the casual runs was not decoded; on the formal strings it reads 14 of 20, as the control does. Nothing on the table pairs separates *both* from *tidy only*; what *both* adds is a model that is not lost when the tidier misses a form.

Whichever is picked, the tidier stays worth keeping in front: it is at least as good as training on every cell read here.

## What it does not settle

One reader, who also wrote the typed twins. Each sheet item shows both lines, and a garbled reply to a typed line ("folk helmet", "pianoes") is plainly from the typed line -- so the raw arm is the most exposed to the reader, and a reader who expects the typed line to do worse would find it so. Two seeds a side, and seed 1337 carries most of the raw gap (15.7 points against 2.9 on seed 2): a third and fourth seed would say whether the gap is 9 points or 3-15. The move cells are 2-10 replies. The held-back read says "same reply" or "not", not "better" or "worse". They're, he's, she's, isn't and won't are untrained and not in the set; couldn't is untrained and fails both ways. The thing-kept count misses a reply that names the thing by a pronoun. The control's formal sheet is a fresh read of a fresh draw, so it is not finding 369's 71.4%.

## Reproduce

- `python scripts/wordfirst_talk.py --run nano1m_wordfirst_casual1p25_8x128 --raw --seed 1 "my paper is kinda long" ...` (the hand read).
- Train: `data/run_wordfirst_casual1.py` (gitignored; `python -m corn.train --config configs/nano1m_wordfirst_casual1p25_8x128.py`, then `_seed2`), through `scripts/gpu.py run`.
- `python scripts/probe_wordfirst_casual.py decode` (CPU, ~5 min: four runs, both settings, both sets), `auto`, `sheet`, the labels in `evals/results/wordfirst_casual__blind_labels.txt`, `tally`; then `python scripts/probe_wordfirst_trace_wrong.py evals/results/wordfirst_casual__trace_items.json evals/results/wordfirst_casual__traced.txt`.
- `evals/results/wordfirst_casual__held.json` (the 2,223 lines' replies, 2.8 MB) stays local; `decode` rewrites it.

**Cost:** 2026-12-08, 11:00 to ~11:45 by the machine's clock (~45 min against the brief's estimate of ~40 min): quick checks and pre-registration ~4 min; both runs 218 s of card through the lock (118 s and 100 s); the hand read; decode 5 min on the CPU; a blind label of 480 replies; trace 27 s; the write-up.
