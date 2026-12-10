# Wider lines and more moods end giving up, not misreading

**Full result:** The owner asked to widen how the person's side says things and to give the deck more moods. Two arms
were trained on the voice2 stack (1M word-first, 8 x 128), three seeds each, and read blind on two sheets by two
readers a sheet (seeds 1-2, 200 picks an arm a sheet). **Arm A** (`wide1`) types some "I ..." lines with the subject
dropped; **arm B** (`wide2`) adds to arm A a writer-authored family of 81 situations, most of them not glad. On the
page, both readers: **sets N + O voice2 18.5 / wide1 22.0 / wide2 23.0%; set P without asks 20.5 / 20.5 / 20.5%.**
The registered bar (wide2 at least 5 above voice2 and 3 above wide1 on both sheets, human within 5 of voice2) fails on
both sheets. **Nothing is adopted; the working deck is unchanged.** What did move is giving up: his admissions ("I
don't know that word") fall from about a quarter of his picks to 4.0% on N + O and 1.5% on P. But **on the page among
replies that are not admissions is the same in every arm** -- 24.3 / 27.8 / 24.0% on N + O, 28.7 / 25.2 / 20.8% on P.
He stopped saying "I don't follow" and said something instead, and what he says instead fits a stranger's line about
as often as his other replies do: about one in four. Giving up was never what kept him off the page; reading the line
is. Arm B also taught him that a long line is bad news (good-news lines answered from the sorry side 2.4 -> 28.7%),
and on his own held-out situations he picks the right mood family 54.7-62.4% of the time against a bar of 80: he
learnt lines more than situations. Predictions: 7 of 12 right (A1-A4, B1, B2, B6), 4 wrong (B3, B4, B5 and the
on-the-page verdict), and the human verdict half right (N + O within 5, P not).

**Amended 2026-12-09:** the family map (`cmp_fam_of`) broke ties between cells in hash order, so the family of a
few wide2 picks changed between runs (fixed in ff9cd2b5: its cells are iterated sorted; `wide-counts`, `wide2-counts`,
`wide-read` and `compose` now give identical output under three PYTHONHASHSEED values). Re-run, only arm B's B3 and
the unregistered length row moved: wide2/3 good-news sorry side 28.5 -> 30.9 (B3 mean 27.9 -> 28.7, seed spread 1.6
-> 4.1), the 10+ words row 36.8 -> 37.9 (spread 15.5 -> 19.0), under 10 words 20.0 -> 20.5. A1-A4, B1, B2, B4-B6
and the blind read are unchanged; no registered call changed (B3 still FAIL).

## What was run

- **Arm A, `wide1`** (deck `wide1_p25`, `WF_WIDE=1`): voice2_p25 with 3.5% of each row kind's "I ..." person lines a
  pass typed with no subject ("Fixed the sink."). His side is voice2's byte for byte. Tokenizer `wordfirst_wide1`.
  Runs `nano1m_wordfirst_wide1p25_8x128` (+ `_seed2`, `_seed3`), 7,614 iterations, best val 0.9526 / 0.9553 / 0.9515
  (commit dcebffc4). Pre-registered in `WIDE_DOC` (`scripts/probe_wordfirst_voice.py`), rows A1-A4.
- **Arm B, `wide2`** (deck `wide2_p25`, `WF_WIDE=2`): wide1_p25 plus the wide family (`scripts/wfgen/wide.py`,
  records in `scripts/wfgen/wide_records/`). Every other block is wide1's byte for byte (`voice.py same --drop-wide`:
  1,322,365 blocks, 0 differing). Tokenizer `wordfirst_wide2` = `wordfirst_wide1` plus 638 whole words, 0 of 945,914
  voice2 / wide1 lines cut differently. Runs `nano1m_wordfirst_wide2p25_8x128` (+ `_seed2`, `_seed3`), 9,279
  iterations by the passes rule, best val 0.9833 / 1.0053 / 0.9914. Pre-registered in `WIDE2_DOC` (commit 1ac89f77,
  before any wide2 checkpoint existed), rows B1-B6 and the blind verdict. Deck read:
  `evals/results/wordfirst_wide2__deck.txt`.
- **Decode** as finding 383's arms: best of five at min_p 0.3, T 1.0, the same seeds for every arm, on sets N (300),
  O (180), P (216 = K + L + M), the 400 held deck lines and set `wheld` (400 held frames of the family, 100 a kind).
  Machine rows: `evals/results/wordfirst_wide1arm__counts.txt`, `evals/results/wordfirst_wide2arm__counts.txt`.
- **Blind read** (`wide-sheet` / `wide-read`, seed 2026120970): sheet NO = 100 lines of N + O at the sets' own mood
  proportions (taggers agreeing), 577 distinct replies; sheet P = set P without asks, 20 lines a group, 588 replies.
  Identical replies merged, no arm named on the sheet. Two readers a sheet, four readers in all. Labels `<y|n><h|r>`;
  "on the page" = `y` for both readers. Agreement 88.7% (NO) and 81.6% (P). Result:
  `evals/results/wordfirst_wide2arm__blind_read.txt` (commit 291dc525).

## The verdict

On the page / human / good, both readers, % of 200 picks an arm (seeds 1 and 2 pooled):

| sheet | voice2 | wide1 | wide2 | wide2 - voice2 (bar +5) | wide2 - wide1 (bar +3) | human wide2 - voice2 (bar within 5) | verdict |
|---|---|---|---|---|---|---|---|
| N + O | 18.5 / 69.5 / 16.0 | 22.0 / 65.5 / 19.0 | 23.0 / 69.0 / 21.0 | +4.5 | +1.0 | -0.5 | FAIL |
| P without asks | 20.5 / 64.0 / 17.0 | 20.5 / 59.0 / 15.5 | 20.5 / 56.5 / 16.5 | +0.0 | +0.0 | -7.5 | FAIL |

Per seed, on the page: N + O voice2 18.0 / 19.0, wide1 23.0 / 21.0, wide2 20.0 / 26.0; P voice2 24.0 / 17.0, wide1
15.0 / 26.0, wide2 20.0 / 21.0. Seed 1 against seed 2 of one arm differ by up to 11 points on P (wide1).

## What did move: admissions

Arm A's machine rows (three-seed means, N + O; `wordfirst_wide1arm__counts.txt`):

| row | voice2 | wide1 | bar | result |
|---|---|---|---|---|
| A1 verb-first lines, admissions naming no word | 24.5% | 9.7% | at most 2/3 of voice2's, every wide1 seed below every voice2 seed | PASS |
| A2 all lines, admission rate | 25.2% | 19.7% | a fall of 2 points | PASS |
| A3 lines starting "I", admission rate | 19.4% | 19.7% | moves under 3 | PASS |
| A4 held deck lines: thing named / by heart | -- | -1.9 / -5.0 points | 3 / 5 | PASS |

Arm B's machine rows (three-seed means, seed spread in brackets; `wordfirst_wide2arm__counts.txt`):

| row | voice2 | wide1 | wide2 | bar | result |
|---|---|---|---|---|---|
| B1 admissions, N + O | 25.2 (3.3) | 19.7 (4.4) | 6.4 (1.5) | wide2 at most 2 above wide1 | PASS |
| B2 bad-news lines, sorry-side share | 20.0 (5.3) | 18.4 (2.7) | 49.6 (7.1) | +8 on the mean, every seed above | PASS |
| B3 good-news lines, sorry-side share | 4.9 (4.1) | 2.4 (0.0) | 28.7 (4.1) | a rise under 5 | FAIL |
| B4 set wheld, mood family right (non-admissions) | 23.2-24.8% | 18.2-25.5% | 62.4 / 54.7 / 61.7% | 80%, admissions at most 10% | FAIL |
| B5 held deck lines, thing named | -- | 64.3 | 70.5 | within 3 of wide1 | FAIL (+6.3) |
| B6 lines about someone else, admissions | 25.8 (1.7) | 22.0 (4.6) | 5.2 (2.9) | a fall of 3 | PASS |

Set P without asks, admissions: voice2 22.8, wide1 17.1, wide2 0.9%. On the blind sheets, admission shares (pool map)
were 24.0 / 21.0 / 4.0% on N + O and 28.5 / 18.5 / 1.5% on P.

## Why the page did not move

On the page among the picks that are **not** admissions, both readers (`wordfirst_wide2arm__blind_read.txt`):

| sheet | voice2 | wide1 | wide2 |
|---|---|---|---|
| N + O | 24.3% of 152 | 27.8% of 158 | 24.0% of 192 |
| P without asks | 28.7% of 143 | 25.2% of 163 | 20.8% of 197 |

Admissions are almost never on the page, so taking them away should have lifted the page rate if his other replies
had stayed as good. It did not: the arms with fewer admissions put the freed picks into ordinary replies, and those
land at the same rate, about one in four. **The reading the numbers support: giving up was not what kept him off the
page; reading the line is.** Its limit: two readers a sheet and 200 picks an arm, with seed-to-seed swings of up to
11 points on P, so a difference of 3-4 points between arms in this table is not resolved.

## Where each arm gained and lost

On the page, both readers; cells of 40-106 picks, so read each as a direction, not a size.

| N + O line feature | n | voice2 | wide1 | wide2 |
|---|---|---|---|---|
| bad news | 96 | 18.8 | 20.8 | 28.1 |
| good news | 54 | 18.5 | 29.6 | 18.5 |
| flat / mixed | 50 | 18.0 | 16.0 | 18.0 |
| about someone else | 76 | 10.5 | 10.5 | 18.4 |
| subject-less | 72 | 25.0 | 37.5 | 26.4 |
| 10 words or more | 106 | 13.2 | 14.2 | 17.9 |

| P group (no asks) | n | voice2 | wide1 | wide2 |
|---|---|---|---|---|
| feelings | 40 | 32.5 | 40.0 | 15.0 |
| home | 40 | 7.5 | 12.5 | 22.5 |
| not_but | 40 | 25.0 | 12.5 | 20.0 |
| other_people | 40 | 5.0 | 5.0 | 17.5 |
| two_things | 40 | 32.5 | 32.5 | 27.5 |

Wide2 gains where the family was aimed -- bad news and lines about someone else -- and loses on P's feelings lines and
on human there (56.5 against 64.0). Wide1 gains on subject-less lines, the shape it added, and on good news.

## The two fails that say what went wrong in arm B

**B3: a long line reads as bad news.** Good-news lines of N + O answered from the sorry side rose from 2.4 to 28.7%.
A row added after the runs and not registered (in `wordfirst_wide2arm__counts.txt`, marked so): on good-news lines of
10 words or more, wide2 answers from the sorry side 37.9% of the time (seed spread 19.0) against 20.5% on good-news
lines under 10 words; voice2 6.3 and 3.6, wide1 2.9 and 2.1. The family's person lines are long (8-14 words on 70.3% of
them against 26.8% of the deck's; `wordfirst_wide2__deck.txt`) and about three quarters of its rows are not glad
(glad 28.0% of the new rows). Rule 13 held every line shape level across the family's moods (worst spread 2.0 points)
but did not hold length level between the family and the rest of the deck, so length carries "family", and the
family carries "not glad".

**B4: he learnt the lines more than the situations.** On the family's own held frames (set `wheld`), filled and never
trained, he picks the right mood family 62.4 / 54.7 / 61.7% by seed against a bar of 80 (admissions 0.8-1.2%). That is
well above voice2's 23-25% and wide1's 18-26%, but far from a situation he knows. B5 was outside its bar upward: the
thing named on held deck lines rose 6.3 points over wide1. By heart (a whole reply of the arm's own deck) over N + O:
wide2 40.0 / 49.4 / 42.3%, wide1 44.0-46.5%, voice2 49.6-50.4%.

## The rows he trained on

- **The family.** 81 records of 24 frames each (1,944 frames), written by eight writer agents (commit 87de4dca) and
  fixed in four rounds (the fixer's first round, then e7771873, 1d74fe0e and 5ef0d84d). Each frame has slots for a thing
  and a person, answered from the record's own reply pools in voice2's three forms; 5% are in-world twins (an
  invented word in the thing slot).
- **Two gold sheets read blind before training.** Sheet one failed: new rows good 60.6% against the control's 72.5%,
  on the page 70.2 against 93.8 (commit 1d74fe0e). The cause was the cross product of frame x fill x reply: a reply
  written for one frame was drawn for fills and frames it did not fit. The fix: allow-lists of fills per record,
  facets, every frame stating its own situation, the thing named at most once a reply. Sheet two, new readers:
  family good 70.8% against the control's 56.2%, on the page 83.9 against 92.5, human 81.2 against 58.8; it failed
  only the clause "no kind under 75% good" (glad 73.5, mixed 68.8, sorry 63.8, sorry_other 77.1) -- an absolute bar
  that reader pair does not give the control either (commit 4a0b9d11). **The coordinator overrode that clause**, and
  arm B trained.
- **The density cap.** A record's rows a pass are at most 8 x its distinct written lines / 25; 47 records capped;
  10,329 family rows a pass; sorry side 21.4 -> 27.8% of situation rows, mixed 3.7%, glad 28.0% of the new rows; a
  written line used 2.03 times on average over 25 passes, at most 5.92 (`wordfirst_wide2__counts.txt`, commit
  91a91e87).
- **A leak, caught and fixed.** Arm A's first full build trained one line of set D (`d_feelings_03`), 4 of 1,220,079
  blocks -- a dropped line from a later pass, found by guard 57r on the full build and not on the one-pass dry build.
  Fixed at the move and rebuilt (commit 33c712dc). Both trained decks show 57r 0 hits.
- **Limits of the family.** The fill is named in 43.7% of rows whose line holds a thing slot. Three fill classes hold
  under 20 distinct fills over the family (activity_hobby 18, food_snack 18, thing_paper 16). 184 words of its lines
  stay spelt under `wordfirst_wide2`. No slot classes for tests, deadlines or matches.

## Instrument notes

- The blind readers' brief counted an admission on a plain-English line as off the page, stricter than READING.md
  rule 2 (commit 291dc525). These page rates (about 20%) are **not comparable with finding 383's**; arms are compared
  within a sheet. That rule works against voice2 (most admissions) and for wide2 (fewest), and wide2 still does not
  pass.
- Hand reads beside the blind read (probe only -- not on disk): the coordinator's 26-line read put the three arms at
  about 3 / 6 / 3 on the page (voice2 / wide1 / wide2); the builder's 30-line read, drawn to be heavy in bad-news
  lines, at 6 / 5 / 10.
- Set P has now been read for arms A and B and is no longer fresh.
- B2-B4's "family" is the pool map's (`cmp_reply`), proved on deck rows (99.7% on the family's own rows,
  `wordfirst_wide2__mapcheck.txt`), not on his picks.

## Predictions against outcomes

| row | odds | outcome |
|---|---|---|
| A1 verb-first no-word admissions fall by a third | 55% | right (24.5 -> 9.7) |
| A2 admissions fall 2 points | 45% | right (-5.5) |
| A3 lines starting "I" move under 3 | 75% | right (+0.4) |
| A4 held named within 3, by heart within 5 | 80% | right (-1.9, -5.0) |
| B1 admissions not more than 2 above wide1 | 70% | right (6.4 vs 19.7) |
| B2 bad-news sorry side +8, every seed above | 55% | right (+31.2) |
| B3 good-news sorry side rises under 5 | 55% | wrong (+26.3) |
| B4 wheld 80% right family, admissions at most 10% | 65% | wrong (54.7-62.4%) |
| B5 held named within 3 of wide1 | 70% | wrong (+6.3) |
| B6 about someone else, admissions fall 3 | 50% | right (-16.8) |
| verdict: on the page, wide2 +5 on voice2 and +3 on wide1, both sheets | 40% | wrong (+4.5 / +1.0; +0.0 / +0.0) |
| verdict: human, wide2 within 5 of voice2 | 75% | half: N + O right (-0.5), P wrong (-7.5) |

## What it does not show, and what it points at

- It does not show that more situations cannot help: 81 records raised bad-news lines and lines about someone else,
  the places they were aimed.
- It does not separate the length marker from the mood mix: both moved together in arm B.
- It does not say why non-admission replies land one time in four; only that removing admissions did not change it.
  That constant is the number the next lever has to move.
- Nothing is decided here; no new arm is proposed as taken.

## Reproduce

    python scripts/probe_wordfirst_voice.py wide-counts      # arm A rows, from the caches
    python scripts/probe_wordfirst_voice.py wide2-counts     # arm B rows, from the caches
    python scripts/probe_wordfirst_voice.py wide-read        # the blind verdict, from the label files

Files (committed): `evals/results/wordfirst_wide1arm__counts.txt`, `wordfirst_wide2arm__counts.txt`,
`wordfirst_wide2__deck.txt`, `wordfirst_wide2__counts.txt`, `wordfirst_wide2__mapcheck.txt`,
`wordfirst_wide2__gold2_read.txt`, `wordfirst_wide2arm__blind_{no,p}*` and `wordfirst_wide2arm__blind_read.txt`; the
arm caches `wordfirst_voice2arm__replies_nano1m_wordfirst_wide{1,2}p25_8x128*.json`; configs
`nano1m_wordfirst_wide{1,2}p25_8x128*.py`; tokenizers `wordfirst_wide1.json`, `wordfirst_wide2.json`.

**Cost:** 2026-12-09, about 08:45 to 14:02 by the commits' clock, with a pause of about 95 minutes (11:27-13:02) while
the owner's usage limit reset -- about 3 h 40 min of work. Card: about 30 minutes in eleven lock jobs (`gpu.py
history`): training 5.2 min (wide1) and 5.8 min (wide2), decodes about 19 min. Agents: about 20 (eight writers, the
fixers across four rounds, two builders, gold-sheet and blind-sheet readers, a coordinator).
