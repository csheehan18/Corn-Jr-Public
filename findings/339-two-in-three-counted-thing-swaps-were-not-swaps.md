# Two in three counted thing swaps were not swaps

**Full result:** The swap count findings 334-338 quoted -- `probe_wordfirst_pilot.kept_swapped`, pinned in 335 -- calls a reply a swap when it misses the user's word and says *any* other book word the user did not say, verbs and describing words included. Read by hand, most of its swaps are sensible replies that happen to say "help", "go", "start", "wait" or "soon" ("It could help to keep them somewhere warm so they do not get cold." for a wet dog). A new count, `thing_swap`, takes nouns only, said as nouns, and grades them by how near the other thing is to the user's: **same kind** (concert/festival, rabbit/cat), **near** (the same family of kinds: test/meeting, bike/rain jacket), **another noun** (anything else: "your pockets and bags", "drink some water"). A hand read of 25 of each at the grown 4 x 128 (both decks, both seeds) found real swaps in **18 of 25 same-kind, 23 of 25 near, 11 of 25 other-noun**. Weighted by those rates, **the grown 4 x 128 swaps the thing on about 5% of the 613 lines that carry one (31 and 32 estimated), where the old count said 20% (124 and 121)**; across the four 4 x 128 runs about a third of the old count is real (195 of 573). Every direction the earlier findings drew holds under the new count, and only the size shrinks: size does not fix it (334: 4.0-5.2% at all three widths), swap-mode ring swaps more (336: 12-14% against 7-8%), ring on top costs nothing (337: 6.6-9.6% in all eight cells), the grown deck is level with the old one on the old deck's own lines (338: 5.1-5.9% against 5.4-7.4% at 4 x 128). What it adds: **an older run reading lines phrased the newer deck's way swaps twice as often (12.5-14.6% against 5.4-7.4% on its own build's lines)** -- unfamiliar wording, not the thing, is where swaps cluster.
**The instrument.** `scripts/probe_wordfirst_pilot.py thing_swap`, beside `kept_swapped` (kept unchanged, so the earlier numbers reproduce). Kept is decided as before; a swap needs a noun of the book (`NOUN_SENSE`) in the reply as the word or its plural, not every inflection (`plan` no longer matches `planes`), that the user did not say. Same kind means a shared book kind or a shared item same-kind group; near means the same family in `FAMILY` (food, thing, place, living, happening; any other kind is its own family). Read under the book committed at fe47787, not the working tree, which another session is growing (`scripts/probe_wordfirst_swaps.py --head <dir>`). Still a bound: a noun said as a verb counts ("plan how you will get there"), a synonym counts ("the test" answered "the exam", "money" answered "bags"), and a real swap across families lands in other-noun, where half the lines are advice.

## The hand read (`evals/results/wordfirst_swaps__read.txt`, labels `..._read_labels.txt`)

75 lines, 25 a grade, drawn from the four 4 x 128 runs on the grown set's shared lines, read with no run beside them.

| grade | lines at 4 x 128 (four runs) | real of 25 read | what the misses were |
|---|---|---|---|
| same kind | 53 | 18 | "pockets and bags" for lost money (three), test -> exam, a tree -> "happy plant", trip -> flight advice, a sweater the user named |
| near | 80 | 23 | "pay with your phone" for forgotten money (two) |
| other noun | 188 | 11 | advice naming a helper (drink some water, wear shoes, bring a jacket) and garbled lines with no thing in the thing's place |

The real ones are what the earlier findings meant: "Good, you already bought gloves." for running shoes; "Ah, this backpack is old." for a wallet; "Nice, your big sister is excited!" for a brother; "you have the meeting tonight" for a test. A garbled reply with a wrong thing in it is counted real.

## The re-count (each run's shared lines whose focus word is a noun; estimate = same x .72 + near x .92 + other x .44)

| finding, set | run | lines | old count | same / near / other | estimated real |
|---|---|---|---|---|---|
| 334, size | 4 x 64 / 4 x 96 / 4 x 128 | 276 | 29 / 24 / 25 | 2/5/19, 6/4/10, 2/7/7 | 5.2% / 4.5% / 4.0% |
| 336, ring | swap-mode ring, two seeds | 401 | 136 / 123 | 13/19/67, 14/19/49 | 14.0% / 12.2% |
| 336, ring | no ring, two seeds | 401 | 95 / 86 | 7/14/35, 10/10/24 | 8.3% / 6.7% |
| 337, ringtop | eight cells (no ring / ring on top, 4 x 64 / 4 x 128, two seeds) | 276 | 50-67 | 2-8 / 5-13 / 16-27 | 6.6-9.6% |
| 338, grow1 | 337's 4 x 64, two seeds | 613 | 174 / 206 | 19/27/55, 29/32/85 | 10.2% / 14.3% |
| 338, grow1 | grown 4 x 64, two seeds | 613 | 139 / 125 | 12/18/42, 11/12/49 | 7.1% / 6.6% |
| 338, grow1 | 337's 4 x 128, two seeds | 613 | 179 / 149 | 14/38/59, 19/24/56 | 11.6% / 9.9% |
| 338, grow1 | **grown 4 x 128, two seeds** | 613 | 124 / 121 | 10/10/34, 10/8/39 | **5.1% / 5.2%** |

**By the build a line came from** (grow1 set; 226 lines from 337's build, 387 from the grown one):

| run | 337's lines | the grown build's lines |
|---|---|---|
| 337's 4 x 64 | 6.3% / 13.8% | 12.5% / 14.6% |
| grown 4 x 64 | 8.3% / 6.5% | 6.4% / 6.7% |
| 337's 4 x 128 | 7.4% / 5.4% | 14.0% / 12.5% |
| grown 4 x 128 | 5.9% / 5.1% | 4.7% / 5.2% |

On the older deck's own lines the grown 4 x 128 is level with 337's (338 said so from the old count). On lines phrased the newer way, the older runs swap two to three times as often as on their own; the grown runs, which saw both phrasings' kind, do not.

## What it says

- The copy of the user's thing is far less broken than findings 333-338 put it: about one line in twenty at the grown 4 x 128, not one in five. Findings 334-338's swap numbers are this instrument's, and none of their conclusions turns on the size.
- Swaps cluster where the user's line is worded in a way the run never trained on. That points at reading the line, not at recalling the thing -- and at the stranger read (users' own wording) as the test that would show the real rate.
- The older text world (finding 330) is not far off once the count is fixed: it named a wrong thing for 18 of 192 things it never trained (9%) and 0-2 for trained ones, by a hand read of a different shape. The gap I described to the owner from the old count -- copying works there and not here -- was mostly the instrument.

**What it does not say.** The grade rates come from one read of 75 lines at 4 x 128 on one set and are applied to every run; a garbled run with a different mix of misses would have a different rate. Synonyms, nouns said as verbs and cross-family swaps stay in the count's holes. My own labels.

**Next.** No arm for the thing swap until a read of users' own wording says it is still there; future swap counts quote `thing_swap`'s same-kind and near (the ring probe prints them beside the old count).

## Reproduce

- `git archive fe47787 scripts | tar -x -C <dir>`; `python scripts/probe_wordfirst_swaps.py --head <dir>` -- every table above, and the read sheet (byte-identical on a second run).

**Cost:** 2026-12-02, ~40 min: per-word line count and a first read of 40 old-count swaps ~10 min, the new count and re-score of 31 runs' saved replies ~10 min CPU (no decode), hand read of 75 ~8 min, write-up ~12 min.
