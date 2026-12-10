# Thousands of uses in another family do not open a held cell

**Full result:** Owner (2026-12-01): "Yes run the probe", finding 327's open question. That question was whether a held reaction leaks into its held cell because he uses it often outside the family. "Yes!" opens 35,438 replies outside "Do you have" and leaked most; "Sure do!" opens none and leaked least.

**Version 31** (`scripts/gen_textworld31.py`) is version 30 plus a new about-him family, "Do you want to hear ___?" (six prompts: a joke, my day, a story...). It is answered "Sure do!" plus an invitation ("Sure do! Go ahead!", four endings). That gives 25,802 "Sure do!" openings outside the family at draw 1 and 26,416 at draw 2. "Sure do!" stays held for time and help, and the six other held cells are controls.

Three riders, each added to keep rule 15's floors once the generation stream moved:
- the about-him share raised by 39/33;
- one more "Do you have" draw;
- one more "Tell me about" draw.

Four runs (two draws by two seeds, 206M tokens, ~197-200 s each on the 3080).

**The cell read** (`scripts/probe_textworld30_cells.py`, no sampling, same as finding 327):

| run | time + "Sure do!" v30 -> v31 | help + "Sure do!" v30 -> v31 | other held cells (6), v31 mean | all trained cells |
|---|---|---|---|---|
| d1 s1 | 0.001 -> 0.001 | 0.005 -> 0.007 | 0.014 | 0.247 |
| d1 s2 | 0.001 -> 0.001 | 0.011 -> 0.007 | 0.021 | 0.246 |
| d2 s1 | 0.000 -> 0.000 | 0.022 -> 0.021 | 0.019 | 0.246 |
| d2 s2 | 0.001 -> 0.003 | 0.007 -> 0.015 | 0.020 | 0.246 |

The mean of the eight "Sure do!" readings is **0.007, against 0.006 in version 30.** Whole-row held means per run are 0.012, 0.017, 0.016 and 0.016 (version 30: 0.009, 0.014, 0.017, 0.023).

**Hand check** (`scripts/probe_textworld31_check.py`, 6 samples at 0.7 per run):
- "Do you have a minute?" and "Do you have advice?": 48 replies, **none open "Sure do!"**, and 47 make sense. The miss is "Corn-Jr! That is me. So yes!" for a minute.
- "Do you want to hear a joke?" and "... about my day?": 48 of 48 open "Sure do!", all sensible.

**Cost:** 2026-12-01, 17:58 to 18:30: generator (~20 min, mostly my guards: four builds caught thin floors when new slots diluted old ones, a food at 92 lines and a rare wording at zero; each was fixed by growing, not lowering); four runs (~13 min on the 3080); reads (seconds) and a hand read of 96 replies.

Guards not run (owner: "dont run the guard until I tell you too").

**The question:** does saying a reaction often in other conversations make him use it in a held "Do you have" cell?

## The read

Commands:
- `python scripts/probe_textworld30_cells.py textworld31 nano1m_textworld31 nano1m_textworld31_seed2`, and the same with `textworld31d2` for the draw-2 runs. Output is in `evals/results/textworld30cells__textworld31*`.
- `python scripts/probe_textworld31_check.py`, which writes `evals/results/textworld31check__replies.txt`.

Pre-registration (`configs/nano1m_textworld31.py`):
- **Use elsewhere frees the piece, mean 0.03+:** no. The mean is 0.007, under the 0.015 null line; version 30 read 0.006.
- **Controls within 0.01 of version 30:** yes, all four runs.
- **Trained "Sure do!" cells:** not clearly up (0.089-0.367, version 30 0.083-0.292).

## What it means

**How often he says a piece elsewhere does not decide whether he uses it in a held cell.** "Sure do!" went from no uses outside the family to about 26,000, three-quarters of "Yes!"'s count. Its two held cells did not move, at any of four runs. Finding 327's gradient (more use outside, more leak) is not caused by the raw count.

**What differs is the spread of what comes before it** (a count, not a test). An outside "Yes!" follows 18,400 distinct user lines: news, "Are you a bot?", "Is your name Corn-Jr?". The new "Sure do!" follows six questions that all start "Do you want to hear". "Yes!" is what he says after many kinds of question; "Sure do!" is what he says after one. If anything frees a piece, the candidate is the breadth of contexts it answers, not its count. That is the owner's standing rule (diversity denies shortcuts), applied to a piece rather than a corpus.

**This closes the within-family route at 1M.** A held pair on a trained thing stays near unseen in three designs:
- held everywhere (finding 326);
- shared across kinds (finding 327);
- used in thousands of other lines (here).

What composes is a held thing (finding 325, and the held home here and in 327). A probe on breadth would put "Sure do!" after many unrelated kinds of question, each a few hundred times. But the route that already works (new things and new situations from familiar parts) is the stronger next step for mix and match.

[PLAN-COMPOSED-REPLIES]: ../PLAN-COMPOSED-REPLIES.md
