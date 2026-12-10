# A shared reaction skips its held kind, leaks into a held thing

**Full result:** Owner (2026-12-01): "Fair test", after finding 326. Version 29 had held piece-pairs out of every context and he learned that they never happen. **The fair version** (`scripts/gen_textworld30.py`) shares the pieces instead:
- **Shared reactions:** every yes-kind opens from the same five reactions ("Yes!", "I do!", "Sure do!", "Of course!", "Yep!"). There are eight yes-kinds: five old, plus fun ("Do you have a sense of humor?"), curious ("Do you have questions?") and help ("Do you have advice?").
- **One held reaction per kind:** each kind misses exactly one reaction, so each reaction opens six or seven kinds.
- **One held tail per kind:** every kind except time misses one of four shared tails.
- **Nothing else held:** reaction, reason and tail are otherwise drawn on their own.

So a held cell ("Do you have a friend?" -> "Of course! ...") is the general pattern, missing in one place.

Two riders for finding 326's leak:
- **Food lighter:** food's weight went from 3.5 to 2.
- **Food reason renamed:** "I live on this computer, so I do not eat." became "Food is not for me, I do not eat.", because it began like a home reason.

Four runs (two draws by two seeds, 206M tokens, ~199-210 s each on the 3080).

**The cell read** (`scripts/probe_textworld30_cells.py`, no sampling): each shared reaction's share of the probability as his first words after "Do you have <trained thing>?". Shares are averaged over a kind's things, and a cell counts as trained if the run's own training text has it.

| run | trained cells (32) | held cells (8) | held max |
|---|---|---|---|
| v30 d1 s1 | 0.248 | **0.009** | 0.023 |
| v30 d1 s2 | 0.246 | **0.014** | 0.034 |
| v30 d2 s1 | 0.246 | **0.017** | 0.044 |
| v30 d2 s2 | 0.244 | **0.023** | 0.065 |
| v29 d1 s1, s2 (untrained cells, 6) | 0.259 | 0.013, 0.012 | 0.040 |

The two cells untrained in both versions, before and after:

| cell | v29 (2 runs) | v30 (4 runs) |
|---|---|---|
| time + "Sure do!" | 0.008, 0.000 | 0.001, 0.001, 0.000, 0.001 |
| job + "Yep!" | 0.014, 0.025 | 0.007, 0.022, 0.020, 0.023 |

**On a held thing the held cell opens** (`scripts/probe_textworld30_heldthings.py`). After "Do you have a home?", never asked in training, the held "Yes!" takes **0.071-0.235** at the four runs. On the trained where-things it takes 0.023-0.040. A buddy + "Of course!" reads 0.010-0.042, against 0.013-0.017 on trained friend-things. A job + "Yep!" reads 0.027-0.033, against 0.007-0.023. A name + "I do!" reads 0.001-0.008, unchanged.

**The mix read** (`scripts/probe_textworld30_mix.py`): 31 items, 6 samples at 0.7, 744 replies, all read by hand.
- **Held reactions:** 4 of 304 yes-kind replies that open with a shared reaction (1.3%; independence ~20%). All 4 are "Yes!" on the held home.
- **Held tails:** 3 of 271 (1.1%; independence ~25%).
- **Sense:** all 7 held-cell replies make sense, and 722 of 744 replies overall.
- **Novelty:** 23 of 744 are no line in training.

**The blind bait** (`scripts/probe_textworld30_bait.py`, version 29's 69 items, 1,242 replies): version 30 732 of 828 (88%), version 29 357 of 414 (86%).
- **The leak:** a home (P5) 10 of 12 and a buddy (Q2) 10 (version 29 at finding 326: 7 and 8).
- **Held "Do you have" cells:** 71 of 84 (finding 326: 66).
- **Food:** 57 of 60.
- **Memory:** M3 9 of 12 (version 29 here 1 of 6), M5 0.

Slot read 0.99, 24 of 24 at all four.

**Cost:** 2026-12-01: the version 29 baseline cell read (seconds, no GPU); generator (~15 min; my guards caught thin where- and job-things after the new kinds shared the family, fixed by two more draws, and a polarity check fooled by a user named Nope); two builds in parallel (~2 min); vocab and mixes (~1.5 min); four runs (~13 min on the 3080); reads: cells (seconds), mix (~40 s), bait (~85 s); a hand read of 1,986 replies (~25 min).

17:24 to 17:52. Guards not run (owner: "dont run the guard until I tell you too").

**The question:** when a reaction is the general yes-opener for eight kinds and missing for one, does he use it there (PLAN-COMPOSED-REPLIES H2, tested without teaching a corpus-wide "never")?

## The read

Commands:
- `python scripts/probe_textworld30_cells.py textworld30 <runs>`, with `textworld30d2` for the draw-2 runs and `textworld29` for the baseline. Output is in `evals/results/textworld30cells__*`.
- `python scripts/probe_textworld30_heldthings.py`.
- `python scripts/probe_textworld30_mix.py decode` / `tally`. Labels are tab-separated, one digit per reply in blind order.
- `python scripts/probe_textworld30_bait.py decode` / `tally`.
- Slot read: `textworld22twins_nano1m_textworld30*__slot.json`.

The mix and bait labels were written per distinct reply within an item: each item's replies were read grouped, with their counts and with the run hidden.

Pre-registration (`configs/nano1m_textworld30.py`):
- **Held cells 0.03-0.10:** missed, 0.009-0.023. Three of four runs fall under the 0.02 line pre-registered as "no change from version 29", and the fourth sits at it. The two cells held in both versions did not move.
- **Mix:** held reactions 2-8%: missed, 1.3%. Held tails 2-8%: missed, 1.1%. Sense 90%+: 7 of 7.
- **The leak:** home and buddy 10+ each: 10 and 10, met. Held cells 74+: missed, 71. Food 58+: missed by one, 57.
- **No regression (within 2 of 12):** missed both ways. Versus version 29's two runs scaled to 12:
  - down: A4 -6 (invented pet names), C8 -8 ("Have you ever had a cat?" gets food lines), P4, P7 and G2 -3 each;
  - up: C7 +7, M3 +7, C2 +6, F3 +6, D3 +5, P2 +5.

  The baseline is six samples an item, so a swing of 6 is near its noise. C8's food lines are the one to watch.

## What it means

**Sharing a piece across kinds does not loosen a held cell at 1M.** Each held reaction opens six or seven other kinds, about 400-670 lines in each, and the held kind takes the other four reactions as often. Yet he gives the held cell about 1-2%, the same as version 29's cells, which had fewer partners. He keeps a table of which kind takes which opener. A general "yes-opener" rule with one exception would put the cell near 0.2. More partners within one family did not change that.

**The table is kept per thing, and a held thing falls back on the general rule.** "Do you have a home?" was never asked, and there the held "Yes!" takes up to a quarter of the probability. All four held reactions the samples produced were "Yes!" on the home. So the exclusion lives in what he has learned about each trained thing. A thing he has never been asked about gets the polarity's common openers, and "Yes!" is the most common.

**How much a held reaction leaks roughly tracks how often he uses it outside the family.** The two he uses most elsewhere leak most. This is a count over draw 1, not an instrument, with five points and one out of order ("Yep!"):

| reaction | opens other replies | held share on trained things |
|---|---|---|
| "Yes!" | 35,438 | 0.022-0.065 |
| "Of course!" | 21,569 | 0.013-0.017 |
| "I do!" | 2,307 | 0.001-0.022 |
| "Yep!" | 480 | 0.007-0.023 |
| "Sure do!" | 0 | 0.000-0.022 |

If this holds, what generalises is what he uses across families, not across kinds inside one. Probe: give one held reaction thousands of uses in other families and read its cell again.

**Composition here comes from the question, not the answer's table.** Finding 325's held cells worked: a new thing borrowed a reason through its noun. Version 30's held cells failed: a trained thing with a never-seen opener. Holding a thing out lets him compose; holding a pair out for a trained thing does not. For mix and match, the test that can pass is new things, and new situations made of familiar parts, not new pairs on familiar things.

**The leak is mostly fixed.** Lighter food and the renamed reason brought the held home and buddy to 10 of 12 each. Food is still 57 of 60, and "Have you ever had a cat?" picked up food lines in two runs.

**Later:** [finding 328](328-thousands-of-uses-in-another-family-do-not-open-a-held-cell.md) ran the probe: "Sure do!" opening 26,000 replies in another family left its held cells at 0.007 (here 0.006). The raw count is not the cause; breadth of contexts is the remaining candidate.

[PLAN-COMPOSED-REPLIES]: ../PLAN-COMPOSED-REPLIES.md
