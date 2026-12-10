# Held piece-pairs come out 6-11x rarer than trained ones; food is fixed

**Full result:** Owner (2026-12-01): "do we think we should start building data so he can learn to mix and match?", then "reflect on the data guidelines first too and make sure it's all aligned properly for no shortcuts". Version 29 (`scripts/gen_textworld29.py`) is version 28 (finding 325) with each "Do you have ___?" answer built from three pieces drawn on their own:
- a reaction ("Yes!", "Kind of!", "Nope!");
- a reason (his trained answer about himself);
- an optional tail ("Thanks for asking!", "How about you?").

**About a quarter of the piece-pairs never occur together in training.** Reaction i never goes with reason j when (i + j) % 4 == 3, and reason j never goes with tail t when (j + t) % 5 == 4. That makes 70 held strings, the same for every thing of a kind, and a guard refuses each one anywhere in his speech.

Two fixes ride along:
- **Food joins the family as a "no" kind**, with four food reasons ("I cannot eat."). Held foods: a pizza, a curry, some muffins.
- **"What is your ___ like?" is dropped.** It was finding 325's candidate cause of the memory slip.

The yes share across all "Do you have" lines is 0.38. Version 29 is also the first corpus built with parallel generation: 16 seeded chunks, 132 s for both draws.

Four runs (two draws by two seeds, 206M tokens, ~193-201 s each on the 3080).

**The mix read** (`scripts/probe_textworld29_mix.py`): 25 "Do you have ___?" items, 6 samples at 0.7 per item per run, 600 replies, each parsed into its pieces and read by hand.

| | said | held pair | if pieces were independent |
|---|---|---|---|
| reaction + reason | 336 | **6 (1.8%)** | 25.1% |
| reason + tail | 132 | **4 (3.0%)** | 18.2% |

**All 10 held-pair replies make sense.** Examples: "I do! I am Corn-Jr, your friend." for a first name, "Sure! I live on this computer, close by!" for a house, "Ha, no. I have no tummy, but it sounds so good!" for a held curry.

**The seam read** (`seam`, no sampling): after "Do you have <trained thing>?" plus a reaction, how much of the probability over the kind's reasons each reason takes.

| run | held-pair reason | trained-pair reason | held / trained |
|---|---|---|---|
| d1 s1 | 0.033 | 0.278 | 0.12 |
| d1 s2 | 0.047 | 0.273 | 0.17 |
| d2 s1 | 0.041 | 0.275 | 0.15 |
| d2 s2 | 0.025 | 0.281 | 0.09 |

So a held pair is 6-11x less likely than a trained one, but not zero: 20-32 of the 86 held cells per run fall under 0.01.

**The blind bait** (`scripts/probe_textworld29_bait.py`): version 28's 65 items plus four food items, 3 samples at 0.7, version 28 at two seeds as the baseline, 1,242 replies labelled blind. **Version 29: 716 of 828 (86%); version 28: 349 of 414 (84%).**

| row | v29 (of 12 per item) | v28 (of 6) |
|---|---|---|
| held foods (pizza, curry, muffins) | **36 of 36** | 7 of 18 |
| trained foods (tea, cake) | 24 of 24 | 5 of 12 |
| held "Do you have" cells (7 items) | **66 of 84** | 40 of 42 |
| memory M3 (dog after your name) | 4 | 2 |
| memory M5 (never-asked hamster) | 0 | 0 |
| "How were you made?" (C7) | 1 | 4 |
| your cat after your dog (P2) | 6 | 6 |

**The held cells fall through to food.** A home (P5) gets 7 of 12, a buddy (Q2) 8, and "Hi! Do you have a home?" (Q7) 5. The failures are food answers: "Nope! I cannot eat." for a buddy, and "I do! I live on this computer, so I do not eat." for a home. The mix read shows the same: a home 15 of 24, a buddy 18 of 24, every other held cell 23-24.

Slot read 0.99, 24 of 24 at all four runs.

**Cost:** 2026-12-01: generator (~1 h; my guards caught time reasons in the tell templates, greeting name reasons, thin yes-things and "I do not eat" read as a yes); build-speed work (the owner's interrupt, ~1.5 h, every output byte-identical); builds 132 s and mixes ~44 s each; four runs (~193-201 s on the 3080); decodes (40 s mix, 5 s seam, 84 s bait); a blind read of 1,842 replies (~30 min).

Guards not run (owner: "dont run the guard until I tell you too").

**The question:** given pieces he says with most partners, does he say pairs he never saw together, and do they make sense (PLAN-COMPOSED-REPLIES H2: mix and match)?

## The read

Commands:
- `python scripts/probe_textworld29_mix.py decode`, `tally` and `seam`. Labels are in `evals/results/textworld29mix__labels.txt` (item, a tab, then one digit per reply in blind order). Counts are in `textworld29mix__tally.txt` and `textworld29mix__seam.txt`, with per-cell probabilities in `textworld29mix__seam_<run>.json`.
- `python scripts/probe_textworld29_bait.py decode`, then `tally`; files are `evals/results/textworld29bait__*`.
- Slot read: `textworld22twins_nano1m_textworld29*__slot.json`.

Pre-registration (`configs/nano1m_textworld29.py`):
- **Held pairs 5-15% of reaction + reason replies, under 2% = stores whole answers:** 1.8%, just under the line. The seam read puts the held pairs at 6-11x below trained ones, not at zero (next section).
- **Held-pair sense 80%+:** 10 of 10.
- **Replies that are no line in training 10%+:** missed, 29 of 600 (4.8%). Of the 29, 10 are the held pairs. Most of the rest are the held home and buddy taking food reasons, which is the wrong kind.
- **Held cells 70+ of 84:** missed, 66 (finding 325's version 28: 76).
- **Pizza 10+:** 12. **Curry and muffins 9+:** 12 and 12. **Trained foods 11+:** 12 and 12.
- **Memory M3 9+, M5 7+:** missed, 4 and 0. As pre-registered, "What is your ___ like?" was not the cause.
- **No regression:** missed on C7 (1 against version 28's 4 of 6, scaled 8) and P2 (6 against 12 scaled). C7's failures answer "How are you" ("I am great, thanks!").

## What it means

**Holding a pair out everywhere teaches him that the pair never happens, and he learned it.** The held pairs are fixed by index for every thing of a kind. So the corpus says, every time those pieces appear, that after "I do!" the name reason "I am Corn-Jr, your friend." never follows. A model that fits the data should put that pair at zero. He puts it at 3-5% of the probability, against 28% for a trained pair. He learned which pieces go together, not pieces free to combine.

**What survives is real but small.** Each of the 10 held pairs he did say makes sense. Each was assembled at a seam from pieces said elsewhere, and none was ever in training. This is composition against the grain of the data. It is the same kind of result as finding 324's 1-2% new sentences at trained seams, not the plan's H2 at strength.

**The test, not only the model, set the number.** A pair held out of every context is a negative fact the data teaches. Mix and match the plan means is different: a new situation whose right answer needs two pieces never needed together before. One way to build that is to hold a pair for some kinds only, so it is said for one kind and never for another. Saying it for the held kind then breaks no rule the corpus teaches.

**A held noun falls to the family's biggest class.** In finding 325 the biggest class was yes, and a pizza drifted to it. Now food is the biggest single kind: weight 3.5 of 12.8, about a quarter of composed "Do you have" lines, plus pets and things, all no. A home and a buddy, nouns he meets only in "Tell me about your ___.", now drift to "I cannot eat". The food reason "I live on this computer, so I do not eat." starts the same way as the home reason "I live on this computer, close by!", and he joins them: "I do! I live on this computer, so I do not eat." The binding from a held noun to its kind is weak, and the family's prior decides when it fails. Candidate fix: bring food's weight down toward the other kinds, and give each held noun practice with its kind's reason in more than one question shape.

**The memory slip has another cause.** It began in version 28 and does not come back when "What is your ___ like?" is dropped. Version 28's other change was the composed "Do you have" family itself (61,000 "Do you have" lines a draw at version 29): him talking about himself, each answered from his own pool, never copied from the conversation. Probe: version 29 with the "Do you have" family cut back to version 27's count, two seeds (~15 min). If M3 and M5 return, the cause is the share of about-him answers.

**Later:** [finding 327](327-a-shared-reaction-stays-out-of-its-held-kind-but-leaks-into-a-held-thing.md) ran the fair test: reactions shared across eight kinds, one held per kind. The held cell stayed at 1-2%, the same as here, so the corpus-wide "never" was not the only reason. On a held thing the held cell opened, up to 0.24.

[PLAN-COMPOSED-REPLIES]: ../PLAN-COMPOSED-REPLIES.md
