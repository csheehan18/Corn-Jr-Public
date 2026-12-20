# Taught turns compose on his own lines and carry partway to strangers

**Full result:** SHIFTS_DOC (86b9ae8e, plan [PLAN-WORD-FIRST-SHIFTS](../PLAN-WORD-FIRST-SHIFTS.md)). The standard
deck gains a layer of lines whose mood turns on how their parts fit. Nine forms, 167,236 rows, 10% of its blocks
(`scripts/wfgen/shifts.py`): contrast ("A, but B"), afterthought ("A. B though"), concession ("even though A, B" in
either order), consolation ("A, but at least B", read okay), same-mood controls, expectation in four cells,
comparison, understatement ("not bad", read okay) and change ("no more THING"). Each row has a read that names the
rule's steps (`bad, but, good`, `bad, at least, okay`). Four runs over two draws, 44,815 iterations, against
std/1-3. He learned the rules: **on held combinations never trained he reads the whole right 97.5% against std's
49.4.** On strangers' turned lines (set T, sealed before the build) he moves **42.9 -> 52.2**; every shift run is
above every std run. Two blind readers put him on the page **15.2 -> 22.1** (every shift run above every std run),
and on set S's `not_but` lines **8.7 -> 21.4**. Both T1 and T2 miss their bars, and set R's mood falls 3.1, just
outside its bar.

| row | bar | std/1-3 | shift/1-4 | holds? |
|---|---|---|---|---|
| T1 (primary) set T read whole right | 55+ | 42.9 (36.4-47.8) | **52.2** (50.7 / 51.7 / 55.5 / 50.7) | no |
| T2 set T on the page, blind (agreement 93.2%) | std + 10 | 15.2 (14.1-16.3) | 22.1 (20.8-23.4) | no (+6.9) |
| T3 afterthought + consolation + understatement, set T | std + 20 | 25.8 (registered 26.2) | 46.1 | at the bar (+20.3; +19.9 on the registered figure) |
| T4 held combinations, read whole right | 80+ | 49.4 | **97.5** (96.5-99.0); whole read right 95.6 | yes |
| T5 set S `not_but` on the page (reported) | -- | 8.7 | 21.4 | -- |
| T6 set R read mood | within 3 of 62.7 | 62.7 | 59.6 (63.4 / 59.7 / 61.3 / 53.9) | no (-3.1) |
| T6 set Q read mood | within 3 of 58.8 | 58.8 | 60.3 | yes |

Reported beside the rows:
- **T-known** (set T with rare content words swapped for deck words): **42.3 -> 58.9**. Once the turn is taught,
  the words start to count. Untaught, swapping them moved nothing (42.9 / 42.3).
- **Set T by family** (read whole right):
  - consolation 6.9 -> 43.8
  - understatement 15.3 -> 32.3
  - expectation 50.0 -> 59.4
  - contrast 44.4 -> 56.2
  - change 41.7 -> 52.1
  - afterthought 56.5 -> 63.0
  - concession 56.9 -> 53.1
  - comparison 55.6 -> 59.4
  - same-mood controls **64.8 -> 50.0**
- **Blind page by family:** consolation 9.0 -> 32.3, understatement 6.9 -> 22.9, expectation 11.8 -> 20.3,
  comparison 20.1 -> 28.6. Controls fell 31.5 -> 20.1, and concession 23.6 -> 21.9.
- **shift/4** is the weak run on every row (set R 53.9, set Q 53.1). Without it, set R reads 61.5, inside its bar.

**What it says.**
- **The rules install, cleanly.** On deck-shaped lines he applies every form at 88-100% and writes the right read
  95.6% of the time, including the "okay" value he had never had. These are not shortcuts: last clause equals
  whole on only 48% of two-clause rows, and every form word sits at 38-61% good.
- **Strangers get part of it.** This is finding 331's shape again, wider: composition on the layer's own lines, about
  a third of the way on natural ones. The okay families moved most (they started near zero). Concession did not move.
- **The read moves more than the reply.** On set T the read gained 9.3 points but the page only 6.9, from a low
  base. The readers marked most misses as stock replies keyed to a mood (finding 398's `m`). The okay pool's "Fair,
  it is what it is" repeats across understatement lines.
- **The cost is same-mood lines.** "X and then Y", both bad, now reads as a turn half the time (controls 64.8 ->
  50.0). The layer's controls were 8% of its rows against contrast's 15% and concession's 16%. Too few to keep "then" and
  "and" from reading as turns.
- **By hand** (std's casual chat lines from finding 398's session, shift/1 greedy): "my car broke down but my dad
  fixed it" now reads `bad, but, good` -> "That's great to hear, how's your dad feeling about it?". "lost my
  wallet, at least my phone is ok" reads `bad, at least, okay`. "i used to love that cafe, its closed now" still
  reads good.

**Call: the layer teaches the turn. It carries to strangers short of the bars, and it costs same-mood lines and a
little of set R.** Adoption is the owner's call; nothing is adopted.

**Owner, 2026-12-13: adopted.** ("Let's adopt it"). The shifts layer joins the standard 1M deck under the space rule
(`partsevreadshiftspace_p25`, docs/COMMANDS.md), and shift/1-4 is the control for the next arm. The levers the read names:
- more same-mood controls;
- an okay reply pool that takes up the line;
- and, for strangers, more varied clause sources than the deck's own single-clause news.

Registered before any shifts run trained (86b9ae8e). Set T and T-known were sealed and their baseline was committed
before the build (f1494372, b4610343). Files:
- `evals/results/wordfirst_parts__replies_nano1m_wordfirst_shift*` (decodes of t, tk, r, q, s);
- `wordfirst_shifts__held_*.json`, `__held_score.txt`;
- `__t_score.txt`, `__tk_score.txt` (beside std's `__t_baseline.txt`, `__tk_baseline.txt`);
- `__lost.txt`;
- the blind sheet `__blind.txt`, its key and two label files, `__read.txt`.

**Cost:** 2026-12-13, about 2 h 15 min wall from plan to finding:
- the plan and research about 35 min;
- set T and its baseline about 25 min;
- the generator, gates and hand read about 40 min;
- 2,445 s of card for four runs and every decode;
- four blind reader halves about 3 min each.

Estimate given: 3-3.5 h.
