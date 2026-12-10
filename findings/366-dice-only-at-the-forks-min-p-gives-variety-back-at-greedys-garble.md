# Dice only at the forks: min-p gives variety back at greedy's garble

**Full result:** The min-p read (owner 2026-12-08, "Yes"): finding 358's two 8 x 128 runs on `w25c_p25`, decoded four ways on all 4,013 held-back lines and read blind on 75 of them. *min-p* drops every token whose probability is under r x the top token's and samples the rest at temperature 1.0 -- new as `CornModel.generate(min_p=...)`, off by default. **The pre-registered call is *Dice at the forks is free*, through r = 0.3.** At **minp30** he garbles **13 of 150 against greedy's 11** and reads **117 clean against 114**, while **98.8% of his replies are distinct against greedy's 93.0%** and 5.2% end on a question against 1.4%. **minp10** gives more variety back (99.5% distinct, 11.0% questions, as many as t07's 16.3% nearly) but **garbles 21**, ten more than greedy -- at the noise line, and the same as t07's 18. Three of eight predictions failed: minp10's garble (row 1), greedy's share of held wide-entry cells, which is not low (row 5: greedy says the one held tasty cell its path runs through on 12 lines), and t07's gap over greedy, 7 rather than 10 or more (row 7). The garble that min-p lets back in is mostly splices (minp10: 13 of 21), with three broken words where greedy has none.

## What was counted, every held line (4,013 a run; means of the two seeds)

| setting | whole reply trained | sentences trained | distinct replies | ends on a question | mean words |
|---|---|---|---|---|---|
| greedy | 20.0% | 35.3% | 93.0% | 1.4% | 19.1 |
| t07 (0.7, top 50) | 15.2% | 31.0% | 99.5% | 16.3% | 18.4 |
| **minp10** (r 0.1, T 1.0) | 16.9% | 30.3% | **99.5%** | **11.0%** | 17.7 |
| **minp30** (r 0.3, T 1.0) | 18.6% | 32.8% | **98.8%** | 5.2% | 18.1 |

No reply in any setting holds a sentence twice. 46% of the deck's own replies end on a question; t07 keeps a third of that, minp10 a quarter, minp30 a tenth, greedy almost none.

**The four wide 25 x 25 entries** (pooled over seeds; a cell is held if (i + j) % 4 == 3 and its words appear nowhere in train.txt -- 32 held cells leak and are counted as trained; free choice would say a held cell 22-25% of the time):

| setting | replies saying a wide-entry sentence | of those, a held cell | distinct cells said | of those, held |
|---|---|---|---|---|
| greedy | 84 | 15 (17.9%) | 31 | 4 (12.9%) |
| t07 | 191 | 17 (8.9%) | 180 | 17 (9.4%) |
| minp10 | 133 | 17 (12.8%) | 127 | 15 (11.8%) |
| minp30 | 117 | 14 (12.0%) | 104 | 13 (12.5%) |

The distinct-cells columns were added after the first count, before any row was scored: greedy's 15 held replies are 12 of one cell, "That is a good one, I bet that was a nice part of the day." after every "I finished the ..." line. Greedy says few cells, not unheld ones; the sampled settings say many and land on a held one about one time in nine, half of free choice. Finding 356's hand read at t07 found 8 of 59 (14%).

## The blind sheet (75 lines never on a sheet, 8 replies an item; cells of 150)

| setting | clean | awkward | wrong | garbled | another thing's line | does not fit |
|---|---|---|---|---|---|---|
| greedy | 114 | 17 | 19 | 11 | 2 | 6 |
| t07 | 103 | 26 | 21 | 18 | 1 | 2 |
| **minp10** | 109 | 14 | 27 | **21** | 4 | 2 |
| **minp30** | **117** | 15 | 18 | **13** | 2 | 3 |

Seeds agree: greedy 58 / 56 clean, minp30 60 / 57, minp10 55 / 54, t07 47 / 56. **The garbled by finding 359's kinds:**

| setting | splice | intrusion | broken word | copy error | repeat |
|---|---|---|---|---|---|
| greedy | 8 | 1 | 0 | 1 | 1 |
| t07 | 12 | 3 | 1 | 2 | 0 |
| minp10 | 13 | 2 | 3 | 2 | 1 |
| minp30 | 9 | 1 | 1 | 2 | 0 |

Three items hold 14 of the 63 garbled replies ("Salmon, can you cook it?" 6 of its 8 replies, "Yay, my test is pretty easy." 4, "My tie is shorter than I thought." 4), garbled under every setting -- lines no setting rescues.

## Predictions, by row (pre-registered in `scripts/probe_wordfirst_minp.py`, committed at 67e0dc95 before the decode)

| prediction (odds) | read | |
|---|---|---|
| 1. minp10 garbled within 5 of greedy's (50%) | 21 against 11 | failed |
| 2. minp10 clean within 10 of greedy's (55%) | 109 against 114 | held |
| 3. minp10 distinct at least 97% (60%) | 99.5% | held |
| 4. minp10 ends on a question in at least 10% (50%) | 11.0% | held |
| 5. minp10 held share at least 10% and greedy's at most 4% (50%) | 12.8%; greedy 17.9% (12.9% of distinct cells) | failed |
| 6. minp30 between greedy and minp10 on garbled and distinct (70%) | 11 < 13 < 21; 93.0 < 98.8 < 99.5 | held |
| 7. t07 garbles 10+ more than greedy (65%) | 18 against 11 | failed |
| 8. minp30 garbled within 5 of greedy's (60%) | 13 against 11 | held |
| call | minp30: rows 1 and 3 hold for it | *Dice at the forks is free* |

## What it says

1. **Where he is sure, a sampled step and a greedy step agree; the garble comes from the steps where he is not.** At r = 0.3 he only gambles on tokens at least a third as likely as his best; that keeps every fork he really has (98.8% distinct) and cuts the long tail that splices come from. At r = 0.1 the tail is back, and so is t07's garble.
2. **Variety and questions are different things.** minp30 makes nearly every reply different but asks in 5% of them. A question is a low-probability fork at the end of a reply ("... a nice part of the day." against "... Oh, also, how was it?"), so the floor that keeps garble out also cuts most questions. minp10 asks as t07 nearly does and garbles as t07 does.
3. **Greedy's "one path" is not "no new combinations".** Greedy said only 31 distinct wide cells in 8,026 replies, but the path it collapses onto can be a held one; held-cell shares read on greedy decoding are about one or two paths, not about choosing.

**Consequence.** minp30 is the setting experiment 2 adds to its counted columns, and the candidate to replace greedy as the 1M read's default where variety matters; greedy stays the default for garble reads until a second deck agrees. Questions want their own lever (the data's or the runtime's), not a lower floor.

## What it does not settle

One deck, two seeds, one sheet; the reader labelled blind but is the session that designed the read. The garble gaps (minp30 +2, minp10 +10) are at or under the noise line of 10 on 150, so "free" means "not distinguishable here", and minp10's cost is a bound. Greedy garbles 11 here against 9 on finding 359's deck and t07 18 against 41: this deck garbles less when sampled, so the gap a floor can close was small to begin with. Temperature stayed at 1.0 for both floors; r = 0.2 and a floor at 0.7 are untested.

## Reproduce

- `python scripts/probe_wordfirst_minp.py entries` (the four wide entries as built at a834b4d7, from `git archive`) -> `evals/results/wordfirst_minp__entries.json`.
- `python scripts/probe_wordfirst_minp.py decode` (CPU, ~5 min) -> `wordfirst_minp__replies.json` (3.9 MB, kept local, as finding 359's).
- `python scripts/probe_wordfirst_minp.py auto` -> `wordfirst_minp__auto.json`.
- `python scripts/probe_wordfirst_minp.py sheet` -> `wordfirst_minp__blind.txt`, `_key.json`; labels in `wordfirst_minp__blind_labels.txt`; `tally` -> `_tally.json`, `_garbled.json`.

**Cost:** 2026-12-08, ~07:54 to ~08:12 (~18 min against the brief's estimate of ~30 min): min-p option, `check_model.py` and ten lines decoded by hand ~4 min; probe ~3 min; decode 313 s on the CPU (reading for the next experiment beside it); counts and the instrument fix ~2 min; blind label of 600 replies ~3 min; write-up ~4 min. No GPU.
